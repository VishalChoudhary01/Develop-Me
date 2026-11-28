
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

export default function VelocityReactiveMarquee({
  items = [],
  renderItem,

  // Movement
  direction = "left",
  baseSpeed = 40,
  velocityFactor = 0.12,
  maxSpeed = 360,

  // Reactive distortion
  maxSkew = 7,
  maxScrollVelocity = 1600,

  // Layout
  itemGap = 24,
  className = "",
  viewportClassName = "",
  trackClassName = "",

  // Interaction
  pauseOnHover = true,
  showPauseControl = true,

  // Content
  title = "",
  description = "",
  ariaLabel = "Moving content marquee",
  fadeColor = "#090909",
}) {
  const viewportRef = useRef(null);
  const groupRef = useRef(null);

  const groupWidthRef = useRef(0);
  const hoveringRef = useRef(false);
  const manuallyPausedRef = useRef(false);

  const x = useMotionValue(0);

  const [groupWidth, setGroupWidth] = useState(0);
  const [copyCount, setCopyCount] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  // ------------------------------------------
  // Scroll velocity
  // ------------------------------------------

  const { scrollY } = useScroll();

  // Calculate how fast the user is scrolling.
  const scrollVelocity = useVelocity(scrollY);

  // Smooth out sudden velocity changes.
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 180,
    damping: 32,
    mass: 0.35,
  });

  // Map scroll velocity to horizontal skew.
  // Scrolling down and up produces opposite skew.
  const safeMaxScrollVelocity = Math.max(
    1,
    maxScrollVelocity
  );

  const skewX = useTransform(
    smoothVelocity,
    [
      -safeMaxScrollVelocity,
      0,
      safeMaxScrollVelocity,
    ],
    [
      maxSkew,
      0,
      -maxSkew,
    ]
  );

  // ------------------------------------------
  // Configuration reference
  // ------------------------------------------

  const configRef = useRef({
    direction,
    baseSpeed,
    velocityFactor,
    maxSpeed,
    pauseOnHover,
  });

  // Always expose the latest props to the
  // animation-frame callback.
  configRef.current = {
    direction,
    baseSpeed,
    velocityFactor,
    maxSpeed,
    pauseOnHover,
  };

  // ------------------------------------------
  // Measure the marquee
  // ------------------------------------------

  useEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;

    if (!viewport || !group) return;

    const measure = () => {
      const measuredGroupWidth =
        group.getBoundingClientRect().width;

      const viewportWidth =
        viewport.getBoundingClientRect().width;

      if (
        measuredGroupWidth <= 0 ||
        viewportWidth <= 0
      ) {
        return;
      }

      groupWidthRef.current = measuredGroupWidth;

      setGroupWidth((previous) =>
        Math.abs(previous - measuredGroupWidth) > 0.5
          ? measuredGroupWidth
          : previous
      );

      // Render enough copies to fill the viewport
      // even when the content group is narrow.
      const requiredCopies =
        Math.ceil(viewportWidth / measuredGroupWidth) + 2;

      setCopyCount(Math.max(2, requiredCopies));

      // Reset to a valid starting position after
      // the dimensions change.
      x.set(
        configRef.current.direction === "right"
          ? -measuredGroupWidth
          : 0
      );
    };

    measure();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);

      return () => {
        window.removeEventListener("resize", measure);
      };
    }

    const resizeObserver = new ResizeObserver(measure);

    resizeObserver.observe(viewport);
    resizeObserver.observe(group);

    return () => {
      resizeObserver.disconnect();
    };
  }, [items.length, itemGap, x]);

  // Reset the track when its configured direction changes.
  useEffect(() => {
    if (!groupWidthRef.current) return;

    x.set(
      direction === "right"
        ? -groupWidthRef.current
        : 0
    );
  }, [direction, x]);

  // ------------------------------------------
  // Manual pause
  // ------------------------------------------

  const togglePause = useCallback(() => {
    setIsPaused((previous) => {
      const next = !previous;

      manuallyPausedRef.current = next;

      return next;
    });
  }, []);

  // ------------------------------------------
  // Animation engine
  // ------------------------------------------

  useAnimationFrame((time, delta) => {
    const width = groupWidthRef.current;
    const config = configRef.current;

    if (
      !width ||
      prefersReducedMotion ||
      manuallyPausedRef.current
    ) {
      return;
    }

    // Pause only the continuous movement while hovered.
    if (
      config.pauseOnHover &&
      hoveringRef.current
    ) {
      return;
    }

    // Limit large frame deltas after browser tab inactivity.
    const frameDelta = Math.min(
      Math.max(delta, 0),
      50
    );

    // Current scroll velocity in pixels per second.
    const currentScrollVelocity =
      smoothVelocity.get();

    // Base speed + velocity-based acceleration.
    const base = Math.max(0, config.baseSpeed);

    const maximum = Math.max(
      base,
      config.maxSpeed
    );

    const boost = Math.min(
      maximum - base,
      Math.abs(currentScrollVelocity) *
        Math.max(0, config.velocityFactor)
    );

    const speed = base + boost;

    const directionSign =
      config.direction === "right" ? 1 : -1;

    // Move using elapsed time rather than frame count.
    let nextX =
      x.get() +
      directionSign * speed * (frameDelta / 1000);

    // Wrap by exactly one content-group width.
    // This creates a seamless repeating track.
    if (directionSign < 0) {
      while (nextX <= -width) {
        nextX += width;
      }
    } else {
      while (nextX >= 0) {
        nextX -= width;
      }
    }

    x.set(nextX);
  });

  // ------------------------------------------
  // Empty state
  // ------------------------------------------

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  // ------------------------------------------
  // Render item content
  // ------------------------------------------

  const getItemContent = (item, index, copyIndex) => {
    if (renderItem) {
      return renderItem(item, index, {
        copyIndex,
      });
    }

    if (
      typeof item === "string" ||
      typeof item === "number"
    ) {
      return item;
    }

    return (
      item?.label ||
      item?.title ||
      `Item ${index + 1}`
    );
  };

  const getAccessibleLabel = (item, index) => {
    if (typeof item === "string" || typeof item === "number") {
      return String(item);
    }

    return (
      item?.accessibleLabel ||
      item?.label ||
      item?.title ||
      `Item ${index + 1}`
    );
  };

  // ------------------------------------------
  // Render
  // ------------------------------------------

  return (
    <section
      className={`w-full ${className}`}
      role="region"
      aria-label={ariaLabel}
    >
      {/* Heading and controls */}

      {(title || description || showPauseControl) && (
        <div className="mb-7 flex items-end justify-between gap-5">
          <div className="min-w-0">
            {title && (
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/45">
                {description}
              </p>
            )}
          </div>

          {showPauseControl && !prefersReducedMotion && (
            <button
              type="button"
              onClick={togglePause}
              aria-pressed={isPaused}
              className="
                shrink-0 rounded-full
                border border-white/15
                px-4 py-2
                text-xs font-medium text-white/70
                transition-colors
                hover:border-white/50 hover:text-white
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "
            >
              {isPaused ? "Resume" : "Pause"}
            </button>
          )}
        </div>
      )}

      {/* Marquee viewport */}

      <div
        ref={viewportRef}
        className={`
          relative isolate w-full
          overflow-hidden
          ${viewportClassName}
        `}
        onMouseEnter={() => {
          hoveringRef.current = true;
        }}
        onMouseLeave={() => {
          hoveringRef.current = false;
        }}
        onFocusCapture={() => {
          hoveringRef.current = true;
        }}
        onBlurCapture={(event) => {
          const nextTarget = event.relatedTarget;

          if (!event.currentTarget.contains(nextTarget)) {
            hoveringRef.current = false;
          }
        }}
      >
        {/* Moving track */}

        <motion.div
          className={`
            flex w-max items-stretch
            will-change-transform
            ${trackClassName}
          `}
          style={{
            x,
            skewX: prefersReducedMotion || isPaused
              ? 0
              : skewX,
            visibility: groupWidth > 0
              ? "visible"
              : "hidden",
          }}
        >
          {Array.from(
            { length: copyCount },
            (_, copyIndex) => (
              <div
                key={`marquee-copy-${copyIndex}`}
                ref={
                  copyIndex === 0
                    ? groupRef
                    : undefined
                }
                aria-hidden="true"
                inert={true}
                className="flex w-max shrink-0 items-stretch"
                style={{
                  gap: itemGap,
                  paddingRight: itemGap,
                }}
              >
                {items.map((item, index) => (
                  <div
                    key={
                      `${copyIndex}-${item?.id ?? index}`
                    }
                    className="shrink-0"
                  >
                    {getItemContent(
                      item,
                      index,
                      copyIndex
                    )}
                  </div>
                ))}
              </div>
            )
          )}
        </motion.div>

        {/* Left fade */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-y-0 left-0 z-10
            w-10 sm:w-20
          "
          style={{
            background: `linear-gradient(to right, ${fadeColor}, transparent)`,
          }}
        />

        {/* Right fade */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-y-0 right-0 z-10
            w-10 sm:w-20
          "
          style={{
            background: `linear-gradient(to left, ${fadeColor}, transparent)`,
          }}
        />
      </div>

      {/* Accessible non-moving representation */}

      <ul className="sr-only">
        {items.map((item, index) => (
          <li key={item?.id ?? index}>
            {getAccessibleLabel(item, index)}
          </li>
        ))}
      </ul>

      {prefersReducedMotion && (
        <p className="sr-only">
          Marquee animation is disabled because reduced motion
          is enabled.
        </p>
      )}
    </section>
  );
}
