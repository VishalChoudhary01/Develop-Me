"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

/**
 * ScrollReflowSection
 *
 * Starts with two full-width rows. As the user scrolls through the stable
 * outer runway, the items reflow into two real CSS Grid columns. Motion's
 * layout projection animates the width and position changes together.
 *
 * @param {Object} props
 * @param {import('react').ReactNode} props.firstContent
 * @param {import('react').ReactNode} props.secondContent
 * @param {string} [props.className]
 * @param {string} [props.stageClassName]
 * @param {string} [props.gridClassName]
 * @param {string} [props.firstClassName]
 * @param {string} [props.secondClassName]
 * @param {number} [props.scrollLength=1.8] Outer runway height in viewport units.
 * @param {number} [props.reflowAt=0.32] Scroll progress at which the grid reflows.
 * @param {number} [props.stiffness=190]
 * @param {number} [props.damping=28]
 * @param {string} [props.id]
 */
export default function ScrollReflowSection({
  firstContent,
  secondContent,
  className = "",
  stageClassName = "",
  gridClassName = "",
  firstClassName = "",
  secondClassName = "",
  scrollLength = 1.8,
  reflowAt = 0.32,
  stiffness = 190,
  damping = 28,
  id,
}) {
  const trackRef = useRef(null);
  const generatedId = useId();
  const reflowedRef = useRef(false);
  const [isReflowed, setIsReflowed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const safeScrollLength = Number.isFinite(scrollLength)
    ? Math.max(1.25, scrollLength)
    : 1.8;
  const safeReflowAt = Number.isFinite(reflowAt)
    ? Math.min(0.95, Math.max(0.05, reflowAt))
    : 0.32;

  // The outer track has a fixed, predictable scroll range. We deliberately
  // observe this wrapper—not the animated grid—so layout changes do not feed
  // back into the scroll progress calculation.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      reflowedRef.current = false;
      setIsReflowed(false);
      return;
    }

    const current = scrollYProgress.get() >= safeReflowAt;
    reflowedRef.current = current;
    setIsReflowed(current);
  }, [prefersReducedMotion, safeReflowAt, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReducedMotion) return;

    const next = latest >= safeReflowAt;
    if (next === reflowedRef.current) return;

    reflowedRef.current = next;
    setIsReflowed(next);
  });

  const layoutTransition = prefersReducedMotion
    ? { duration: 0 }
    : {
        type: "spring",
        stiffness,
        damping,
        mass: 0.82,
      };

  const itemSpan = isReflowed
    ? "md:col-span-1"
    : "md:col-span-2";

  return (
    <section
      id={id}
      ref={trackRef}
      className={`relative w-full ${className}`}
      style={{ minHeight: `${safeScrollLength * 100}svh` }}
      data-reflowed={isReflowed ? "true" : "false"}
      aria-label="Scroll-triggered content reflow"
    >
      <div
        className={`sticky top-0 flex min-h-[100svh] w-full items-center py-8 sm:py-12 ${stageClassName}`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <LayoutGroup id={id || generatedId}>
            <motion.div
              layout
              className={`grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6 lg:gap-8 ${gridClassName}`}
              transition={{ layout: layoutTransition }}
            >
              <motion.article
                layout
                className={`col-span-1 min-w-0 ${itemSpan} ${firstClassName}`}
                transition={{ layout: layoutTransition }}
              >
                {firstContent}
              </motion.article>

              <motion.article
                layout
                className={`col-span-1 min-w-0 ${itemSpan} ${secondClassName}`}
                transition={{ layout: layoutTransition }}
              >
                {secondContent}
              </motion.article>
            </motion.div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
}
