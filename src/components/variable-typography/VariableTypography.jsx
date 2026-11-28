
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";

const DEFAULT_REST_AXES = {
  wght: 420,
  wdth: 85,
  opsz: 32,
  slnt: 0,
};

const DEFAULT_ACTIVE_AXES = {
  wght: 850,
  wdth: 125,
  opsz: 72,
  slnt: -8,
};

const DEFAULT_SPRING = {
  stiffness: 170,
  damping: 26,
  mass: 0.45,
  skipInitialAnimation: true,
};

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

function useMobileQuery(enabled, breakpoint) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setIsMobile(false);
      return;
    }

    const media = window.matchMedia(
      `(max-width: ${breakpoint}px)`
    );

    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, [enabled, breakpoint]);

  return isMobile;
}

/**
 * Shared rendering layer.
 *
 * All font axes are controlled through MotionValues.
 */
function VariableTypographyView({
  as,
  children,
  className,
  style,
  targetRef,

  progressValue,
  verticalProgressValue,

  restAxes,
  activeAxes,

  fontFamily,
  restLetterSpacing,
  activeLetterSpacing,

  disabledOnMobile,
  mobileBreakpoint,

  ...domProps
}) {
  const prefersReducedMotion = useReducedMotion();

  const isMobile = useMobileQuery(
    disabledOnMobile,
    mobileBreakpoint
  );

  const disabled = Boolean(
    prefersReducedMotion || (disabledOnMobile && isMobile)
  );

  const rest = useMemo(
    () => ({
      ...DEFAULT_REST_AXES,
      ...restAxes,
    }),
    [restAxes]
  );

  const active = useMemo(
    () => ({
      ...DEFAULT_ACTIVE_AXES,
      ...activeAxes,
    }),
    [activeAxes]
  );

  // Freeze at the original font settings when motion is disabled.
  const progress = useTransform(
    progressValue,
    (value) => disabled ? 0 : clamp(value, 0, 1)
  );

  const verticalProgress = useTransform(
    verticalProgressValue,
    (value) => disabled ? 0 : clamp(value, 0, 1)
  );

  // Variable font axes.
  const weight = useTransform(
    progress,
    [0, 1],
    [rest.wght, active.wght]
  );

  const width = useTransform(
    progress,
    [0, 1],
    [rest.wdth, active.wdth]
  );

  const opticalSize = useTransform(
    progress,
    [0, 1],
    [rest.opsz, active.opsz]
  );

  // Pointer mode uses vertical cursor position for slant.
  // Hover and scroll modes synchronize slant with progress.
  const slantSource =
    domProps.trigger === "pointer"
      ? verticalProgress
      : progress;

  const slant = useTransform(
    slantSource,
    [0, 1],
    [rest.slnt, active.slnt]
  );

  // Optional letter spacing transformation.
  const letterSpacing = useTransform(
    progress,
    [0, 1],
    [restLetterSpacing, activeLetterSpacing]
  );

  /*
   * Build the complete variable font settings string.
   *
   * Roboto Flex supports all four axes used here.
   */
  const fontVariationSettings = useMotionTemplate`
    "wght" ${weight},
    "wdth" ${width},
    "opsz" ${opticalSize},
    "slnt" ${slant}
  `;

  const MotionTag = motion[as] || motion.span;

  return (
    <MotionTag
      ref={targetRef}
      className={className}
      style={{
        fontFamily,
        fontVariationSettings,
        fontOpticalSizing: "none",
        fontSynthesis: "none",
        letterSpacing,
        ...style,
      }}
      {...domProps}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Pointer-driven and hover-driven typography.
 */
function InteractiveVariableTypography({
  trigger = "pointer",
  pointerSensitivity = 1,
  springConfig = DEFAULT_SPRING,
  ...props
}) {
  const progressTarget = useMotionValue(0);
  const verticalTarget = useMotionValue(0);

  // Spring-smoothed interaction values.
  const progress = useSpring(
    progressTarget,
    springConfig
  );

  const verticalProgress = useSpring(
    verticalTarget,
    springConfig
  );

  const isMobile = useMobileQuery(
    props.disabledOnMobile,
    props.mobileBreakpoint ?? 767
  );

  const reducedMotion = useReducedMotion();

  const isDisabled = Boolean(
    reducedMotion ||
    (props.disabledOnMobile && isMobile)
  );

  // Cursor position controls width and weight.
  const handlePointerMove = useCallback(
    (event) => {
      if (
        trigger !== "pointer" ||
        isDisabled ||
        !["mouse", "pen"].includes(event.pointerType)
      ) {
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const rawX = clamp(
        (event.clientX - rect.left) / rect.width,
        0,
        1
      );

      const rawY = clamp(
        (event.clientY - rect.top) / rect.height,
        0,
        1
      );

      const sensitivity = clamp(
        Number(pointerSensitivity) || 1,
        0.25,
        2
      );

      const adjustedX = clamp(
        0.5 + (rawX - 0.5) * sensitivity,
        0,
        1
      );

      progressTarget.set(adjustedX);
      verticalTarget.set(rawY);
    },
    [
      trigger,
      isDisabled,
      pointerSensitivity,
      progressTarget,
      verticalTarget,
    ]
  );

  const reset = useCallback(() => {
    progressTarget.set(0);
    verticalTarget.set(0);
  }, [progressTarget, verticalTarget]);

  // Hover mode.
  const handleHoverStart = useCallback(() => {
    if (trigger !== "hover" || isDisabled) return;

    progressTarget.set(1);
    verticalTarget.set(1);
  }, [
    trigger,
    isDisabled,
    progressTarget,
    verticalTarget,
  ]);

  const handleHoverEnd = useCallback(() => {
    if (trigger !== "hover") return;
    reset();
  }, [trigger, reset]);

  // Keyboard users receive the same interaction as hover.
  const handleFocus = useCallback(() => {
    if (isDisabled) return;

    progressTarget.set(1);
    verticalTarget.set(1);
  }, [isDisabled, progressTarget, verticalTarget]);

  return (
    <VariableTypographyView
      {...props}
      trigger={trigger}
      progressValue={progress}
      verticalProgressValue={verticalProgress}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      onFocus={handleFocus}
      onBlur={reset}
    />
  );
}

/**
 * Scroll-driven typography.
 *
 * Use a stable external scrollTargetRef when the text itself
 * might change its height or wrapping.
 */
function ScrollVariableTypography({
  scrollTargetRef,
  scrollOffset = ["start 0.9", "end 0.15"],
  springConfig = DEFAULT_SPRING,
  ...props
}) {
  const internalRef = useRef(null);

  const target = scrollTargetRef || internalRef;

  const { scrollYProgress } = useScroll({
    target,
    offset: scrollOffset,
  });

  // Follow scroll while avoiding abrupt axis changes.
  const progress = useSpring(
    scrollYProgress,
    springConfig
  );

  const verticalProgress = progress;

  // Sync the current position on initial mount.
  useEffect(() => {
    const current = scrollYProgress.get();
    // The source is already connected through useSpring.
    if (!Number.isFinite(current)) return;
  }, [scrollYProgress]);

  return (
    <VariableTypographyView
      {...props}
      trigger="scroll"
      targetRef={internalRef}
      progressValue={progress}
      verticalProgressValue={verticalProgress}
    />
  );
}

/**
 * Public reusable component.
 *
 * trigger:
 * - pointer
 * - hover
 * - scroll
 */
export default function VariableTypography({
  trigger = "pointer",
  ...props
}) {
  if (trigger === "scroll") {
    return (
      <ScrollVariableTypography {...props} />
    );
  }

  return (
    <InteractiveVariableTypography
      {...props}
      trigger={
        trigger === "hover" ? "hover" : "pointer"
      }
    />
  );
}
