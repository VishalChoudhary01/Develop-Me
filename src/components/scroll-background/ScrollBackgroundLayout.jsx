"use client";

import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const SECTION_SELECTOR = "[data-scroll-background-section]";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Easing used for each color segment. It starts and ends gently while
 * remaining directly linked to the current scroll position.
 */
function smootherStep(value) {
  const t = clamp(value, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function linear(value) {
  return value;
}

/**
 * Convert measured sections into Motion's input/output ranges.
 *
 * No color parsing or interpolation utility is needed: Motion mixes CSS
 * color strings itself. Short/overlapping sections are serialized so only
 * one transition is active at a time.
 */
function buildColorRanges({
  sections,
  viewportHeight,
  initialBackground,
  transitionStart,
  transitionEnd,
}) {
  const ordered = [...sections].sort((a, b) => a.top - b.top);
  const firstColor = initialBackground || ordered[0]?.background || "#ffffff";

  // Two initial anchors keep the Motion range valid before the first transition.
  const inputRange = [-1, 0];
  const outputRange = [firstColor, firstColor];

  if (ordered.length < 2) {
    return { inputRange, outputRange };
  }

  const vh = Math.max(1, viewportHeight);
  const requestedStart = Number(transitionStart);
  const requestedEnd = Number(transitionEnd);
  const startFraction = clamp(
    Number.isFinite(requestedStart) ? requestedStart : 0.98,
    0,
    1.5
  );
  const endFraction = clamp(
    Number.isFinite(requestedEnd) ? requestedEnd : 0.12,
    0,
    0.99
  );
  const safeStartFraction = Math.max(startFraction, endFraction + 0.01);

  let currentColor = firstColor;
  let previousEnd = 0;

  for (let index = 1; index < ordered.length; index += 1) {
    const nextSection = ordered[index];
    const nextColor = nextSection.background || currentColor;

    const requestedStart = nextSection.top - vh * safeStartFraction;
    const requestedEnd = nextSection.top - vh * endFraction;

    // Start only after the previous transition has completed.
    let start = Math.max(requestedStart, previousEnd);
    const lastInput = inputRange[inputRange.length - 1];

    // Add a hold point between transitions when there is a gap.
    if (start > lastInput + 0.5) {
      inputRange.push(start);
      outputRange.push(currentColor);
    } else {
      // The previous end already holds the current color at this position.
      start = lastInput;
    }

    let end = requestedEnd;

    // If sections are unusually short or transitions overlap, preserve a
    // visible minimum transition distance instead of creating duplicate stops.
    const minimumDistance = Math.max(100, vh * 0.12);
    const latestInput = inputRange[inputRange.length - 1];
    if (end <= latestInput + 1) {
      end = latestInput + minimumDistance;
    }

    inputRange.push(end);
    outputRange.push(nextColor);

    previousEnd = end;
    currentColor = nextColor;
  }

  return { inputRange, outputRange };
}

export default function ScrollBackgroundLayout({
  children,
  initialBackground = "#F6C85F",
  transitionStart = 0.95,
  transitionEnd = 0.12,
  className = "",
  contentClassName = "",
  backgroundClassName = "",
}) {
  const rootRef = useRef(null);
  const [measurements, setMeasurements] = useState([]);
  const shouldReduceMotion = useReducedMotion();

  // By default, Motion tracks the browser's native page/window scroll.
  // Lenis root mode also uses this native document scroll container.
  const { scrollY } = useScroll();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let disposed = false;
    let measureFrame = 0;
    let observedElements = new Set();

    const commitMeasurements = () => {
      measureFrame = 0;
      if (disposed) return;

      const elements = Array.from(root.querySelectorAll(SECTION_SELECTOR));
      const pageScrollY = window.scrollY || window.pageYOffset || 0;

      const nextMeasurements = elements
        .map((element, index) => {
          const rect = element.getBoundingClientRect();
          return {
            id: element.id || `background-section-${index}`,
            top: rect.top + pageScrollY,
            height: rect.height,
            background: element.dataset.background || null,
          };
        })
        .filter((section) => section.background)
        .sort((a, b) => a.top - b.top);

      // Observe the root and each section so content/height changes trigger
      // fresh measurements. This runs on layout changes, not on every scroll.
      if (resizeObserver) {
        const nextObserved = new Set([root, ...elements]);

        observedElements.forEach((element) => {
          if (!nextObserved.has(element)) resizeObserver.unobserve(element);
        });

        nextObserved.forEach((element) => {
          if (!observedElements.has(element)) resizeObserver.observe(element);
        });

        observedElements = nextObserved;
      }

      setMeasurements((previous) => {
        const unchanged =
          previous.length === nextMeasurements.length &&
          previous.every((item, index) => {
            const next = nextMeasurements[index];
            return (
              item.id === next.id &&
              item.background === next.background &&
              Math.abs(item.top - next.top) < 0.5 &&
              Math.abs(item.height - next.height) < 0.5
            );
          });

        return unchanged ? previous : nextMeasurements;
      });
    };

    const scheduleMeasure = () => {
      if (disposed || measureFrame) return;
      measureFrame = window.requestAnimationFrame(commitMeasurements);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleMeasure)
        : null;

    const mutationObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(scheduleMeasure)
        : null;

    if (mutationObserver) {
      mutationObserver.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-background"],
      });
    }

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure, { once: true });
    window.addEventListener("pageshow", scheduleMeasure);

    // Re-measure after web fonts load because typography can change section height.
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!disposed) scheduleMeasure();
      });
    }

    // Initial synchronous read before the browser paints the page.
    commitMeasurements();

    return () => {
      disposed = true;
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("load", scheduleMeasure);
      window.removeEventListener("pageshow", scheduleMeasure);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      observedElements.clear();

      if (measureFrame) {
        window.cancelAnimationFrame(measureFrame);
      }
    };
  }, []);

  const { inputRange, outputRange } = useMemo(
    () =>
      buildColorRanges({
        sections: measurements,
        viewportHeight: typeof window === "undefined" ? 1 : window.innerHeight,
        initialBackground,
        transitionStart,
        transitionEnd,
      }),
    [
      measurements,
      initialBackground,
      transitionStart,
      transitionEnd,
    ]
  );

  // Motion performs CSS color interpolation between the supplied colors.
  // The easing is applied per segment; reduced motion uses linear progress.
  const backgroundColor = useTransform(
    scrollY,
    inputRange,
    outputRange,
    { ease: shouldReduceMotion ? linear : smootherStep }
  );

  return (
    <div
      ref={rootRef}
      className={`relative isolate min-h-screen w-full ${className}`}
    >
      <motion.div
        aria-hidden="true"
        data-scroll-background-canvas=""
        className={`pointer-events-none fixed inset-0 z-0 ${backgroundClassName}`}
        style={{ backgroundColor }}
      />

      <div className={`relative z-10 ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}
