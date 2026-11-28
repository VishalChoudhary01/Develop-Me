
"use client";

import { useContext } from "react";

import {
  motion,
  useTransform,
  useMotionTemplate,
} from "motion/react";

import ScrollVelocityContext from "./ScrollVelocityProvider";

import "./velocity-blur.css";

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

/**
 * Apply velocity-based motion blur to any content.
 */
export function VelocityBlur({
  children,
  className = "",
  style,

  // Blur intensity multiplier
  blurIntensity = 1,

  // Optional directional skew
  directional = false,
  directionalIntensity = 1,

  // Optional stretch effect
  stretch = 0.006,

  // Disable individual effect
  enabled = true,

  ...props
}) {
  const context = useContext(ScrollVelocityContext);

  if (!context) {
    throw new Error(
      "VelocityBlur must be rendered inside ScrollVelocityProvider."
    );
  }

  const {
    blur,
    skew,
    speedProgress,
  } = context;

  const intensity = clamp(
    Number(blurIntensity) || 0,
    0,
    2
  );

  const skewIntensity = clamp(
    Number(directionalIntensity) || 0,
    0,
    2
  );

  const stretchIntensity = clamp(
    Number(stretch) || 0,
    0,
    0.03
  );

  /*
   * Individual component blur.
   */
  const localBlur = useTransform(
    blur,
    (value) => clamp(
      value * intensity,
      0,
      8
    )
  );

  const blurFilter = useMotionTemplate`
    blur(${enabled ? localBlur : "0px"})
  `;

  /*
   * Directional skew.
   */
  const localSkew = useTransform(
    skew,
    (value) => value * skewIntensity
  );

  /*
   * Slight vertical stretch at high velocity.
   */
  const scaleY = useTransform(
    speedProgress,
    [0, 1],
    [
      1,
      1 + stretchIntensity,
    ]
  );

  return (
    <motion.div
      {...props}
      className={`velocity-blur-layer ${className}`}
      style={{
        filter: enabled ? blurFilter : "none",
        skewY: enabled && directional ? localSkew : 0,
        scaleY: enabled ? scaleY : 1,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Specialized responsive image component.
 */
export function VelocityBlurImage({
  src,
  alt = "",
  className = "",
  imageClassName = "",
  aspectRatio = "16 / 9",
  objectPosition = "center",
  loading = "lazy",
  sizes = "(max-width: 768px) 100vw, 80vw",
  ...props
}) {
  return (
    <VelocityBlur
      {...props}
      className={`
        velocity-blur-image
        relative w-full overflow-hidden
        ${className}
      `}
      style={{
        aspectRatio,
        ...props.style,
      }}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        sizes={sizes}
        decoding="async"
        draggable={false}
        className={`
          absolute inset-0
          h-full w-full
          object-cover
          ${imageClassName}
        `}
        style={{
          objectPosition,
        }}
      />
    </VelocityBlur>
  );
}
