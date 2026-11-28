"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const DEFAULT_SPRING = {
  stiffness: 170,
  damping: 30,
  mass: 0.28,
};

/**
 * ScrollFullscreenSection
 *
 * The outer section is a stable scroll track. The inner panel is sticky and its
 * height is driven by the track's scroll progress:
 * natural content height -> viewport height -> natural content height.
 *
 * `scrollLength` is the additional pinned scroll distance, measured in
 * viewport heights. For example, 2.2 means an outer track of roughly 320svh.
 */
 function ScrollFullscreenSection({
  children,
  className = "",
  contentClassName = "",
  trackClassName = "",
  minHeight,
  scrollLength = 2.2,
  holdRatio = 0.35,
  springConfig = DEFAULT_SPRING,
  smooth = true,
  disabledOnMobile = false,
  ariaLabel,
}) {
  const trackRef = useRef(null);
  const contentRef = useRef(null);

  const [naturalHeight, setNaturalHeight] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  // Measure the viewport and detect the optional mobile fallback.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateViewport = () => {
      setViewportHeight(window.innerHeight || document.documentElement.clientHeight);
      setIsMobile(mediaQuery.matches);
    };

    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    mediaQuery.addEventListener?.("change", updateViewport);

    return () => {
      window.removeEventListener("resize", updateViewport);
      mediaQuery.removeEventListener?.("change", updateViewport);
    };
  }, []);

  // Measure the natural content height, not the animated panel height.
  // This prevents the animated height from feeding back into scroll progress.
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return undefined;

    const measureContent = () => {
      const nextHeight = Math.ceil(content.getBoundingClientRect().height);
      setNaturalHeight((current) => (current === nextHeight ? current : nextHeight));
    };

    measureContent();

    let observer;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measureContent);
      observer.observe(content);
    }

    window.addEventListener("resize", measureContent, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureContent);
    };
  }, [minHeight]);

  const safeScrollLength = Math.max(1, Number(scrollLength) || 2.2);
  const safeHoldRatio = Math.min(0.9, Math.max(0.05, Number(holdRatio) || 0.35));

  const measured = viewportHeight > 0 && naturalHeight > 0;
  const motionAllowed =
    prefersReducedMotion !== true && !(disabledOnMobile && isMobile);
  // A section that is already taller than the viewport has no safe room to
  // expand. Keep it in normal flow instead of clipping or pinning its content.
  const animationEnabled =
    motionAllowed && (!measured || naturalHeight < viewportHeight);
  const shouldAnimate = animationEnabled && measured;

  // Keep the track height independent of the animated panel height.
  // Extra room is added for unusually tall content so the sticky panel can
  // still complete its transition before it reaches the track's lower edge.
  const trackHeight = measured
    ? Math.max(
        viewportHeight * (1 + safeScrollLength),
        naturalHeight + viewportHeight * 1.25,
      )
    : 0;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "end start"],
  });

  // The first point is when the track enters at the bottom of the viewport.
  // Expansion finishes when the track's top reaches the top of the viewport.
  // Compression finishes exactly as the sticky panel reaches the track's
  // lower boundary and is about to leave the pinned position.
  const totalScrollRange = trackHeight + viewportHeight;
  const expandEnd = measured ? viewportHeight / totalScrollRange : 0.24;
  const releaseEnd = measured
    ? (totalScrollRange - naturalHeight) / totalScrollRange
    : 0.88;
  const holdEnd =
    expandEnd + (releaseEnd - expandEnd) * safeHoldRatio;

  const fullHeight = Math.max(viewportHeight, naturalHeight);

  const targetHeight = useTransform(
    scrollYProgress,
    [0, expandEnd, holdEnd, releaseEnd, 1],
    [naturalHeight, fullHeight, fullHeight, naturalHeight, naturalHeight],
  );

  const springHeight = useSpring(targetHeight, springConfig);
  const panelHeight = smooth ? springHeight : targetHeight;

  const trackStyle = animationEnabled
    ? {
        height: measured
          ? `${trackHeight}px`
          : `${(1 + safeScrollLength) * 100}svh`,
      }
    : { height: "auto" };

  return (
    <section
      ref={trackRef}
      aria-label={ariaLabel}
      className={`relative w-full ${trackClassName}`}
      style={trackStyle}
    >
      <motion.div
        className={`sticky top-0 z-10 w-full overflow-hidden ${className}`}
        style={{ height: shouldAnimate ? panelHeight : "auto" }}
      >
        <div
          ref={contentRef}
          className={`flow-root w-full ${contentClassName}`}
          style={minHeight ? { minHeight } : undefined}
        >
          {children}
        </div>
      </motion.div>
    </section>
  );
}

export default ScrollFullscreenSection;