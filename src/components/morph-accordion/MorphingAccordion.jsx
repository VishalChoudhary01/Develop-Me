
"use client";

import {
  useCallback,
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

export default function MorphingAccordion({
  items = [],

  // State
  activeId,
  defaultActiveId = null,
  allowCollapse = true,
  onActiveChange,

  // Section content
  eyebrow = "Explore more",
  title = "Ideas that take shape.",
  description = "Discover the details behind every experience.",

  // Layout
  className = "",
  itemClassName = "",
  contentClassName = "",

  // Custom content
  renderContent,

  // Appearance
  showNumbers = true,
  showHeader = true,
}) {
  const generatedId = useId().replace(/:/g, "");

  const headerRefs = useRef([]);

  const [internalActiveId, setInternalActiveId] =
    useState(defaultActiveId);

  const prefersReducedMotion = useReducedMotion();

  // Controlled and uncontrolled state.
  const isControlled = activeId !== undefined;

  const currentActiveId = isControlled
    ? activeId
    : internalActiveId;

  // ------------------------------------------
  // Animation configuration
  // ------------------------------------------

  const layoutTransition = prefersReducedMotion
    ? {
        layout: { duration: 0.01 },
        duration: 0.01,
      }
    : {
        layout: {
          type: "spring",
          stiffness: 260,
          damping: 30,
          mass: 0.8,
        },
      };

  const contentTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : {
        height: {
          type: "spring",
          stiffness: 260,
          damping: 30,
        },
        opacity: {
          duration: 0.2,
        },
      };

  // ------------------------------------------
  // Open / close item
  // ------------------------------------------

  const updateActiveItem = useCallback(
    (nextId) => {
      if (!isControlled) {
        setInternalActiveId(nextId);
      }

      onActiveChange?.(nextId);
    },
    [isControlled, onActiveChange]
  );

  const handleToggle = useCallback(
    (itemId) => {
      const isAlreadyOpen = currentActiveId === itemId;

      if (isAlreadyOpen && !allowCollapse) {
        return;
      }

      updateActiveItem(
        isAlreadyOpen ? null : itemId
      );
    },
    [
      currentActiveId,
      allowCollapse,
      updateActiveItem,
    ]
  );

  // ------------------------------------------
  // Keyboard navigation between accordion headers
  // ------------------------------------------

  const handleHeaderKeyDown = useCallback(
    (event, index) => {
      const lastIndex = items.length - 1;

      let nextIndex = index;

      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
          nextIndex = index === lastIndex
            ? 0
            : index + 1;
          break;

        case "ArrowUp":
        case "ArrowLeft":
          nextIndex = index === 0
            ? lastIndex
            : index - 1;
          break;

        case "Home":
          nextIndex = 0;
          break;

        case "End":
          nextIndex = lastIndex;
          break;

        default:
          return;
      }

      event.preventDefault();

      headerRefs.current[nextIndex]?.focus();
    },
    [items.length]
  );

  // ------------------------------------------
  // Default accordion panel content
  // ------------------------------------------

  const renderDefaultContent = (item) => (
    <div
      className="
        grid grid-cols-1 gap-8
        py-6 sm:py-8
        md:grid-cols-[minmax(0,1fr)_minmax(220px,0.85fr)]
        md:items-center
      "
    >
      {/* Text content */}

      <div className="min-w-0">
        {item.description && (
          <p className="max-w-xl text-sm leading-7 text-white/55 sm:text-base">
            {item.description}
          </p>
        )}

        {/* Features */}

        {item.features?.length > 0 && (
          <ul className="mt-6 space-y-3">
            {item.features.map((feature, index) => (
              <li
                key={`${item.id}-feature-${index}`}
                className="flex items-start gap-3 text-sm text-white/65"
              >
                <span className="mt-1 text-white/35">
                  ↗
                </span>

                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Optional link */}

        {item.href && (
          <a
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            className="
              group mt-8 inline-flex items-center gap-3
              text-sm font-medium text-white
              transition-colors hover:text-white/55
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-white
            "
          >
            {item.linkLabel || "Explore details"}

            <span
              aria-hidden="true"
              className="
                transition-transform duration-300
                group-hover:translate-x-1
              "
            >
              →
            </span>
          </a>
        )}
      </div>

      {/* Image */}

      {item.image && (
        <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-white/5">
          <img
            src={item.image}
            alt={item.imageAlt || `${item.title} preview`}
            loading="lazy"
            decoding="async"
            draggable="false"
            className="h-full w-full object-cover"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}
    </div>
  );

  // ------------------------------------------
  // Empty state
  // ------------------------------------------

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  // ------------------------------------------
  // Render
  // ------------------------------------------

  return (
    <section
      className={`w-full ${className}`}
      aria-label={title || "Accordion"}
    >
      {/* Section heading */}

      {showHeader && (
        <div className="mb-10 max-w-2xl">
          {eyebrow && (
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-white/40" />

              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/40 sm:text-xs">
                {eyebrow}
              </p>
            </div>
          )}

          {title && (
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {title}
            </h2>
          )}

          {description && (
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/45 sm:text-base">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Accordion items */}

      <LayoutGroup id={`${generatedId}-accordion`}>
        <div className="space-y-3">
          {items.map((item, index) => {
            const isOpen = currentActiveId === item.id;

            const headerId =
              `${generatedId}-header-${index}`;

            const panelId =
              `${generatedId}-panel-${index}`;

            return (
              <motion.article
                key={item.id}
                layout
                transition={layoutTransition}
                className={`
                  relative
                  ${itemClassName}
                `}
              >
                <motion.div
                  layout
                  transition={layoutTransition}
                  className="
                    relative isolate
                    overflow-hidden
                    rounded-2xl
                    border border-white/10
                    bg-[#111111]
                  "
                >
                  {/* Shared morphing background */}

                  {isOpen && (
                    <motion.div
                      layoutId={`${generatedId}-active-surface`}
                      transition={layoutTransition}
                      className="
                        pointer-events-none
                        absolute inset-0 z-0
                        rounded-2xl
                        bg-gradient-to-br
                        from-[#242424]
                        via-[#171717]
                        to-[#111111]
                      "
                    />
                  )}

                  {/* Foreground content */}

                  <div className="relative z-10 px-5 sm:px-7">
                    {/* Accordion heading */}

                    <h3>
                      <button
                        ref={(node) => {
                          headerRefs.current[index] = node;
                        }}
                        id={headerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        onKeyDown={(event) =>
                          handleHeaderKeyDown(event, index)
                        }
                        className="
                          group flex w-full
                          items-center gap-4
                          py-6 text-left
                          outline-none
                          focus-visible:ring-2
                          focus-visible:ring-inset
                          focus-visible:ring-white/60
                          sm:py-7
                        "
                      >
                        {/* Number */}

                        {showNumbers && (
                          <span
                            className={`
                              shrink-0 font-mono
                              text-xs tracking-wider
                              transition-colors duration-300
                              ${
                                isOpen
                                  ? "text-white/80"
                                  : "text-white/30"
                              }
                            `}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        )}

                        {/* Title and subtitle */}

                        <span className="min-w-0 flex-1">
                          <span
                            className={`
                              block text-lg font-medium
                              tracking-tight transition-colors
                              duration-300 sm:text-xl
                              ${
                                isOpen
                                  ? "text-white"
                                  : "text-white/65 group-hover:text-white"
                              }
                            `}
                          >
                            {item.title}
                          </span>

                          {item.subtitle && (
                            <span className="mt-1 block text-xs leading-5 text-white/35 sm:text-sm">
                              {item.subtitle}
                            </span>
                          )}
                        </span>

                        {/* Optional category */}

                        {item.category && (
                          <span className="hidden shrink-0 text-[10px] uppercase tracking-[0.2em] text-white/35 sm:block">
                            {item.category}
                          </span>
                        )}

                        {/* Morphing plus icon */}

                        <span
                          className="
                            grid size-10 shrink-0
                            place-items-center
                            rounded-full
                            border border-white/15
                            bg-white/[0.03]
                          "
                        >
                          <motion.span
                            aria-hidden="true"
                            animate={{
                              rotate: isOpen ? 45 : 0,
                              color: isOpen
                                ? "#ffffff"
                                : "#888888",
                            }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.01 }
                                : {
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 20,
                                  }
                            }
                            className="block text-2xl font-light leading-none"
                          >
                            +
                          </motion.span>
                        </span>
                      </button>
                    </h3>

                    {/* Expandable panel */}

                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={contentTransition}
                      className="overflow-hidden"
                    >
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={item.id}
                            initial={{
                              opacity: 0,
                              y: prefersReducedMotion ? 0 : 12,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              y: prefersReducedMotion ? 0 : -8,
                            }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.01 }
                                : {
                                    duration: 0.25,
                                    ease: [0.22, 1, 0.36, 1],
                                  }
                            }
                            layout
                            className={`
                              border-t border-white/10
                              ${contentClassName}
                            `}
                          >
                            {renderContent
                              ? renderContent(item, {
                                  index,
                                  isOpen,
                                })
                              : renderDefaultContent(item)}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </LayoutGroup>
    </section>
  );
}
