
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

  activeId,
  defaultActiveId,
  allowCollapse = true,
  onActiveChange,

  eyebrow = "Explore / 01—04",
  title = "Ideas that take shape.",
  description = "Explore the thinking behind every experience.",

  className = "",
  navigationClassName = "",
  panelClassName = "",

  renderContent,

  showHeader = true,
  showNumbers = true,
}) {
  const generatedId = useId().replace(/:/g, "");
  const headerRefs = useRef([]);

  const prefersReducedMotion = useReducedMotion();

  const isControlled = activeId !== undefined;

  const [internalActiveId, setInternalActiveId] = useState(
    defaultActiveId ?? items[0]?.id ?? null
  );

  const currentActiveId = isControlled
    ? activeId
    : internalActiveId;

  const activeIndex = items.findIndex(
    (item) => item.id === currentActiveId
  );

  const activeItem = activeIndex >= 0
    ? items[activeIndex]
    : null;

  // ------------------------------------------
  // Animation settings
  // ------------------------------------------

  const springTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : {
        type: "spring",
        stiffness: 260,
        damping: 28,
        mass: 0.8,
      };

  // ------------------------------------------
  // Active item state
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
      if (currentActiveId === itemId) {
        if (allowCollapse) {
          updateActiveItem(null);
        }

        return;
      }

      updateActiveItem(itemId);
    },
    [currentActiveId, allowCollapse, updateActiveItem]
  );

  // ------------------------------------------
  // Keyboard navigation
  // ------------------------------------------

  const handleKeyDown = useCallback(
    (event, index) => {
      let nextIndex = index;

      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
          nextIndex = (index + 1) % items.length;
          break;

        case "ArrowUp":
        case "ArrowLeft":
          nextIndex = (index - 1 + items.length) % items.length;
          break;

        case "Home":
          nextIndex = 0;
          break;

        case "End":
          nextIndex = items.length - 1;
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
  // Empty state
  // ------------------------------------------

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  const panelId = `${generatedId}-visual-panel`;

  // ------------------------------------------
  // Main layout
  // ------------------------------------------

  return (
    <section className={`w-full ${className}`}>
      <LayoutGroup id={`${generatedId}-landscape-accordion`}>
        <div className="
          grid grid-cols-1
          items-start
          gap-10
          lg:grid-cols-[0.78fr_1.22fr]
          lg:gap-14
          xl:gap-20
        ">

          {/* LEFT: ACCORDION NAVIGATION */}

          <div className={`min-w-0 ${navigationClassName}`}>

            {showHeader && (
              <div className="mb-9">
                {eyebrow && (
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-white/35" />

                    <span className="
                      text-[10px] font-medium uppercase
                      tracking-[0.28em] text-white/40
                    ">
                      {eyebrow}
                    </span>
                  </div>
                )}

                <h2 className="
                  max-w-lg text-4xl font-semibold
                  leading-[1.05] tracking-tight
                  sm:text-5xl
                ">
                  {title}
                </h2>

                {description && (
                  <p className="
                    mt-5 max-w-md
                    text-sm leading-7 text-white/45
                  ">
                    {description}
                  </p>
                )}
              </div>
            )}

            {/* Accordion list */}

            <div className="space-y-2">
              {items.map((item, index) => {
                const isOpen = currentActiveId === item.id;

                const headerId =
                  `${generatedId}-header-${index}`;

                return (
                  <motion.article
                    key={item.id}
                    layout
                    transition={{
                      layout: springTransition,
                    }}
                    className="relative"
                  >
                    <div className="
                      relative isolate overflow-hidden
                      rounded-xl border border-white/10
                    ">

                      {/* Morphing active background */}

                      {isOpen && (
                        <motion.div
                          layoutId={`${generatedId}-active-nav`}
                          className="
                            absolute inset-0 z-0
                            rounded-xl
                            bg-white/[0.075]
                          "
                          transition={springTransition}
                        />
                      )}

                      {/* Navigation button */}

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
                          handleKeyDown(event, index)
                        }
                        className="
                          group relative z-10
                          flex w-full items-center gap-4
                          px-4 py-5 text-left
                          outline-none sm:px-6 sm:py-6
                          focus-visible:ring-2
                          focus-visible:ring-inset
                          focus-visible:ring-white/60
                        "
                      >
                        {/* Number */}

                        {showNumbers && (
                          <span className={`
                            shrink-0 font-mono text-xs
                            transition-colors duration-300
                            ${isOpen
                              ? "text-white"
                              : "text-white/30"
                            }
                          `}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        )}

                        {/* Title and subtitle */}

                        <span className="min-w-0 flex-1">
                          <span className={`
                            block text-base font-medium
                            tracking-tight sm:text-lg
                            transition-colors duration-300
                            ${isOpen
                              ? "text-white"
                              : "text-white/55 group-hover:text-white"
                            }
                          `}>
                            {item.title}
                          </span>

                          {item.subtitle && (
                            <span className="
                              mt-1 block text-xs
                              leading-5 text-white/35
                            ">
                              {item.subtitle}
                            </span>
                          )}
                        </span>

                        {/* Category */}

                        {item.category && (
                          <span className="
                            hidden shrink-0
                            text-[9px] uppercase tracking-[0.15em]
                            text-white/35 xl:block
                          ">
                            {item.category}
                          </span>
                        )}

                        {/* Plus icon */}

                        <span className="
                          grid size-9 shrink-0 place-items-center
                          rounded-full border border-white/15
                          bg-white/[0.03]
                        ">
                          <motion.span
                            aria-hidden="true"
                            animate={{
                              rotate: isOpen ? 45 : 0,
                              color: isOpen ? "#ffffff" : "#888888",
                            }}
                            transition={springTransition}
                            className="
                              block text-2xl font-light
                              leading-none
                            "
                          >
                            +
                          </motion.span>
                        </span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Navigation footer */}

            <div className="
              mt-7 flex items-center justify-between
              border-t border-white/10 pt-5
            ">
              <span className="
                text-[10px] uppercase tracking-[0.2em]
                text-white/30
              ">
                Select a category
              </span>

              <span className="font-mono text-xs text-white/45">
                {String(Math.max(activeIndex + 1, 0)).padStart(2, "0")}
                <span className="mx-2 text-white/20">/</span>
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* RIGHT: LANDSCAPE VISUAL PANEL */}

          <div className={`min-w-0 ${panelClassName}`}>
            <div className="
              relative overflow-hidden
              rounded-2xl border border-white/10
              bg-[#111111]
            ">

              <AnimatePresence mode="wait" initial={false}>
                {activeItem ? (
                  <motion.div
                    key={activeItem.id}
                    id={panelId}
                    role="region"
                    aria-labelledby={`${generatedId}-header-${activeIndex}`}
                    aria-live="polite"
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
                    transition={{
                      duration: prefersReducedMotion ? 0.01 : 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {/* Landscape image */}

                    <div className="
                      group relative aspect-[16/9]
                      w-full overflow-hidden bg-neutral-900
                    ">
                      {activeItem.image ? (
                        <motion.img
                          src={activeItem.image}
                          alt={activeItem.imageAlt || activeItem.title}
                          loading="eager"
                          decoding="async"
                          draggable="false"
                          initial={{
                            scale: prefersReducedMotion ? 1 : 1.045,
                          }}
                          animate={{ scale: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.65,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="
                            absolute inset-0
                            h-full w-full object-cover
                          "
                        />
                      ) : (
                        <div className="
                          absolute inset-0
                          grid place-items-center
                          bg-gradient-to-br from-neutral-800 to-neutral-950
                        ">
                          <span className="
                            text-6xl font-semibold
                            text-white/10
                          ">
                            {String(activeIndex + 1).padStart(2, "0")}
                          </span>
                        </div>
                      )}

                      {/* Image gradient */}

                      <div className="
                        pointer-events-none absolute inset-0
                        bg-gradient-to-t
                        from-black/80 via-black/10 to-black/20
                      " />

                      {/* Top image metadata */}

                      <div className="
                        absolute inset-x-0 top-0
                        flex items-center justify-between
                        p-5 sm:p-7
                      ">
                        <span className="
                          rounded-full border border-white/20
                          bg-black/25 px-3 py-2
                          text-[9px] uppercase tracking-[0.2em]
                          text-white/85 backdrop-blur-md
                        ">
                          {activeItem.category || "Featured"}
                        </span>

                        {activeItem.year && (
                          <span className="
                            text-xs text-white/80
                          ">
                            {activeItem.year}
                          </span>
                        )}
                      </div>

                      {/* Image title */}

                      <div className="
                        absolute inset-x-0 bottom-0
                        p-5 sm:p-7 lg:p-9
                      ">
                        <span className="
                          mb-3 block text-[10px]
                          uppercase tracking-[0.25em]
                          text-white/55
                        ">
                          Selected experience / {String(activeIndex + 1).padStart(2, "0")}
                        </span>

                        <h3 className="
                          max-w-2xl text-3xl font-semibold
                          leading-[1.05] tracking-tight
                          text-white sm:text-4xl lg:text-5xl
                        ">
                          {activeItem.title}
                        </h3>
                      </div>
                    </div>

                    {/* Project details */}

                    <div className="p-5 sm:p-7">
                      <div className="
                        grid grid-cols-1 gap-7
                        sm:grid-cols-[1fr_auto]
                        sm:items-start
                      ">
                        {/* Description */}

                        <div className="max-w-xl">
                          <p className="
                            text-sm leading-7 text-white/55
                          ">
                            {activeItem.description}
                          </p>

                          {/* Link */}

                          {activeItem.href && (
                            <a
                              href={activeItem.href}
                              target={
                                activeItem.external
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                activeItem.external
                                  ? "noreferrer"
                                  : undefined
                              }
                              className="
                                group mt-6 inline-flex
                                items-center gap-3
                                text-xs font-medium text-white
                                transition-colors
                                hover:text-white/55
                                focus-visible:outline
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-white
                              "
                            >
                              {activeItem.linkLabel || "Explore details"}

                              <span className="
                                transition-transform duration-300
                                group-hover:translate-x-1
                              ">
                                →
                              </span>
                            </a>
                          )}
                        </div>

                        {/* Features */}

                        {activeItem.features?.length > 0 && (
                          <ul className="
                            min-w-0 space-y-3
                            sm:min-w-[170px]
                          ">
                            {activeItem.features.map((feature, index) => (
                              <li
                                key={`${activeItem.id}-${index}`}
                                className="
                                  flex items-start gap-2
                                  text-xs leading-5 text-white/55
                                "
                              >
                                <span className="text-white/30">
                                  ↗
                                </span>

                                {feature}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Tags */}

                      {activeItem.tags?.length > 0 && (
                        <div className="
                          mt-7 flex flex-wrap gap-2
                          border-t border-white/10 pt-5
                        ">
                          {activeItem.tags.map((tag) => (
                            <span
                              key={tag}
                              className="
                                rounded-full
                                border border-white/10
                                px-3 py-1.5
                                text-[10px] text-white/45
                              "
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Custom content */}

                      {renderContent && (
                        <div className="mt-6 border-t border-white/10 pt-5">
                          {renderContent(activeItem, {
                            index: activeIndex,
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    id={panelId}
                    role="region"
                    aria-label="No accordion item selected"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="
                      flex aspect-[16/9] items-center
                      justify-center p-8
                    "
                  >
                    <p className="text-sm text-white/35">
                      Select an item to explore its details.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Visual panel footer */}

            <div className="
              mt-4 flex items-center
              justify-between gap-4
            ">
              <span className="
                text-[9px] uppercase tracking-[0.22em]
                text-white/30
              ">
                Interactive information panel
              </span>

              <span className="
                text-[9px] uppercase tracking-[0.22em]
                text-white/30
              ">
                16:9 Visual
              </span>
            </div>
          </div>
        </div>
      </LayoutGroup>
    </section>
  );
}
