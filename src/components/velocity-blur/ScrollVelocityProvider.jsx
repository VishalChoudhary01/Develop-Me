
"use client";

import {
  createContext,
  useMemo,
} from "react";

import {
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";

const ScrollVelocityContext = createContext(null);

const DEFAULT_SPRING = {
  stiffness: 260,
  damping: 34,
  mass: 0.3,
  skipInitialAnimation: true,
};

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

export function ScrollVelocityProvider({
  children,

  // Velocity settings
  maxVelocity = 2600,
  blurStartVelocity = 220,

  // Maximum effects
  maxBlur = 3.5,
  maxSkew = 0.7,

  // Spring configuration
  springConfig = DEFAULT_SPRING,

  // Optional nested scroll container ref
  containerRef,
}) {
  const reducedMotion = useReducedMotion();

  /*
   * Track native document scrolling.
   * When a containerRef is supplied, track that container instead.
   */
  const scrollOptions = containerRef
    ? { container: containerRef }
    : {};

  const { scrollY } = useScroll(scrollOptions);

  /*
   * Calculate scroll velocity in pixels per second.
   *
   * Positive = scrolling down.
   * Negative = scrolling up.
   */
  const scrollVelocity = useVelocity(scrollY);

  const safeMaxVelocity = Math.max(
    2,
    Number(maxVelocity) || 2600
  );

  const threshold = clamp(
    Number(blurStartVelocity) || 220,
    1,
    safeMaxVelocity - 1
  );

  const blurAmount = clamp(
    Number(maxBlur) || 0,
    0,
    8
  );

  const skewAmount = clamp(
    Number(maxSkew) || 0,
    0,
    2
  );

  /*
   * Convert signed velocity into absolute velocity.
   *
   * Direction is handled separately for skew.
   */
  const absoluteVelocity = useTransform(() => {
    return Math.min(
      Math.abs(scrollVelocity.get()),
      safeMaxVelocity
    );
  });

  /*
   * Map speed to blur.
   *
   * Below threshold: 0px
   * Above threshold: progressively increasing blur.
   * Maximum speed: maxBlur.
   */
  const blurTarget = useTransform(
    absoluteVelocity,
    [0, threshold, safeMaxVelocity],
    [
      0,
      0,
      reducedMotion ? 0 : blurAmount,
    ]
  );

  /*
   * Smooth blur response.
   *
   * This prevents abrupt blur changes and
   * allows the image to settle back into focus.
   */
  const blur = useSpring(
    blurTarget,
    springConfig
  );

  /*
   * Direction-aware movement.
   *
   * Scrolling down and up produce opposite skew values.
   */
  const skewTarget = useTransform(
    scrollVelocity,
    [-safeMaxVelocity, 0, safeMaxVelocity],
    [
      reducedMotion ? 0 : -skewAmount,
      0,
      reducedMotion ? 0 : skewAmount,
    ]
  );

  const skew = useSpring(
    skewTarget,
    springConfig
  );

  /*
   * Normalize scroll speed from 0 to 1.
   * Useful for additional effects like scale/stretch.
   */
  const speedProgress = useTransform(
    absoluteVelocity,
    [0, safeMaxVelocity],
    [0, 1]
  );

  const contextValue = useMemo(
    () => ({
      blur,
      skew,
      speedProgress,
      scrollVelocity,
      reducedMotion,
    }),
    [
      blur,
      skew,
      speedProgress,
      scrollVelocity,
      reducedMotion,
    ]
  );

  return (
    <ScrollVelocityContext.Provider value={contextValue}>
      {children}
    </ScrollVelocityContext.Provider>
  );
}

export default ScrollVelocityContext;
