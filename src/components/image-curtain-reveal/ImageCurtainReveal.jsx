
"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import "./image-curtain.css";

const DIRECTIONS = {
  "left-to-right": {
    axis: "x",
    origin: "right center",
    edge: "left",
  },
  "right-to-left": {
    axis: "x",
    origin: "left center",
    edge: "right",
  },
  "top-to-bottom": {
    axis: "y",
    origin: "center bottom",
    edge: "top",
  },
  "bottom-to-top": {
    axis: "y",
    origin: "center top",
    edge: "bottom",
  },
  diagonal: {
    axis: "diagonal",
    origin: "center center",
    edge: null,
  },
};

function getAspectRatio(value) {
  return typeof value === "number"
    ? String(value)
    : value;
}

export default function ImageCurtainReveal({
  src,
  alt = "",

  // Layout
  className = "",
  imageClassName = "",
  curtainClassName = "",
  aspectRatio = 16 / 9,
  mobileAspectRatio,
  borderRadius = 16,
  objectPosition = "center",

  // Curtain direction
  direction = "left-to-right",
  curtainColor = "#D9C7A5",
  diagonalAngle = -12,

  // Animation
  amount = 0.25,
  viewportMargin = "0px 0px -8% 0px",
  once = true,
  duration = 1,
  delay = 0,
  ease = [0.22, 1, 0.36, 1],
  imageScale = 1.08,

  // Reveal edge
  showRevealEdge = true,
  revealEdgeColor = "rgba(255,255,255,0.8)",

  // Image loading
  loading = "lazy",
  sizes = "(max-width: 768px) 100vw, 90vw",
  fetchPriority = "auto",
  onLoad,
  onRevealComplete,
  style = {},
}) {
  const frameRef = useRef(null);

  const isInView = useInView(frameRef, {
    once,
    amount,
    margin: viewportMargin,
  });

  const prefersReducedMotion = useReducedMotion();

  if (!src) {
    throw new Error(
      "ImageCurtainReveal requires a valid src prop."
    );
  }

  const reveal = isInView || prefersReducedMotion;

  const directionConfig =
    DIRECTIONS[direction] || DIRECTIONS["left-to-right"];

  const isHorizontal = directionConfig.axis === "x";
  const isVertical = directionConfig.axis === "y";
  const isDiagonal = directionConfig.axis === "diagonal";

  const animationTransition = {
    duration: prefersReducedMotion ? 0 : Math.max(0, duration),
    delay: prefersReducedMotion ? 0 : Math.max(0, delay),
    ease,
  };

  const curtainAnimation = {
    scaleX: isHorizontal
      ? reveal ? 0 : 1
      : 1,

    scaleY: isVertical
      ? reveal ? 0 : 1
      : 1,

    x: isDiagonal
      ? reveal ? "110%" : "0%"
      : "0%",
  };

  return (
    <figure
      ref={frameRef}
      className={`
        image-curtain-frame
        relative isolate m-0
        w-full overflow-hidden
        ${className}
      `}
      style={{
        "--curtain-aspect-ratio": getAspectRatio(aspectRatio),
        "--curtain-mobile-aspect-ratio": mobileAspectRatio
          ? getAspectRatio(mobileAspectRatio)
          : getAspectRatio(aspectRatio),
        borderRadius,
        ...style,
      }}
      data-reveal-state={reveal ? "revealed" : "hidden"}
    >
      {/* Original image */}
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        draggable={false}
        onLoad={onLoad}
        className={`
          image-curtain-photo
          absolute inset-0
          h-full w-full
          object-cover
          ${imageClassName}
        `}
        style={{
          objectPosition,
        }}
        initial={{
          scale: imageScale,
        }}
        animate={{
          scale: reveal ? 1 : imageScale,
        }}
        transition={animationTransition}
      />

      {/* Moving curtain */}
      <motion.div
        aria-hidden="true"
        className={`
          image-curtain-panel
          absolute z-10 overflow-hidden
          ${isDiagonal ? "image-curtain-panel--diagonal" : "inset-0"}
          ${curtainClassName}
        `}
        style={{
          background: curtainColor,
          transformOrigin: directionConfig.origin,
          rotate: isDiagonal ? diagonalAngle : 0,
        }}
        initial={false}
        animate={curtainAnimation}
        transition={animationTransition}
        onAnimationComplete={() => {
          if (reveal) {
            onRevealComplete?.();
          }
        }}
      >
        {/* Moving highlight on the curtain edge */}
        {showRevealEdge && directionConfig.edge && (
          <span
            className={`
              image-curtain-edge
              image-curtain-edge--${directionConfig.edge}
            `}
            style={{
              background: revealEdgeColor,
            }}
          />
        )}
      </motion.div>
    </figure>
  );
}
