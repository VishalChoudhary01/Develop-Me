
"use client";

import { useCallback } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

import "./tilt-glare-card.css";

const DEFAULT_SPRING = {
  stiffness: 180,
  damping: 22,
  mass: 0.6,
};

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

export default function TiltGlareCard({
  children,

  // Layout
  className = "",
  cardClassName = "",

  // 3D settings
  perspective = 1100,
  maxTilt = 12,
  hoverScale = 1.025,

  // Glare settings
  glare = true,
  glareIntensity = 0.32,
  glareSize = 55,

  // Animation
  springConfig = DEFAULT_SPRING,

  // Accessibility
  disabledOnReducedMotion = true,

  // Events
  onPointerEnter,
  onPointerLeave,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();

  // Normalized pointer position: -0.5 to 0.5.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // 0 = inactive, 1 = active.
  const active = useMotionValue(0);

  const maxAngle = clamp(Number(maxTilt) || 0, 0, 25);
  const scaleAmount = Math.max(1, Number(hoverScale) || 1);

  // Convert pointer coordinates into 3D rotation.
  const rotateXTarget = useTransform(
    pointerY,
    [-0.5, 0.5],
    [maxAngle, -maxAngle]
  );

  const rotateYTarget = useTransform(
    pointerX,
    [-0.5, 0.5],
    [-maxAngle, maxAngle]
  );

  // Spring-following rotations.
  const rotateX = useSpring(
    rotateXTarget,
    springConfig
  );

  const rotateY = useSpring(
    rotateYTarget,
    springConfig
  );

  const activeSpring = useSpring(
    active,
    springConfig
  );

  // Hover scale.
  const scale = useTransform(
    activeSpring,
    [0, 1],
    [1, scaleAmount]
  );

  // Pointer coordinates to percentage positions.
  const glareX = useTransform(
    pointerX,
    [-0.5, 0.5],
    [0, 100]
  );

  const glareY = useTransform(
    pointerY,
    [-0.5, 0.5],
    [0, 100]
  );

  // Glare opacity follows the active spring.
  const glareOpacity = useTransform(
    activeSpring,
    [0, 1],
    [0, clamp(glareIntensity, 0, 1)]
  );

  // Dynamic radial specular reflection.
  const glareBackground = useMotionTemplate`
    radial-gradient(
      circle at ${glareX}% ${glareY}%,
      rgba(255, 255, 255, 0.55) 0%,
      rgba(255, 255, 255, 0.18) 18%,
      transparent ${clamp(glareSize, 10, 100)}%
    )
  `;

  // Handle pointer movement without React state.
  const handlePointerMove = useCallback(
    (event) => {
      if (
        prefersReducedMotion &&
        disabledOnReducedMotion
      ) {
        return;
      }

      // Ignore touch-generated pointer movement.
      if (
        event.pointerType !== "mouse" &&
        event.pointerType !== "pen"
      ) {
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const x = (
        (event.clientX - rect.left) / rect.width
      ) - 0.5;

      const y = (
        (event.clientY - rect.top) / rect.height
      ) - 0.5;

      pointerX.set(clamp(x, -0.5, 0.5));
      pointerY.set(clamp(y, -0.5, 0.5));

      active.set(1);
    },
    [
      pointerX,
      pointerY,
      active,
      prefersReducedMotion,
      disabledOnReducedMotion,
    ]
  );

  // Return to the neutral position.
  const resetCard = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
    active.set(0);
  }, [pointerX, pointerY, active]);

  // Keyboard users receive a centered glare.
  const handleFocus = useCallback(() => {
    if (
      prefersReducedMotion &&
      disabledOnReducedMotion
    ) {
      return;
    }

    pointerX.set(0);
    pointerY.set(0);
    active.set(0.6);
  }, [
    pointerX,
    pointerY,
    active,
    prefersReducedMotion,
    disabledOnReducedMotion,
  ]);

  const handleBlur = useCallback(
    (event) => {
      if (
        event.currentTarget.contains(event.relatedTarget)
      ) {
        return;
      }

      resetCard();
    },
    [resetCard]
  );

  return (
    <div
      className={`tilt-card-scene w-full ${className}`}
      style={{
        perspective: `${perspective}px`,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={(event) => {
        resetCard();
        onPointerLeave?.(event);
      }}
      onPointerEnter={onPointerEnter}
      onPointerCancel={resetCard}
      onFocusCapture={handleFocus}
      onBlurCapture={handleBlur}
      {...props}
    >
      <motion.div
        className={`
          tilt-glare-card
          relative w-full
          ${cardClassName}
        `}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Actual card content */}
        <div className="relative z-0">
          {children}
        </div>

        {/* Cursor-following glare */}
        {glare && (
          <motion.div
            aria-hidden="true"
            className="tilt-glare-overlay"
            style={{
              background: glareBackground,
              opacity: glareOpacity,
            }}
          />
        )}

        {/* Reflective border highlight */}
        <motion.div
          aria-hidden="true"
          className="tilt-glare-border"
          style={{
            opacity: glareOpacity,
          }}
        />
      </motion.div>
    </div>
  );
}
