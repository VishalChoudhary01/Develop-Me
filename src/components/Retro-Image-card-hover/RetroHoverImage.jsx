import { motion, useReducedMotion } from "motion/react";
import "./retro-hover-image.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * RetroHoverImage
 *
 * Initial state: warm, muted analog-film treatment.
 * Hover/focus state: original, natural image colors.
 *
 * The image frame never changes dimensions on hover.
 */
export default function RetroHoverImage({
  src,
  alt = "",
  className = "",
  imageClassName = "",
  retroIntensity = 1,
  grain = true,
  vignette = true,
  duration = 0.6,
  ease = [0.22, 1, 0.36, 1],
  hoverScale = 1.015,
  borderRadius = 20,
  aspectRatio = "4 / 3",
  objectPosition = "center",
  disabledOnMobile = true,
  sizes = "(max-width: 768px) 100vw, 50vw",
  loading = "lazy",
  fetchPriority,
  revealOnFocus = true,
  tabIndex = 0,
  onLoad,
}) {
  if (!src) {
    throw new Error("RetroHoverImage requires a valid `src` prop.");
  }

  const shouldReduceMotion = useReducedMotion();
  const intensity = clamp(Number(retroIntensity) || 0, 0, 1);
  const safeDuration = shouldReduceMotion ? 0 : Math.max(0, duration);
  const safeScale = clamp(Number(hoverScale) || 1, 1, 1.08);

  // Keep the frame dimensions fixed. Only visual treatment changes.
  const frameStyle = {
    borderRadius,
    aspectRatio,
  };

  const transition = {
    duration: safeDuration,
    ease,
  };

  const cardVariants = {
    retro: {},
    original: {},
  };

  const imageVariants = {
    retro: {
      filter: `sepia(${30 * intensity}%) saturate(${70 + (1 - intensity) * 30}%) contrast(${92 + (1 - intensity) * 8}%) brightness(${94 + (1 - intensity) * 6}%)`,
      scale: 1,
      transition,
    },
    original: {
      filter: "sepia(0%) saturate(100%) contrast(100%) brightness(100%)",
      scale: safeScale,
      transition,
    },
  };

  const washVariants = {
    retro: { opacity: 0.42 * intensity, transition },
    original: { opacity: 0, transition },
  };

  const grainVariants = {
    retro: { opacity: grain ? 0.2 * intensity : 0, transition },
    original: { opacity: 0, transition },
  };

  const vignetteVariants = {
    retro: { opacity: vignette ? 0.27 * intensity : 0, transition },
    original: { opacity: 0, transition },
  };

  return (
    <motion.figure
      className={`retro-hover-image group relative m-0 w-full overflow-hidden bg-[#d2c8b8] ${className}`}
      style={frameStyle}
      variants={cardVariants}
      initial="retro"
      animate="retro"
      whileHover="original"
      whileFocus={revealOnFocus ? "original" : undefined}
      tabIndex={tabIndex}
      role="group"
      aria-label={alt ? `Image: ${alt}. Hover or focus to reveal original colors.` : "Retro photograph. Hover or focus to reveal original colors."}
      data-retro-hover-image="true"
    >
      <motion.img
        src={src}
        alt={alt}
        className={`absolute inset-0 block h-full w-full select-none object-cover ${imageClassName}`}
        style={{ objectPosition }}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        draggable={false}
        onLoad={onLoad}
        variants={imageVariants}
      />

      {/* Warm analog color cast. */}
      <motion.span
        aria-hidden="true"
        className="retro-hover-image__wash"
        variants={washVariants}
      />

      {/* Static SVG noise texture; only opacity changes. */}
      {grain && (
        <motion.span
          aria-hidden="true"
          className="retro-hover-image__grain"
          variants={grainVariants}
        />
      )}

      {/* Soft vintage lens falloff. */}
      {vignette && (
        <motion.span
          aria-hidden="true"
          className="retro-hover-image__vignette"
          variants={vignetteVariants}
        />
      )}

      <span className="sr-only">Hover over this image or focus it using the keyboard to see its original colors.</span>
    </motion.figure>
  );
}
