
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

// ------------------------------------------
// Accessible comparison divider
// ------------------------------------------

function ComparisonDivider({
  position,
  offset,
  orientation,
  minPosition,
  maxPosition,
  step,
  disabled,
  dragging,
  onKeyDown,
  handleLabel,
}) {
  const [ariaValue, setAriaValue] = useState(() =>
    Math.round(position.get())
  );

  // Keep the accessible slider value synchronized.
  // This updates only the small divider component.
  useMotionValueEvent(position, "change", (latest) => {
    setAriaValue(Math.round(latest));
  });

  const isHorizontal = orientation === "horizontal";

  return (
    <motion.div
      className={`
        pointer-events-none absolute z-20
        ${
          isHorizontal
            ? "inset-y-0 w-0.5 -translate-x-1/2"
            : "inset-x-0 h-0.5 -translate-y-1/2"
        }
      `}
      style={
        isHorizontal
          ? { left: offset }
          : { top: offset }
      }
    >
      {/* Divider line */}

      <div className="absolute inset-0 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)]" />

      {/* Accessible drag handle */}

      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={handleLabel}
        aria-orientation={orientation}
        aria-valuemin={minPosition}
        aria-valuemax={maxPosition}
        aria-valuenow={ariaValue}
        aria-valuetext={`Divider position ${ariaValue}%`}
        aria-disabled={disabled}
        onKeyDown={onKeyDown}
        className={`
          pointer-events-auto
          absolute left-1/2 top-1/2
          grid size-12 place-items-center
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          border-2 border-white
          bg-[#111111]
          text-white
          shadow-[0_4px_25px_rgba(0,0,0,0.35)]
          outline-none
          transition-shadow duration-200
          ${
            disabled
              ? "cursor-not-allowed opacity-60"
              : "cursor-grab"
          }
          ${
            dragging
              ? "scale-110 cursor-grabbing"
              : "hover:scale-105"
          }
          focus-visible:ring-4
          focus-visible:ring-white/40
        `}
      >
        <span
          aria-hidden="true"
          className="text-xl leading-none"
        >
          {isHorizontal ? "↔" : "↕"}
        </span>
      </div>
    </motion.div>
  );
}

// ------------------------------------------
// Main comparison component
// ------------------------------------------

export default function BeforeAfterComparison({
  beforeImage,
  afterImage,

  beforeAlt = "Before comparison",
  afterAlt = "After comparison",

  beforeLabel = "Before",
  afterLabel = "After",

  initialPosition = 50,
  minPosition = 0,
  maxPosition = 100,
  step = 1,

  orientation = "horizontal",

  aspectRatio = "16 / 9",
  imageFit = "cover",

  beforeObjectPosition = "center",
  afterObjectPosition = "center",

  beforeImageStyle,
  afterImageStyle,

  smooth = false,
  disabled = false,

  showLabels = true,
  showInstructions = true,
  showDivider = true,

  loading = "lazy",

  className = "",
  viewportClassName = "",
  beforeClassName = "",
  afterClassName = "",
  handleClassName = "",

  handleLabel = "Image comparison divider",

  onPositionChange,
}) {
  const viewportRef = useRef(null);
  const draggingPointerRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  // Make sure the comparison limits stay within 0–100.
  const safeMin = clamp(minPosition, 0, 100);

  const safeMax = clamp(
    maxPosition,
    safeMin,
    100
  );

  const safeStep = Math.max(
    0.1,
    Number(step) || 1
  );

  const safeInitialPosition = clamp(
    initialPosition,
    safeMin,
    safeMax
  );

  const isHorizontal = orientation === "horizontal";

  // ------------------------------------------
  // Motion values
  // ------------------------------------------

  const rawPosition = useMotionValue(
    safeInitialPosition
  );

  const springPosition = useSpring(rawPosition, {
    stiffness: 400,
    damping: 45,
    mass: 0.35,
  });

  // By default, the comparison follows the pointer
  // directly. Spring smoothing is optional.
  const visualPosition =
    smooth && !prefersReducedMotion
      ? springPosition
      : rawPosition;

  // The After image is revealed from the right
  // in horizontal mode and from the bottom
  // in vertical mode.
  const clipPath = useTransform(
    visualPosition,
    (value) => {
      const position = clamp(value, 0, 100);

      return isHorizontal
        ? `inset(0 0 0 ${position}%)`
        : `inset(${position}% 0 0 0)`;
    }
  );

  // Divider position.
  const dividerOffset = useTransform(
    visualPosition,
    (value) => `${clamp(value, 0, 100)}%`
  );

  // ------------------------------------------
  // Initial position synchronization
  // ------------------------------------------

  useEffect(() => {
    rawPosition.set(
      clamp(initialPosition, safeMin, safeMax)
    );
  }, [
    initialPosition,
    safeMin,
    safeMax,
    rawPosition,
  ]);

  // ------------------------------------------
  // Update comparison position
  // ------------------------------------------

  const applyPosition = useCallback(
    (value) => {
      const nextPosition = clamp(
        value,
        safeMin,
        safeMax
      );

      if (
        Math.abs(rawPosition.get() - nextPosition) <
        0.001
      ) {
        return;
      }

      rawPosition.set(nextPosition);

      onPositionChange?.(nextPosition);
    },
    [
      rawPosition,
      safeMin,
      safeMax,
      onPositionChange,
    ]
  );

  // ------------------------------------------
  // Convert pointer coordinates into a percentage
  // ------------------------------------------

  const updateFromPointer = useCallback(
    (event) => {
      const viewport = viewportRef.current;

      if (!viewport) return;

      const rect = viewport.getBoundingClientRect();

      const size = isHorizontal
        ? rect.width
        : rect.height;

      if (size <= 0) return;

      const distance = isHorizontal
        ? event.clientX - rect.left
        : event.clientY - rect.top;

      const percentage = (distance / size) * 100;

      applyPosition(percentage);
    },
    [isHorizontal, applyPosition]
  );

  // ------------------------------------------
  // Pointer interaction
  // ------------------------------------------

  const handlePointerDown = useCallback(
    (event) => {
      if (disabled || !event.isPrimary) return;

      // Only respond to the primary mouse button.
      if (event.button !== 0) return;

      const viewport = event.currentTarget;

      draggingPointerRef.current = event.pointerId;

      setIsDragging(true);

      // Keep receiving pointer events outside the handle.
      try {
        viewport.setPointerCapture(event.pointerId);
      } catch {
        // Ignore unsupported capture situations.
      }

      // Clicking anywhere on the image also moves the divider.
      updateFromPointer(event);
    },
    [disabled, updateFromPointer]
  );

  const handlePointerMove = useCallback(
    (event) => {
      if (
        disabled ||
        draggingPointerRef.current !== event.pointerId
      ) {
        return;
      }

      updateFromPointer(event);
    },
    [disabled, updateFromPointer]
  );

  const finishPointerInteraction = useCallback(
    (event) => {
      if (
        draggingPointerRef.current !== event.pointerId
      ) {
        return;
      }

      draggingPointerRef.current = null;

      setIsDragging(false);

      const viewport = event.currentTarget;

      try {
        if (viewport.hasPointerCapture(event.pointerId)) {
          viewport.releasePointerCapture(event.pointerId);
        }
      } catch {
        // The browser may already have released capture.
      }
    },
    []
  );

  // ------------------------------------------
  // Keyboard interaction
  // ------------------------------------------

  const handleKeyDown = useCallback(
    (event) => {
      if (disabled) return;

      const currentPosition = rawPosition.get();

      let nextPosition = currentPosition;

      const positiveKey = isHorizontal
        ? "ArrowRight"
        : "ArrowDown";

      const negativeKey = isHorizontal
        ? "ArrowLeft"
        : "ArrowUp";

      if (event.key === positiveKey) {
        nextPosition += safeStep;
      } else if (event.key === negativeKey) {
        nextPosition -= safeStep;
      } else if (event.key === "PageUp") {
        nextPosition -= safeStep * 10;
      } else if (event.key === "PageDown") {
        nextPosition += safeStep * 10;
      } else if (event.key === "Home") {
        nextPosition = safeMin;
      } else if (event.key === "End") {
        nextPosition = safeMax;
      } else {
        return;
      }

      event.preventDefault();

      applyPosition(nextPosition);
    },
    [
      disabled,
      isHorizontal,
      rawPosition,
      safeStep,
      safeMin,
      safeMax,
      applyPosition,
    ]
  );

  // ------------------------------------------
  // Render
  // ------------------------------------------

  if (!beforeImage || !afterImage) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-300"
      >
        BeforeAfterComparison requires both beforeImage
        and afterImage.
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      {/* Comparison viewport */}

      <div
        ref={viewportRef}
        role="group"
        aria-label="Before and after image comparison"
        className={`
          relative isolate
          w-full overflow-hidden
          select-none
          rounded-2xl
          bg-neutral-900
          ${
            disabled
              ? "cursor-default"
              : isHorizontal
                ? "cursor-ew-resize"
                : "cursor-ns-resize"
          }
          ${viewportClassName}
        `}
        style={{
          aspectRatio,
          touchAction: isHorizontal
            ? "pan-y"
            : "pan-x",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerInteraction}
        onPointerCancel={finishPointerInteraction}
        onLostPointerCapture={finishPointerInteraction}
      >
        {/* BEFORE IMAGE — BASE LAYER */}

        <img
          src={beforeImage}
          alt={beforeAlt}
          draggable="false"
          loading={loading}
          decoding="async"
          className={`
            pointer-events-none
            absolute inset-0
            h-full w-full
            ${
              imageFit === "contain"
                ? "object-contain"
                : "object-cover"
            }
            ${beforeClassName}
          `}
          style={{
            objectPosition: beforeObjectPosition,
            ...beforeImageStyle,
          }}
        />

        {/* AFTER IMAGE — REVEAL LAYER */}

        <motion.div
          className="
            pointer-events-none
            absolute inset-0
            z-[1] overflow-hidden
          "
          style={{
            clipPath,
          }}
        >
          <img
            src={afterImage}
            alt={afterAlt}
            draggable="false"
            loading={loading}
            decoding="async"
            className={`
              h-full w-full
              ${
                imageFit === "contain"
                  ? "object-contain"
                  : "object-cover"
              }
              ${afterClassName}
            `}
            style={{
              objectPosition: afterObjectPosition,
              ...afterImageStyle,
            }}
          />
        </motion.div>

        {/* LABELS */}

        {showLabels && (
          <>
            <span
              className={`
                pointer-events-none
                absolute z-10
                rounded-full
                border border-white/20
                bg-black/45
                px-4 py-2
                text-xs font-medium uppercase
                tracking-[0.15em]
                text-white
                backdrop-blur-md
                ${
                  isHorizontal
                    ? "bottom-4 left-4"
                    : "left-4 top-4"
                }
              `}
            >
              {beforeLabel}
            </span>

            <span
              className={`
                pointer-events-none
                absolute z-10
                rounded-full
                border border-white/20
                bg-black/45
                px-4 py-2
                text-xs font-medium uppercase
                tracking-[0.15em]
                text-white
                backdrop-blur-md
                ${
                  isHorizontal
                    ? "bottom-4 right-4"
                    : "bottom-4 left-4"
                }
              `}
            >
              {afterLabel}
            </span>
          </>
        )}

        {/* DIVIDER */}

        {showDivider && (
          <ComparisonDivider
            position={rawPosition}
            offset={dividerOffset}
            orientation={orientation}
            minPosition={safeMin}
            maxPosition={safeMax}
            step={safeStep}
            disabled={disabled}
            dragging={isDragging}
            onKeyDown={handleKeyDown}
            handleLabel={handleLabel}
          />
        )}
      </div>

      {/* INSTRUCTIONS */}

      {showInstructions && !disabled && (
        <div className="mt-4 flex items-center justify-center gap-3 text-xs text-neutral-500">
          <span
            aria-hidden="true"
            className="text-base"
          >
            {isHorizontal ? "↔" : "↕"}
          </span>

          <span>
            Drag the slider to compare
          </span>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------
// Utility
// ------------------------------------------

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
