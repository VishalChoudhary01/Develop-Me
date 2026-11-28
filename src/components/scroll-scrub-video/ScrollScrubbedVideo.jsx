
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

export default function ScrollScrubbedVideo({
  src,
  poster,
  startTime = 0,
  endTime,

  preload = "auto",
  muted = true,
  playsInline = true,
  decorative = true,
  showControls = false,

  fit = "cover",

  className = "",
  mediaColumnClassName = "",
  stageClassName = "",
  videoClassName = "",
  contentClassName = "",
  overlayClassName = "",

  showGradient = true,
  showProgress = true,

  overlay,
  children,

  onProgress,
  onReady,
  onError,

  errorMessage = "The video could not be loaded.",
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const frameRef = useRef(null);

  const pendingProgressRef = useRef(0);

  const [hasError, setHasError] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // ------------------------------------------
  // Video seeking
  // ------------------------------------------

  const scheduleSeek = useCallback(
    (progress) => {
      pendingProgressRef.current = clamp(progress, 0, 1);

      if (prefersReducedMotion) return;

      if (frameRef.current !== null) return;

      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;

        const video = videoRef.current;

        if (
          !video ||
          video.readyState < 1 ||
          !Number.isFinite(video.duration) ||
          video.duration <= 0
        ) {
          return;
        }

        // Wait for the current seek to finish.
        if (video.seeking) return;

        const duration = video.duration;

        const safeStart = clamp(
          Number.isFinite(startTime) ? startTime : 0,
          0,
          duration
        );

        const safeEnd = clamp(
          Number.isFinite(endTime) ? endTime : duration,
          safeStart,
          duration
        );

        const targetTime =
          safeStart +
          pendingProgressRef.current * (safeEnd - safeStart);

        if (Math.abs(video.currentTime - targetTime) < 0.02) {
          return;
        }

        try {
          video.currentTime = targetTime;
        } catch {
          // A later media event can retry the seek.
        }
      });
    },
    [startTime, endTime, prefersReducedMotion]
  );

  // ------------------------------------------
  // Scroll progress
  // ------------------------------------------

  useMotionValueEvent(
    scrollYProgress,
    "change",
    (progress) => {
      scheduleSeek(progress);
      onProgress?.(progress);
    }
  );

  // ------------------------------------------
  // Video metadata
  // ------------------------------------------

  const handleLoadedMetadata = useCallback(
    (event) => {
      const video = event.currentTarget;

      if (prefersReducedMotion) {
        video.pause();

        try {
          video.currentTime = clamp(
            Number.isFinite(startTime) ? startTime : 0,
            0,
            video.duration
          );
        } catch {
          // Ignore temporary media seeking errors.
        }
      } else {
        scheduleSeek(scrollYProgress.get());
      }

      onReady?.({
        video,
        duration: video.duration,
      });
    },
    [
      prefersReducedMotion,
      startTime,
      scheduleSeek,
      scrollYProgress,
      onReady,
    ]
  );

  // Catch up to the latest scroll position after seeking.
  const handleSeeked = useCallback(() => {
    if (prefersReducedMotion) return;

    scheduleSeek(scrollYProgress.get());
  }, [
    prefersReducedMotion,
    scheduleSeek,
    scrollYProgress,
  ]);

  // ------------------------------------------
  // Cleanup
  // ------------------------------------------

  const cancelSeek = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (
      !video ||
      video.readyState < 1 ||
      !Number.isFinite(video.duration)
    ) {
      return;
    }

    if (prefersReducedMotion) {
      video.pause();

      try {
        video.currentTime = clamp(
          Number.isFinite(startTime) ? startTime : 0,
          0,
          video.duration
        );
      } catch {
        // Ignore temporary media seeking errors.
      }
    } else {
      scheduleSeek(scrollYProgress.get());
    }
  }, [
    prefersReducedMotion,
    startTime,
    endTime,
    scheduleSeek,
    scrollYProgress,
  ]);

  useEffect(() => {
    return cancelSeek;
  }, [cancelSeek]);

  const handleError = useCallback(
    (event) => {
      cancelSeek();
      setHasError(true);
      onError?.(event);
    },
    [cancelSeek, onError]
  );

  const controlsEnabled =
    showControls ||
    (!decorative && prefersReducedMotion === true);

  // ------------------------------------------
  // Layout
  // ------------------------------------------

  return (
    <section
      ref={sectionRef}
      className={`
        relative grid w-full
        grid-cols-1 items-stretch
        md:grid-cols-2
        ${className}
      `}
    >
      {/* LEFT COLUMN — STICKY VIDEO */}

      <div
        className={`
          relative h-[48svh] w-full
          self-start
          md:sticky md:top-0 md:h-[100svh]
          ${mediaColumnClassName}
        `}
      >
        <div
          className={`
            relative isolate h-full w-full
            overflow-hidden bg-[#050505]
            ${stageClassName}
          `}
        >
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            preload={preload}
            muted={muted}
            playsInline={playsInline}
            controls={controlsEnabled}
            autoPlay={false}
            aria-label={decorative ? undefined : "Scroll-controlled video"}
            aria-hidden={decorative ? "true" : undefined}
            className={`
              absolute inset-0
              h-full w-full
              ${fit === "contain" ? "object-contain" : "object-cover"}
              ${videoClassName}
            `}
            onLoadStart={() => {
              cancelSeek();
              setHasError(false);
            }}
            onLoadedMetadata={handleLoadedMetadata}
            onLoadedData={() => {
              if (!prefersReducedMotion) {
                scheduleSeek(scrollYProgress.get());
              }
            }}
            onSeeked={handleSeeked}
            onError={handleError}
          />

          {/* Video gradient */}

          {showGradient && (
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0 z-[1]
                bg-gradient-to-t
                from-black/50 via-transparent to-transparent
              "
            />
          )}

          {/* Optional video overlay */}

          {overlay && (
            <div
              className={`
                pointer-events-none absolute inset-0 z-[2]
                ${overlayClassName}
              `}
            >
              {overlay}
            </div>
          )}

          {/* Scroll progress */}

          {showProgress && (
            <motion.div
              aria-hidden="true"
              className="
                absolute bottom-0 left-0 right-0 z-10
                h-[3px] origin-left bg-white
              "
              style={{
                scaleX: scrollYProgress,
                transformOrigin: "left center",
              }}
            />
          )}

          {/* Error */}

          {hasError && (
            <div
              role="alert"
              className="
                absolute inset-0 z-20
                grid place-items-center
                bg-black/90 p-6 text-center text-white
              "
            >
              {errorMessage}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN — SCROLLING CONTENT */}

      <div
        className={`
          relative flex min-w-0 w-full flex-col
          ${contentClassName}
        `}
      >
        {children}
      </div>
    </section>
  );
}
