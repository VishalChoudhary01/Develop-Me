import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import "./retro-image.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// Smooth start and finish while keeping the animation directly linked to scroll.
function smootherStep(value) {
  const t = clamp(value, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Scroll-linked image transformation:
 * small retro square -> full-width modern landscape.
 *
 * The outer stage has a stable aspect ratio. Only the inner frame animates,
 * so changing the image geometry cannot move the element being measured by useScroll.
 */
export default function ScrollRetroImage({
  src,
  alt = "",
  className = "",
  imageClassName = "",
  initialWidth = 0.58,
  finalWidth = 1,
  initialAspectRatio = 1,
  finalAspectRatio = 16 / 9,
  initialRadius = 28,
  finalRadius = 4,
  initialSepia = 0.34,
  initialSaturation = 0.68,
  finalSaturation = 1.2,
  initialContrast = 0.92,
  finalContrast = 1.12,
  initialBrightness = 0.94,
  finalBrightness = 1.04,
  grain = true,
  vignette = true,
  warmWash = true,
  retroIntensity = 1,
  startOffset = "start end",
  endOffset = "center center",
  disabledOnMobile = false,
  sizes = "(max-width: 768px) 100vw, 90vw",
  loading = "lazy",
  fetchPriority,
  objectPosition = "center",
  onLoad,
  onError,
}) {
  if (!src) {
    throw new Error("ScrollRetroImage requires a valid `src` prop.");
  }

  const [isMobile, setIsMobile] = useState(false);
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const intensity = clamp(Number(retroIntensity) || 0, 0, 1);

  const safeInitialWidth = clamp(Number(initialWidth) || 0.58, 0.1, 1);
  const safeFinalWidth = clamp(Number(finalWidth) || 1, 0.1, 1);
  const safeInitialRatio = Math.max(0.1, Number(initialAspectRatio) || 1);
  const safeFinalRatio = Math.max(0.1, Number(finalAspectRatio) || (16 / 9));

  // Keep the measured scroll target stable. Its height is the larger of the
  // initial and final image heights; the inner image morphs inside this stage.
  const maxHeightFraction = Math.max(
    safeInitialWidth / safeInitialRatio,
    safeFinalWidth / safeFinalRatio
  );
  const stageAspectRatio = 1 / maxHeightFraction;

  // Track the stable outer stage, never the animated inner frame.
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: [startOffset, endOffset],
  });

  useEffect(() => {
    if (!disabledOnMobile || typeof window === "undefined") return undefined;
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, [disabledOnMobile]);

  const progress = useTransform(scrollYProgress, (value) => {
    if (shouldReduceMotion || (disabledOnMobile && isMobile)) return 1;
    return smootherStep(value);
  });

  const width = useTransform(
    progress,
    [0, 1],
    [`${safeInitialWidth * 100}%`, `${safeFinalWidth * 100}%`]
  );

  const aspectRatio = useTransform(
    progress,
    [0, 1],
    [safeInitialRatio, safeFinalRatio]
  );

  const borderRadius = useTransform(
    progress,
    [0, 1],
    [initialRadius, finalRadius]
  );

  const imageFilter = useTransform(progress, (value) => {
    const sepia = initialSepia * intensity * (1 - value);
    const saturation = initialSaturation +
      (finalSaturation - initialSaturation) * value;
    const contrast = initialContrast +
      (finalContrast - initialContrast) * value;
    const brightness = initialBrightness +
      (finalBrightness - initialBrightness) * value;

    return `sepia(${sepia}) saturate(${saturation}) contrast(${contrast}) brightness(${brightness})`;
  });

  const imageScale = useTransform(progress, [0, 1], [1.06, 1]);
  const washOpacity = useTransform(progress, [0, 1], [warmWash ? 0.42 * intensity : 0, 0]);
  const grainOpacity = useTransform(progress, [0, 1], [grain ? 0.25 * intensity : 0, 0]);
  const vignetteOpacity = useTransform(progress, [0, 1], [vignette ? 0.55 * intensity : 0, 0]);

  const stageStyle = useMemo(
    () => ({ aspectRatio: stageAspectRatio }),
    [stageAspectRatio]
  );

  return (
    <div
      ref={stageRef}
      className={`retro-scroll-stage ${className}`}
      style={stageStyle}
      data-retro-scroll-stage
    >
      <motion.figure
        className="retro-scroll-frame"
        style={{
          width,
          aspectRatio,
          borderRadius,
        }}
        data-retro-scroll-frame
      >
        <motion.img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          draggable={false}
          onLoad={onLoad}
          onError={onError}
          className={`retro-scroll-image ${imageClassName}`}
          style={{
            objectPosition,
            filter: imageFilter,
            scale: imageScale,
          }}
        />

        {warmWash && (
          <motion.div
            aria-hidden="true"
            className="retro-scroll-wash"
            style={{ opacity: washOpacity }}
          />
        )}

        {grain && (
          <motion.div
            aria-hidden="true"
            className="retro-scroll-grain"
            style={{ opacity: grainOpacity }}
          />
        )}

        {vignette && (
          <motion.div
            aria-hidden="true"
            className="retro-scroll-vignette"
            style={{ opacity: vignetteOpacity }}
          />
        )}
      </motion.figure>
    </div>
  );
}
