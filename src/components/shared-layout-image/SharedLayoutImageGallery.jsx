
"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";

const columnClasses = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

const imageSpring = {
  type: "spring",
  stiffness: 260,
  damping: 30,
  mass: 0.8,
};

const detailVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

function ProjectDetail({
  project,
  layoutId,
  onClose,
  onExitComplete,
  reducedMotion,
  background,
  accentColor,
  closeLabel,
}) {
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const titleId = useId();

  // Keyboard support and focus management.
  useEffect(() => {
    const dialog = dialogRef.current;

    const previousFocus = document.activeElement;

    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = dialog.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      const elements = Array.from(focusable);

      if (!elements.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);

      // Focus restoration is handled after the exit animation.
      if (previousFocus?.isConnected) {
        // The gallery will restore focus to the originating card.
      }
    };
  }, [onClose]);

  const stack = Array.isArray(project.stack)
    ? project.stack
    : project.stack
      ? [project.stack]
      : [];

  const transition = reducedMotion
    ? { duration: 0.01 }
    : imageSpring;

  return (
    <motion.div
      className="
        fixed inset-0 z-[100]
        overflow-y-auto overscroll-contain
        bg-[#171916]/95
        text-white backdrop-blur-xl
      "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.3,
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="mx-auto min-h-screen w-full max-w-7xl px-5 py-6 sm:px-10 sm:py-10"
      >
        {/* Detail header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: accentColor }}
            >
              Selected project / {project.number || project.id}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="
              group flex h-12 items-center gap-3
              rounded-full border border-white/20
              px-5 text-sm text-white
              transition-colors hover:bg-white/10
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-white
            "
          >
            <span>Close</span>
            <span
              aria-hidden="true"
              className="text-xl transition-transform group-hover:rotate-90"
            >
              ×
            </span>
          </button>
        </div>

        {/* SHARED IMAGE TARGET */}
        <motion.div
          layout
          transition={{
            layout: transition,
          }}
          className="
            relative mb-10 w-full
            overflow-hidden rounded-2xl
            bg-neutral-800
          "
        >
          <motion.img
            layoutId={layoutId}
            src={project.image}
            alt={project.alt || project.title}
            className="
              block h-[clamp(240px,55svh,620px)]
              w-full object-cover
            "
            style={{
              borderRadius: 16,
            }}
            transition={{
              layout: transition,
            }}
          />
        </motion.div>

        {/* Project content */}
        <motion.div
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reducedMotion ? 0 : 0.09,
                delayChildren: reducedMotion ? 0 : 0.15,
              },
            },
          }}
          className="
            grid gap-10 pb-16
            md:grid-cols-[1fr_280px]
            lg:grid-cols-[1fr_360px]
          "
        >
          <div>
            <motion.p
              variants={detailVariants}
              transition={{ duration: reducedMotion ? 0.01 : 0.5 }}
              className="
                mb-5 text-xs font-semibold
                uppercase tracking-[0.2em]
              "
              style={{ color: accentColor }}
            >
              {project.category || "Selected work"}
            </motion.p>

            <motion.h1
              id={titleId}
              variants={detailVariants}
              transition={{ duration: reducedMotion ? 0.01 : 0.55 }}
              className="
                max-w-4xl text-4xl font-semibold
                leading-[1.02] tracking-[-0.055em]
                sm:text-6xl lg:text-7xl
              "
            >
              {project.title}
            </motion.h1>

            <motion.p
              variants={detailVariants}
              transition={{ duration: reducedMotion ? 0.01 : 0.55 }}
              className="
                mt-8 max-w-2xl text-base
                leading-relaxed text-white/65 sm:text-lg
              "
            >
              {project.description}
            </motion.p>
          </div>

          <div className="space-y-8">
            <motion.div
              variants={detailVariants}
              transition={{ duration: reducedMotion ? 0.01 : 0.5 }}
            >
              <p
                className="mb-3 text-xs font-semibold uppercase tracking-widest"
                style={{ color: accentColor }}
              >
                Technologies
              </p>

              <div className="flex flex-wrap gap-2">
                {stack.map((technology) => (
                  <span
                    key={technology}
                    className="
                      rounded-full border border-white/15
                      px-3 py-2 text-xs text-white/75
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.div>

            {project.year && (
              <motion.div
                variants={detailVariants}
                transition={{ duration: reducedMotion ? 0.01 : 0.5 }}
              >
                <p
                  className="mb-2 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: accentColor }}
                >
                  Year
                </p>
                <p className="text-sm text-white/75">
                  {project.year}
                </p>
              </motion.div>
            )}

            {project.href && (
              <motion.a
                variants={detailVariants}
                transition={{ duration: reducedMotion ? 0.01 : 0.5 }}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-3
                  border-b border-white/40 pb-2
                  text-sm font-medium
                  transition-colors hover:text-white/60
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-white
                "
              >
                Visit project <span>↗</span>
              </motion.a>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function SharedLayoutImageGallery({
  projects = [],
  className = "",
  containerClassName = "",
  cardClassName = "",
  desktopColumns = 3,
  background = "#F0EEE7",
  accentColor = "#B18A5A",
  detailBackground = "#171916",
  showCategory = true,
  showNumber = true,
  imageAspectRatio = "4 / 3",
  imageRadius = 16,
  closeLabel = "Close project",
}) {
  const [selectedProject, setSelectedProject] = useState(null);

  const selectedIdRef = useRef(null);
  const triggerRefs = useRef(new Map());

  const generatedId = useId();
  const groupId = `shared-project-gallery-${generatedId}`;

  const reducedMotion = useReducedMotion();

  const openProject = useCallback((project) => {
    selectedIdRef.current = project.id;
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  // Lock background scrolling while detail overlay is open.
  // Compensate for disappearing scrollbar to avoid layout shifts.
  useEffect(() => {
    if (!selectedProject) return undefined;

    const body = document.body;

    const originalOverflow = body.style.overflow;
    const originalPaddingRight = body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth -
      document.documentElement.clientWidth;

    body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      const currentPadding =
        parseFloat(getComputedStyle(body).paddingRight) || 0;

      body.style.paddingRight =
        `${currentPadding + scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = originalOverflow;
      body.style.paddingRight = originalPaddingRight;
    };
  }, [selectedProject]);

  const gridColumns =
    columnClasses[desktopColumns] || columnClasses[3];

  return (
    <LayoutGroup id={groupId}>
      <section
        className={`min-h-screen ${className}`}
        style={{
          background,
          color: "#24231F",
        }}
      >
        {/* Gallery */}
        <div
          className={`mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-16 ${containerClassName}`}
          aria-hidden={Boolean(selectedProject)}
        >
          <div className="mb-14 max-w-3xl">
            <p
              className="mb-5 text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: accentColor }}
            >
              Selected work / Portfolio
            </p>

            <h2 className="
              text-4xl font-semibold
              leading-[1.02] tracking-[-0.055em]
              sm:text-6xl lg:text-7xl
            ">
              Projects made with intention.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600">
              Explore selected creative experiences,
              frontend experiments and digital products.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 ${gridColumns}`}
          >
            {projects.map((project, index) => {
              const layoutId =
                `project-image-${groupId}-${project.id}`;

              return (
                <motion.button
                  key={project.id}
                  ref={(node) => {
                    if (node) {
                      triggerRefs.current.set(project.id, node);
                    } else {
                      triggerRefs.current.delete(project.id);
                    }
                  }}
                  type="button"
                  layout
                  onClick={() => openProject(project)}
                  aria-label={`Open ${project.title} project details`}
                  className={`
                    group block w-full
                    text-left outline-none
                    ${cardClassName}
                    focus-visible:ring-2
                    focus-visible:ring-offset-4
                  `}
                  style={{
                    focusVisible: undefined,
                  }}
                >
                  {/* Thumbnail shared image */}
                  <div
                    className="relative w-full overflow-hidden bg-neutral-200"
                    style={{
                      aspectRatio: imageAspectRatio,
                      borderRadius: imageRadius,
                    }}
                  >
                    <motion.img
                      layoutId={layoutId}
                      src={project.image}
                      alt={project.alt || project.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="
                        absolute inset-0 block
                        h-full w-full object-cover
                        transition-transform duration-500
                        group-hover:scale-[1.025]
                      "
                      style={{
                        borderRadius: imageRadius,
                      }}
                      transition={{
                        layout: reducedMotion
                          ? { duration: 0.01 }
                          : imageSpring,
                      }}
                    />

                    <div
                      className="
                        pointer-events-none absolute inset-0
                        bg-gradient-to-t
                        from-black/30 via-transparent to-transparent
                        opacity-60 transition-opacity duration-500
                        group-hover:opacity-100
                      "
                    />

                    <span className="
                      absolute bottom-4 right-4
                      text-xs font-medium uppercase
                      tracking-widest text-white
                    ">
                      View project ↗
                    </span>
                  </div>

                  {/* Thumbnail information */}
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      {showCategory && project.category && (
                        <p
                          className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em]"
                          style={{ color: accentColor }}
                        >
                          {project.category}
                        </p>
                      )}

                      <h3 className="
                        text-xl font-semibold tracking-tight
                        transition-colors group-hover:text-neutral-500
                        sm:text-2xl
                      ">
                        {project.title}
                      </h3>
                    </div>

                    {showNumber && (
                      <span className="pt-1 text-xs text-neutral-500">
                        /{project.number || String(index + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {!projects.length && (
            <p className="py-20 text-center text-neutral-500">
              No projects available.
            </p>
          )}
        </div>

        {/* Shared detail overlay */}
        <AnimatePresence
          initial={false}
          onExitComplete={() => {
            const source =
              triggerRefs.current.get(selectedIdRef.current);

            source?.focus();
          }}
        >
          {selectedProject && (
            <ProjectDetail
              key={selectedProject.id}
              project={selectedProject}
              layoutId={`project-image-${groupId}-${selectedProject.id}`}
              onClose={closeProject}
              reducedMotion={Boolean(reducedMotion)}
              background={detailBackground}
              accentColor={accentColor}
              closeLabel={closeLabel}
            />
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
}
