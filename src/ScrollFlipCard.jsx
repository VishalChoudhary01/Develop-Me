"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimate, useInView, useReducedMotion } from "motion/react";

const FLIP_EASE = [0.22, 1, 0.36, 1];
const SHINE_EASE = [0.16, 1, 0.3, 1];

/**
 * ScrollFlipCard
 *
 * Flips from its front face to its back face when the card enters the viewport.
 * After the flip finishes, a one-shot diagonal shine sweeps from the back face's
 * top-left corner toward its bottom-right corner.
 */
export default function ScrollFlipCard({
  frontContent,
  backContent,
  children,
  className = "",
  innerClassName = "",
  frontClassName = "",
  backClassName = "",
  threshold = 0.3,
  once = true,
  duration = 1.05,
  perspective = 1000,
  shine = true,
  shineDuration = 0.9,
  shineDelay = 0.08,
}) {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once, amount: threshold });
  const shouldReduceMotion = useReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);
  const hasEntered = useRef(false);
  const activeAnimation = useRef(null);

  const front = frontContent ?? children;

  useEffect(() => {
    let cancelled = false;

    const stopCurrentAnimation = () => {
      activeAnimation.current?.stop?.();
      activeAnimation.current = null;
    };

    const runFlipSequence = async () => {
      stopCurrentAnimation();

      if (shouldReduceMotion) {
        const instantFlip = animate(
          ".flip-inner",
          { rotateY: 180 },
          { duration: 0 }
        );
        activeAnimation.current = instantFlip;
        await instantFlip;
        if (!cancelled) setIsFlipped(true);
        return;
      }

      const flipAnimation = animate(
        ".flip-inner",
        { rotateY: 180 },
        {
          duration,
          ease: FLIP_EASE,
        }
      );
      activeAnimation.current = flipAnimation;
      await flipAnimation;

      if (cancelled) return;
      setIsFlipped(true);

      if (!shine) return;

      const shineAnimation = animate(
        ".shine-sweep",
        {
          x: ["-120%", "120%"],
          y: ["-120%", "120%"],
          opacity: [0, 1, 0],
        },
        {
          duration: shineDuration,
          delay: shineDelay,
          ease: SHINE_EASE,
        }
      );
      activeAnimation.current = shineAnimation;
      await shineAnimation;
    };

    if (isInView && !hasEntered.current) {
      hasEntered.current = true;
      runFlipSequence();
    } else if (!isInView && hasEntered.current && !once) {
      hasEntered.current = false;
      stopCurrentAnimation();
      setIsFlipped(false);

      const resetAnimation = animate(
        ".flip-inner",
        { rotateY: 0 },
        {
          duration: shouldReduceMotion ? 0 : 0.5,
          ease: FLIP_EASE,
        }
      );
      activeAnimation.current = resetAnimation;

      if (shine) {
        animate(
          ".shine-sweep",
          { x: "-120%", y: "-120%", opacity: 0 },
          { duration: 0 }
        );
      }
    }

    return () => {
      cancelled = true;
    };
  }, [
    animate,
    duration,
    isInView,
    once,
    shine,
    shineDelay,
    shineDuration,
    shouldReduceMotion,
  ]);

  return (
    <div
      ref={scope}
      className={`w-full [perspective-origin:50%_50%] ${className}`}
      style={{ perspective: `${perspective}px` }}
    >
      <motion.div
        className={`flip-inner relative grid w-full [transform-style:preserve-3d] ${innerClassName}`}
        style={{ transformStyle: "preserve-3d" }}
        initial={{ rotateY: 0 }}
      >
        <div
          className={`col-start-1 row-start-1 min-w-0 [backface-visibility:hidden] ${frontClassName}`}
          style={{ backfaceVisibility: "hidden" }}
          aria-hidden={isFlipped}
          inert={isFlipped}
        >
          {front}
        </div>

        <div
          className={`relative col-start-1 row-start-1 min-w-0 overflow-hidden [backface-visibility:hidden] ${backClassName}`}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          aria-hidden={!isFlipped}
          inert={!isFlipped}
        >
          {backContent}
          {shine && (
            <motion.div
              className="shine-sweep pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0"
              initial={{ x: "-120%", y: "-120%", opacity: 0 }}
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.035) 37%, rgba(255,255,255,0.30) 49%, rgba(255,255,255,0.075) 57%, transparent 72%)",
                mixBlendMode: "screen",
              }}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
