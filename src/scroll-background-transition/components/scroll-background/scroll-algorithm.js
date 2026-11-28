import { clamp, interpolateColor } from "./color-utils.js";

/**
 * Smoothstep easing.
 *
 * Gradual start → smooth acceleration → gradual finish.
 * This avoids abrupt color changes at transition boundaries.
 */
function smootherStep(value) {
  const t = clamp(value, 0, 1);

  return t * t * t * (t * (t * 6 - 15) + 10);
}

/**
 * Calculate the background color based on actual scroll position.
 *
 * transitionStart:
 * Incoming section top reaches this fraction of viewport height.
 *
 * transitionEnd:
 * Incoming section top reaches this fraction of viewport height.
 *
 * Example:
 * 1.0  = bottom of viewport
 * 0.5  = middle of viewport
 * 0.0  = top of viewport
 *
 * The transition runs continuously while scrolling.
 * Scrolling backward reverses the transition automatically.
 */
export function getBackgroundAtScroll({
  sections = [],
  scrollY = 0,
  viewportHeight = 1,
  initialBackground = "#ffffff",
  transitionStart = 1,
  transitionEnd = 0,
}) {
  if (!sections.length) {
    return initialBackground;
  }

  // Keep sections in document order.
  const orderedSections = [...sections].sort(
    (a, b) => a.top - b.top
  );

  const currentScroll = Math.max(
    0,
    Number(scrollY) || 0
  );

  const viewport = Math.max(
    1,
    Number(viewportHeight) || 1
  );

  // Validate transition settings.
  const requestedStart = Number(transitionStart);
  const requestedEnd = Number(transitionEnd);

  let startFraction = clamp(
    Number.isFinite(requestedStart) ? requestedStart : 1,
    0,
    1.5
  );

  const endFraction = clamp(
    Number.isFinite(requestedEnd) ? requestedEnd : 0,
    0,
    0.99
  );

  // Ensure the transition has a positive distance.
  if (startFraction <= endFraction) {
    startFraction = Math.min(
      1.5,
      endFraction + 0.01
    );
  }

  // Initial background color.
  let currentColor =
    initialBackground ||
    orderedSections[0].background ||
    "#ffffff";

  // Prevent transition ranges from competing.
  let previousTransitionEnd = Number.NEGATIVE_INFINITY;

  // The first section provides the initial background.
  for (
    let index = 1;
    index < orderedSections.length;
    index++
  ) {
    const previousSection = orderedSections[index - 1];
    const nextSection = orderedSections[index];

    const nextColor =
      nextSection.background || currentColor;

    // Calculate transition boundaries in document coordinates.
    const desiredStart =
      nextSection.top - viewport * startFraction;

    const desiredEnd =
      nextSection.top - viewport * endFraction;

    // Avoid overlapping transition ranges.
    const start = Math.max(
      desiredStart,
      previousTransitionEnd
    );

    const end = desiredEnd;

    // Handle sections too close together for a smooth transition.
    if (end <= start) {
      if (currentScroll < end) {
        return currentColor;
      }

      currentColor = nextColor;
      previousTransitionEnd = Math.max(
        previousTransitionEnd,
        end
      );

      continue;
    }

    // ----------------------------------
    // PHASE 1: Before color transition
    // ----------------------------------

    if (currentScroll < start) {
      return currentColor;
    }

    // ----------------------------------
    // PHASE 2: Active color transition
    // ----------------------------------

    if (currentScroll < end) {
      const rawProgress =
        (currentScroll - start) / (end - start);

      // Smooth acceleration and deceleration.
      const easedProgress = smootherStep(rawProgress);

      // Perceptual color interpolation.
      return interpolateColor(
        currentColor,
        nextColor,
        easedProgress
      );
    }

    // ----------------------------------
    // PHASE 3: Transition completed
    // ----------------------------------

    currentColor = nextColor;
    previousTransitionEnd = end;
  }

  return currentColor;
}