
"use client";

import { useCallback, useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import "./cube-project-carousel.css";

const FACE_POSITIONS = [
  "front",
  "right",
  "back",
  "left",
];

const mod = (value, divisor) =>
  ((value % divisor) + divisor) % divisor;

export default function CubeProjectCarousel({
  projects = [],
  className = "",
  title = "Selected projects",
  eyebrow = "Selected work / 01—04",
}) {
  const [rotationStep, setRotationStep] = useState(0);

  const prefersReducedMotion = useReducedMotion();

  const hasValidProjects =
    Array.isArray(projects) && projects.length === 4;

  const activeIndex = mod(rotationStep, 4);

  const activeProject = hasValidProjects
    ? projects[activeIndex]
    : null;

  // ------------------------------------------
  // Navigation
  // ------------------------------------------

  const goNext = useCallback(() => {
    setRotationStep((current) => current + 1);
  }, []);

  const goPrevious = useCallback(() => {
    setRotationStep((current) => current - 1);
  }, []);

  // Navigate to a project using the shortest
  // available rotation direction.
  const goToProject = useCallback((targetIndex) => {
    setRotationStep((currentStep) => {
      const currentIndex = mod(currentStep, 4);

      let difference = targetIndex - currentIndex;

      if (difference > 2) {
        difference -= 4;
      }

      if (difference < -2) {
        difference += 4;
      }

      return currentStep + difference;
    });
  }, []);

  // Keyboard navigation.
  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
      }
    },
    [goNext, goPrevious]
  );

  // ------------------------------------------
  // Development-friendly data validation
  // ------------------------------------------

  if (!hasValidProjects) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-300"
      >
        CubeProjectCarousel requires exactly four projects.
        Please provide four project objects.
      </div>
    );
  }

  const rotationTransition = prefersReducedMotion
    ? {
        duration: 0.01,
      }
    : {
        type: "spring",
        stiffness: 75,
        damping: 17,
        mass: 1.1,
      };

  // ------------------------------------------
  // Render
  // ------------------------------------------

  return (
    <section
      className={`
        cube-carousel
        relative w-full
        rounded-3xl
        border border-white/10
        bg-[#090909]
        px-5 py-12
        text-white
        sm:px-8 sm:py-16
        lg:px-14 lg:py-20
        ${className}
      `}
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="
          grid grid-cols-1
          items-center
          gap-14
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-8
        "
      >
        {/* LEFT: PROJECT INFORMATION */}

        <div className="relative z-10 mx-auto w-full max-w-xl">
          <div className="mb-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />

              <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/45">
                {eyebrow}
              </p>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/45">
              Explore a collection of projects through a
              rotating three-dimensional cube.
            </p>
          </div>

          {/* Animated project information */}

          <div
            className="min-h-[290px] sm:min-h-[320px]"
            aria-live="polite"
            aria-atomic="true"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 20 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : -14,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                    {activeProject.category}
                  </span>

                  {activeProject.year && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-white/30" />

                      <span className="text-xs text-white/40">
                        {activeProject.year}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="max-w-lg text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
                  {activeProject.title}
                </h3>

                <p className="mt-6 max-w-md text-sm leading-7 text-white/55 sm:text-base">
                  {activeProject.description}
                </p>

                {/* Project tags */}

                {activeProject.tags?.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="
                          rounded-full
                          border border-white/10
                          bg-white/[0.04]
                          px-3 py-1.5
                          text-xs text-white/60
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Project link */}

                {activeProject.href && (
                  <a
                    href={activeProject.href}
                    target={
                      activeProject.external
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      activeProject.external
                        ? "noreferrer"
                        : undefined
                    }
                    className="
                      group mt-9 inline-flex
                      items-center gap-3
                      text-sm font-medium text-white
                      transition-colors
                      hover:text-white/60
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-white
                    "
                  >
                    Explore project

                    <span
                      aria-hidden="true"
                      className="
                        inline-block
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    >
                      ↗
                    </span>
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* NAVIGATION */}

          <div className="mt-12 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrevious}
                aria-label="Previous project"
                className="
                  grid size-12 place-items-center
                  rounded-full
                  border border-white/15
                  text-xl
                  transition-all duration-300
                  hover:border-white
                  hover:bg-white
                  hover:text-black
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-white
                "
              >
                <span aria-hidden="true">←</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="
                  grid size-12 place-items-center
                  rounded-full
                  border border-white/15
                  text-xl
                  transition-all duration-300
                  hover:border-white
                  hover:bg-white
                  hover:text-black
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-white
                "
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            {/* Project indicators */}

            <div className="flex items-center gap-2">
              {projects.map((project, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => goToProject(index)}
                    aria-label={`Show project ${index + 1}: ${project.title}`}
                    aria-pressed={isActive}
                    className={`
                      h-1 rounded-full
                      transition-all duration-300
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-white
                      ${
                        isActive
                          ? "w-9 bg-white"
                          : "w-3 bg-white/25 hover:bg-white/60"
                      }
                    `}
                  />
                );
              })}
            </div>

            {/* Current index */}

            <div className="ml-auto flex items-center gap-2 font-mono text-xs text-white/45">
              <span className="text-white">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>

              <span>/</span>

              <span>04</span>
            </div>
          </div>

          <p className="mt-7 text-[10px] uppercase tracking-[0.2em] text-white/25">
            Use ← → keys to rotate the cube
          </p>
        </div>

        {/* RIGHT: 3D CUBE */}

        <div className="relative flex min-w-0 items-center justify-center py-5 lg:py-0">
          <div className="cube-carousel__stage">
            <div className="cube-carousel__shadow" />

            <div className="cube-carousel__tilt">
              <motion.div
                className="cube-carousel__rotor"
                initial={false}
                animate={{
                  rotateY: prefersReducedMotion
                    ? -activeIndex * 90
                    : -rotationStep * 90,
                }}
                transition={rotationTransition}
              >
                {/* Four vertical project faces */}

                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    className={`
                      cube-carousel__face
                      cube-carousel__face--${FACE_POSITIONS[index]}
                    `}
                  >
                    {project.image && (
                      <img
                        src={project.image}
                        alt=""
                        draggable="false"
                        loading="eager"
                        decoding="async"
                        className="cube-carousel__face-image"
                      />
                    )}

                    <div className="cube-carousel__face-copy">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/80 sm:text-xs">
                          Project / {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-[10px] uppercase tracking-[0.16em] text-white/65">
                          {project.year || "Featured"}
                        </span>
                      </div>

                      <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-white/65">
                          {project.category}
                        </p>

                        <h3 className="max-w-[90%] text-3xl font-semibold leading-[1.04] tracking-tight sm:text-4xl">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Top and bottom surfaces */}

                <div
                  aria-hidden="true"
                  className="
                    cube-carousel__face
                    cube-carousel__face--top
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    cube-carousel__face
                    cube-carousel__face--bottom
                  "
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
