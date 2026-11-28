
"use client";

import { Fragment, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const DIRECTIONS = {
  up: { x: 0, y: "115%" },
  down: { x: 0, y: "-115%" },
  left: { x: "-110%", y: 0 },
  right: { x: "110%", y: 0 },
};

const getSegments = (text) => {
  return text.match(/\s+|[^\s]+/g) || [];
};

export default function KineticText({
  text,
  as: Tag = "span",

  className = "",
  visualClassName = "",

  // Animation mode
  splitBy = "word",
  direction = "up",

  // Animation configuration
  duration = 0.7,
  stagger = 0.045,
  delay = 0,
  distance = 110,
  blur = 6,
  ease = [0.22, 1, 0.36, 1],

  // Viewport configuration
  amount = 0.25,
  margin = "0px 0px -10% 0px",
  once = true,

  // Accessibility
  disabledOnMobile = false,
  ...props
}) {
  const containerRef = useRef(null);

  const isInView = useInView(containerRef, {
    once,
    amount,
    margin,
  });

  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = Boolean(prefersReducedMotion);

  const content = typeof text === "string" ? text : "";

  const isMobileDisabled = false; 
  // Mobile animation can be controlled through CSS
  // or by extending this component with a matchMedia hook.

  const shouldAnimate =
    isInView || reduceMotion || isMobileDisabled;

  const offset = DIRECTIONS[direction] || DIRECTIONS.up;

  const initialState = {
    opacity: 0,
    x: offset.x,
    y: offset.y,
    filter: `blur(${blur}px)`,
  };

  const animationVariants = {
    hidden: initialState,

    visible: (index) => ({
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",

      transition: {
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay + index * stagger,
        ease,
      },
    }),
  };

  const segments = getSegments(content);

  let animationIndex = 0;

  const renderAnimatedUnit = (character, key) => {
    const index = animationIndex++;

    return (
      <span
        key={key}
        className="
          inline-block overflow-hidden
          align-bottom
          py-[0.12em]
          -my-[0.12em]
        "
      >
        <motion.span
          className="inline-block"
          custom={index}
          variants={animationVariants}
          initial="hidden"
          animate={shouldAnimate ? "visible" : "hidden"}
        >
          {character}
        </motion.span>
      </span>
    );
  };

  const renderSegments = () => {
    return segments.map((segment, segmentIndex) => {
      // Preserve spaces and natural text wrapping.
      if (/^\s+$/.test(segment)) {
        return (
          <Fragment key={`space-${segmentIndex}`}>
            {segment}
          </Fragment>
        );
      }

      // Character-by-character animation.
      if (splitBy === "character") {
        return (
          <span
            key={`word-${segmentIndex}`}
            className="inline-block whitespace-nowrap"
          >
            {Array.from(segment).map((character, charIndex) =>
              renderAnimatedUnit(
                character,
                `char-${segmentIndex}-${charIndex}`
              )
            )}
          </span>
        );
      }

      // Default: word-by-word animation.
      return renderAnimatedUnit(
        segment,
        `word-${segmentIndex}`
      );
    });
  };

  return (
    <Tag
      ref={containerRef}
      className={className}
      {...props}
    >
      {/* Accessible complete text */}
      <span className="sr-only">
        {content}
      </span>

      {/* Animated visual text */}
      <span
        aria-hidden="true"
        className={`
          block whitespace-pre-wrap
          ${visualClassName}
        `}
      >
        {renderSegments()}
      </span>
    </Tag>
  );
}
