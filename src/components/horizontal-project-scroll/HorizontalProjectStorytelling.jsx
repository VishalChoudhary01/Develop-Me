
"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function HorizontalProjectStorytelling({
  projects = [],

  // Intro content
  eyebrow = "Selected work / 2026",
  heading = "Ideas brought to life.",
  description = "A collection of digital experiences shaped by thoughtful design and engineering.",

  // Closing content
  showOutro = true,
  outroTitle = "Have something meaningful to create?",
  outroDescription = "Let's build something worth remembering.",
  outroHref = "mailto:hello@example.com",

  // Layout
  panelWidth = "min(82vw, 1120px)",
  panelHeight = "min(72svh, 680px)",
  gap = "clamp(24px, 4vw, 64px)",
  edgePadding = "clamp(24px, 7vw, 100px)",

  // Appearance
  background = "#EEECE5",
  textColor = "#25251F",
  accentColor = "#927753",

  // Responsive
  mobileBreakpoint = 767,

  // Progress
  showProgress = true,
  className = "",
}) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const measureFrame = useRef(0);

  const [isMobile, setIsMobile] = useState(false);

  const [metrics, setMetrics] = useState({
    distance: 0,
    viewportHeight: 0,
  });

  const prefersReducedMotion = useReducedMotion();

  const stacked = isMobile || Boolean(prefersReducedMotion);

  /*
   * Track the complete outer section.
   *
   * The section height is:
   * viewport height + horizontal overflow distance.
   *
   * Therefore, vertical scroll distance and horizontal
   * translation distance are equal.
   */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
    trackContentSize: true,
  });

  // Map vertical scroll progress to horizontal translation.
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -metrics.distance]
  );

  // Progress bar follows the same scroll progress.
  const progress = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  /*
   * Responsive breakpoint.
   * Below the breakpoint, render ordinary vertical content.
   */
  useEffect(() => {
    const media = window.matchMedia(
      `(max-width: ${mobileBreakpoint}px)`
    );

    const update = () => setIsMobile(media.matches);

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, [mobileBreakpoint]);

  /*
   * Measure the actual horizontal overflow.
   *
   * Distance = track scrollWidth - viewport clientWidth.
   *
   * ResizeObserver handles responsive resizing and
   * dynamic track dimension changes.
   */
  const measure = useCallback(() => {
    if (measureFrame.current) {
      cancelAnimationFrame(measureFrame.current);
    }

    measureFrame.current = requestAnimationFrame(() => {
      measureFrame.current = 0;

      const viewport = viewportRef.current;
      const track = trackRef.current;

      if (!viewport || !track) return;

      const viewportWidth = viewport.clientWidth;
      const viewportHeight = window.innerHeight;

      const distance = Math.max(
        0,
        track.scrollWidth - viewportWidth
      );

      setMetrics((previous) => {
        if (
          Math.abs(previous.distance - distance) < 1 &&
          Math.abs(previous.viewportHeight - viewportHeight) < 1
        ) {
          return previous;
        }

        return {
          distance,
          viewportHeight,
        };
      });
    });
  }, []);

  useSafeLayoutEffect(() => {
    measure();

    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) return;

    let resizeObserver;

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(measure);

      resizeObserver.observe(viewport);
      resizeObserver.observe(track);
    }

    window.addEventListener("resize", measure, {
      passive: true,
    });

    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      resizeObserver?.disconnect();

      window.removeEventListener("resize", measure);

      if (measureFrame.current) {
        cancelAnimationFrame(measureFrame.current);
        measureFrame.current = 0;
      }
    };
  }, [measure, stacked, projects.length]);

  const rootHeight = stacked
    ? "auto"
    : metrics.viewportHeight
      ? `${metrics.viewportHeight + metrics.distance}px`
      : "100svh";

  const trackStyle = {
    x: stacked ? 0 : x,
    gap,
    paddingInline: edgePadding,
  };

  const panelStyle = {
    width: stacked ? "100%" : panelWidth,
    height: stacked ? "auto" : panelHeight,
    flex: "0 0 auto",
  };

  return (
    <section
      ref={sectionRef}
      className={`horizontal-story relative w-full ${className}`}
      style={{
        height: rootHeight,
        background,
        color: textColor,
      }}
      aria-label="Horizontal project storytelling"
    >
      {/* Sticky viewport on desktop */}
      <div
        ref={viewportRef}
        className={
          stacked
            ? "relative w-full overflow-visible"
            : "sticky top-0 flex h-svh w-full flex-col justify-center overflow-hidden"
        }
      >
        {/* Top editorial label */}
        <div className="absolute left-6 top-7 z-20 flex items-center gap-3 text-xs uppercase tracking-[0.2em] md:left-10">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: accentColor }}
          />
          {eyebrow}
        </div>

        {/* Horizontal track */}
        <motion.div
          ref={trackRef}
          className={
            stacked
              ? "flex w-full flex-col items-stretch"
              : "flex h-full w-max min-w-full flex-nowrap items-center"
          }
          style={trackStyle}
        >
          {/* INTRO PANEL */}
          <div
            className={
              stacked
                ? "flex min-h-[65svh] w-full shrink-0 flex-col justify-center py-20"
                : "flex h-full shrink-0 flex-col justify-center"
            }
            style={panelStyle}
          >
            <div className="max-w-4xl">
              <p
                className="mb-8 text-xs font-semibold uppercase tracking-[0.24em]"
                style={{ color: accentColor }}
              >
                00 / Introduction
              </p>

              <h2 className="text-5xl font-semibold leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-8xl">
                {heading}
              </h2>

              <p className="mt-8 max-w-xl text-base leading-relaxed opacity-65 sm:text-lg">
                {description}
              </p>

              <div
                className="mt-10 text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: accentColor }}
              >
                Scroll to explore <span className="ml-2">→</span>
              </div>
            </div>
          </div>

          {/* PROJECT PANELS */}
          {projects.map((project, index) => (
            <div
              key={project.id || project.number || index}
              className="shrink-0"
              style={panelStyle}
            >
              <article
                className="
                  grid h-full min-h-[440px]
                  grid-cols-1 overflow-hidden
                  rounded-[24px]
                  bg-[#E5E0D6]
                  text-[#24231F]
                  shadow-[0_20px_80px_rgba(40,30,20,0.08)]
                  md:grid-cols-[1.08fr_0.92fr]
                "
              >
                {/* Image */}
                <div className="relative min-h-[280px] overflow-hidden bg-neutral-300 md:min-h-0">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.alt || project.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="
                        absolute inset-0 h-full w-full
                        object-cover
                        transition-transform duration-700
                        hover:scale-[1.035]
                      "
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#C8BDAA]">
                      <span className="text-sm uppercase tracking-widest text-[#514838]">
                        Project {project.number || index + 1}
                      </span>
                    </div>
                  )}

                  <span className="absolute left-5 top-5 rounded-full bg-black/30 px-4 py-2 text-xs text-white backdrop-blur-md">
                    {project.category || "Featured project"}
                  </span>
                </div>

                {/* Project information */}
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                  <div>
                    <div
                      className="mb-10 text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: accentColor }}
                    >
                      Project / {String(index + 1).padStart(2, "0")}
                    </div>

                    <h3 className="text-3xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                      {project.title}
                    </h3>

                    <p className="mt-6 text-sm leading-relaxed opacity-65 sm:text-base">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-12 flex flex-wrap items-end justify-between gap-4 border-t border-black/15 pt-6">
                    <div>
                      <p className="text-xs uppercase tracking-widest opacity-50">
                        Technologies
                      </p>

                      <p className="mt-2 text-xs font-medium leading-relaxed sm:text-sm">
                        {Array.isArray(project.stack)
                          ? project.stack.join(" · ")
                          : project.stack}
                      </p>
                    </div>

                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold transition-transform hover:translate-x-1"
                      >
                        View project ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}

          {/* OUTRO PANEL */}
          {showOutro && (
            <div
              className="flex shrink-0 flex-col justify-center"
              style={panelStyle}
            >
              <p
                className="mb-8 text-xs font-semibold uppercase tracking-[0.24em]"
                style={{ color: accentColor }}
              >
                The next chapter
              </p>

              <h2 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl">
                {outroTitle}
              </h2>

              <p className="mt-8 max-w-lg text-lg leading-relaxed opacity-65">
                {outroDescription}
              </p>

              <a
                href={outroHref}
                className="
                  mt-10 inline-flex w-fit
                  rounded-full bg-[#25251F]
                  px-7 py-4 text-sm font-medium text-white
                  transition-transform hover:-translate-y-1
                "
              >
                Let's talk <span className="ml-3">↗</span>
              </a>
            </div>
          )}
        </motion.div>

        {/* Scroll progress */}
        {showProgress && !stacked && (
          <div className="absolute bottom-7 left-6 right-6 z-20 h-[2px] overflow-hidden bg-black/10 md:left-10 md:right-10">
            <motion.div
              className="h-full origin-left"
              style={{
                scaleX: scrollYProgress,
                background: accentColor,
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
