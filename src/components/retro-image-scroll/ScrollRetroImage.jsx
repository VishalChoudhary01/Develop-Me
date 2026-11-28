
"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

import "./retro-image.css";

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

function smootherStep(value) {
  const t = clamp(value, 0, 1);

  return t * t * t * (t * (t * 6 - 15) + 10);
}

export default function ScrollRetroImage({
  src,
  alt = "",
  className = "",
  imageClassName = "",

  // Scroll animation range
  startOffset = "start end",
  endOffset = "start 0.3",

  // Image geometry
  initialAspectRatio = 16 / 9,
  finalAspectRatio = 1,
  initialRadius = 0,
  finalRadius = 28,
  finalWidth = 0.78,

  // Retro effects
  retroIntensity = 1,
  grain = true,
  vignette = true,
  objectPosition = "center",

  disabledOnMobile = false,
  onLoad,
}) {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  const containerWidth = useMotionValue(0);

  const [hasMeasured, setHasMeasured] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const reducedMotion = useReducedMotion();

  if (!src) {
    throw new Error("ScrollRetroImage requires a valid src.");
  }

  const intensity = clamp(
    Number(retroIntensity) || 0,
    0,
    1
  );

  const targetWidth = clamp(finalWidth, 0.3, 1);

  // Measure the stable outer container, not the animated image.
  useLayoutEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const updateWidth = () => {
      const width = element.getBoundingClientRect().width;

      if (width > 0) {
        containerWidth.set(width);
        setHasMeasured(true);
      }
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);

    return () => observer.disconnect();
  }, [containerWidth]);

  // Responsive fallback.
  useEffect(() => {
    if (!disabledOnMobile) return;

    const media = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, [disabledOnMobile]);

  // Track an invisible 1px marker at the image's top.
  // Its position remains stable while the image changes height.
  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: [startOffset, endOffset],
  });

  // Smooth the interpolation curve, not the actual scroll value.
  const progress = useTransform(scrollYProgress, (value) => {
    if (reducedMotion || (disabledOnMobile && isMobile)) {
      return 0;
    }

    return smootherStep(value);
  });

  // 1. Width: full width -> 78%.
  const imageWidth = useTransform(
    progress,
    [0, 1],
    ["100%", `${targetWidth * 100}%`]
  );

  // 2. Height: landscape -> square-ish.
  const imageHeight = useTransform(
    [progress, containerWidth],
    ([p, width]) => {
      if (!width) return 0;

      const currentWidth =
        width * (1 - (1 - targetWidth) * p);

      const currentRatio =
        initialAspectRatio +
        (finalAspectRatio - initialAspectRatio) * p;

      return currentWidth / currentRatio;
    }
  );

  // 3. Border radius: sharp -> rounded.
  const borderRadius = useTransform(
    progress,
    [0, 1],
    [initialRadius, finalRadius]
  );

  // 4. Retro color grading.
  const sepia = useTransform(
    progress,
    [0, 1],
    [0, 0.38 * intensity]
  );

  const saturation = useTransform(
    progress,
    [0, 1],
    [1, 0.7 + (1 - intensity) * 0.3]
  );

  const contrast = useTransform(
    progress,
    [0, 1],
    [1, 1 + 0.14 * intensity]
  );

  const brightness = useTransform(
    progress,
    [0, 1],
    [1, 1 - 0.04 * intensity]
  );

  const imageFilter = useMotionTemplate`
    sepia(${sepia})
    saturate(${saturation})
    contrast(${contrast})
    brightness(${brightness})
  `;

  // 5. Subtle image zoom.
  const imageScale = useTransform(
    progress,
    [0, 1],
    [1, 1.035]
  );

  // 6. Film overlays.
  const washOpacity = useTransform(
    progress,
    [0, 1],
    [0, 0.65 * intensity]
  );

  const grainOpacity = useTransform(
    progress,
    [0, 1],
    [0, 0.3 * intensity]
  );

  const vignetteOpacity = useTransform(
    progress,
    [0, 1],
    [0, 0.85 * intensity]
  );

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
    >
      {/* Stable scroll tracking marker */}
      <span
        ref={triggerRef}
        aria-hidden="true"
        className="
          pointer-events-none
          absolute left-0 top-0
          h-px w-px
        "
      />

      {/* Actual animated image frame */}
      <motion.figure
        className="
          relative m-0 mx-auto
          overflow-hidden
          bg-[#c9c0b2]
        "
        style={{
          width: imageWidth,
          height: hasMeasured ? imageHeight : undefined,
          aspectRatio: hasMeasured
            ? undefined
            : initialAspectRatio,
          borderRadius,
        }}
      >
        {/* Photograph */}
        <motion.img
          src={src}
          alt={alt}
          draggable={false}
          decoding="async"
          loading="lazy"
          onLoad={onLoad}
          className={`
            absolute inset-0
            h-full w-full
            select-none object-cover
            ${imageClassName}
          `}
          style={{
            objectPosition,
            filter: imageFilter,
            scale: imageScale,
          }}
        />

        {/* Warm retro color wash */}
        <motion.div
          aria-hidden="true"
          className="retro-image-wash"
          style={{
            opacity: washOpacity,
          }}
        />

        {/* Analog film grain */}
        {grain && (
          <motion.div
            aria-hidden="true"
            className="retro-image-grain"
            style={{
              opacity: grainOpacity,
            }}
          />
        )}

        {/* Vintage lens vignette */}
        {vignette && (
          <motion.div
            aria-hidden="true"
            className="retro-image-vignette"
            style={{
              opacity: vignetteOpacity,
            }}
          />
        )}
      </motion.figure>
    </div>
  );
}
