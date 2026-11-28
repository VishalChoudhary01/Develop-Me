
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

export default function MorphingNavigation({
  items = [],

  // Brand
  brand = "MONO",
  brandMark = "M",
  brandHref = "#home",

  // Active item
  activeId,
  defaultActiveId,

  // Callbacks
  onActiveChange,
  onNavigate,

  // CTA
  cta = {
    label: "Let's talk",
    href: "#contact",
  },

  // Routing
  LinkComponent = "a",

  // Layout
  sticky = true,
  className = "",
  containerClassName = "",

  // Appearance
  showDescriptions = true,
  showMobileBrand = true,
}) {
  const generatedId = useId().replace(/:/g, "");

  const mobileMenuId = `${generatedId}-mobile-navigation`;
  const mobileTitleId = `${generatedId}-mobile-title`;

  const mobileToggleRef = useRef(null);
  const mobilePanelRef = useRef(null);
  const mobileLinkRefs = useRef([]);

  const prefersReducedMotion = useReducedMotion();

  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);

  const isControlled = activeId !== undefined;

  const [internalActiveId, setInternalActiveId] = useState(
    defaultActiveId ?? items[0]?.id ?? null
  );

  const currentActiveId = isControlled
    ? activeId
    : internalActiveId;

  const NavigationLink = LinkComponent;

  // ------------------------------------------
  // Motion configuration
  // ------------------------------------------

  const springTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : {
        type: "spring",
        stiffness: 320,
        damping: 28,
        mass: 0.7,
      };

  // ------------------------------------------
  // Navigation selection
  // ------------------------------------------

  const handleSelect = useCallback(
    (item) => {
      if (!isControlled) {
        setInternalActiveId(item.id);
      }

      onActiveChange?.(item.id);
      onNavigate?.(item);

      setIsMobileMenuOpen(false);
    },
    [
      isControlled,
      onActiveChange,
      onNavigate,
    ]
  );

  // ------------------------------------------
  // Mobile menu actions
  // ------------------------------------------

  const openMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((previous) => !previous);
  }, []);

  // ------------------------------------------
  // Keyboard and focus management
  // ------------------------------------------

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    // Prevent background scrolling while the menu is open.
    document.body.style.overflow = "hidden";

    // Move focus into the mobile navigation.
    const firstFocusable =
      mobilePanelRef.current?.querySelector(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );

    firstFocusable?.focus();

    const handleDocumentKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = mobilePanelRef.current;

      if (!panel) return;

      const focusableElements = Array.from(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => {
        return !element.hasAttribute("aria-hidden");
      });

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[
        focusableElements.length - 1
      ];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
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

    document.addEventListener(
      "keydown",
      handleDocumentKeyDown
    );

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        "keydown",
        handleDocumentKeyDown
      );

      // Restore focus to the menu trigger on mobile.
      if (window.innerWidth < 768) {
        mobileToggleRef.current?.focus();
      }
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  // Close the mobile panel if the viewport becomes desktop-sized.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // ------------------------------------------
  // CTA
  // ------------------------------------------

  const renderCTA = (mobile = false) => {
    if (!cta?.href || !cta?.label) return null;

    return (
      <NavigationLink
        href={cta.href}
        target={cta.external ? "_blank" : undefined}
        rel={cta.external ? "noreferrer" : undefined}
        onClick={() => {
          if (mobile) {
            setIsMobileMenuOpen(false);
          }
        }}
        className={`
          group inline-flex items-center justify-center
          gap-3 rounded-full
          bg-white px-5 py-3
          text-xs font-semibold text-black
          transition-colors duration-300
          hover:bg-white/80
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-white
          ${mobile ? "w-full py-4 text-sm" : ""}
        `}
      >
        <span>{cta.label}</span>

        <span
          aria-hidden="true"
          className="
            transition-transform duration-300
            group-hover:translate-x-1
          "
        >
          ↗
        </span>
      </NavigationLink>
    );
  };

  // ------------------------------------------
  // Render
  // ------------------------------------------

  return (
    <LayoutGroup id={`${generatedId}-morphing-navigation`}>
      <>
        {/* ===================================
            NAVIGATION HEADER
        =================================== */}

        <header
          className={`
            ${sticky ? "sticky top-0" : "relative"}
            z-50 w-full
            border-b border-white/[0.08]
            bg-[#090909]/85
            text-white
            backdrop-blur-2xl
            ${className}
          `}
        >
          <div
            className={`
              mx-auto flex h-[76px]
              max-w-[1500px]
              items-center justify-between
              gap-5 px-5 sm:px-8 lg:px-12
              ${containerClassName}
            `}
          >
            {/* BRAND */}

            <NavigationLink
              href={brandHref}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label={`${brand} home`}
              className="
                group flex shrink-0 items-center gap-3
                rounded-md
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "
            >
              <motion.span
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { rotate: 45 }
                }
                transition={springTransition}
                className="
                  grid size-9 place-items-center
                  rounded-xl
                  bg-white text-black
                  text-sm font-bold
                "
              >
                {brandMark}
              </motion.span>

              {showMobileBrand && (
                <span className="
                  text-sm font-semibold
                  tracking-[0.14em] text-white
                ">
                  {brand}
                </span>
              )}
            </NavigationLink>

            {/* DESKTOP NAVIGATION */}

            <nav
              aria-label="Primary navigation"
              className="
                hidden items-center
                gap-1 rounded-full
                border border-white/10
                bg-white/[0.035]
                p-1 md:flex
              "
            >
              {items.map((item) => {
                const isActive =
                  currentActiveId === item.id;

                return (
                  <NavigationLink
                    key={item.id}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    aria-current={
                      isActive ? "page" : undefined
                    }
                    onClick={() => handleSelect(item)}
                    className={`
                      relative isolate
                      rounded-full
                      px-4 py-2.5
                      text-xs font-medium
                      outline-none
                      transition-colors duration-300
                      focus-visible:ring-2
                      focus-visible:ring-white/70
                      ${
                        isActive
                          ? "text-black"
                          : "text-white/55 hover:text-white"
                      }
                    `}
                  >
                    {/* Shared active background */}

                    {isActive && (
                      <motion.span
                        layoutId={`${generatedId}-desktop-active`}
                        className="
                          absolute inset-0 -z-10
                          rounded-full bg-white
                        "
                        transition={springTransition}
                      />
                    )}

                    <span className="relative z-10">
                      {item.label}
                    </span>
                  </NavigationLink>
                );
              })}
            </nav>

            {/* RIGHT ACTIONS */}

            <div className="hidden shrink-0 md:block">
              {renderCTA()}
            </div>

            {/* MOBILE MENU BUTTON */}

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={toggleMobileMenu}
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls={mobileMenuId}
              className="
                relative grid size-11 shrink-0
                place-items-center rounded-full
                border border-white/15
                bg-white/[0.04]
                text-white
                transition-colors
                hover:bg-white/[0.1]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
                md:hidden
              "
            >
              <span className="relative flex h-4 w-5 flex-col justify-between">
                {/* Top line */}

                <motion.span
                  animate={{
                    y: isMobileMenuOpen ? 7 : 0,
                    rotate: isMobileMenuOpen ? 45 : 0,
                  }}
                  transition={springTransition}
                  className="
                    block h-[1.5px] w-full
                    origin-center rounded-full bg-white
                  "
                />

                {/* Middle line */}

                <motion.span
                  animate={{
                    opacity: isMobileMenuOpen ? 0 : 1,
                    x: isMobileMenuOpen ? 8 : 0,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.01 : 0.16,
                  }}
                  className="
                    block h-[1.5px] w-full
                    rounded-full bg-white
                  "
                />

                {/* Bottom line */}

                <motion.span
                  animate={{
                    y: isMobileMenuOpen ? -7 : 0,
                    rotate: isMobileMenuOpen ? -45 : 0,
                  }}
                  transition={springTransition}
                  className="
                    block h-[1.5px] w-full
                    origin-center rounded-full bg-white
                  "
                />
              </span>
            </button>
          </div>
        </header>

        {/* ===================================
            MOBILE NAVIGATION OVERLAY
        =================================== */}

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              key="mobile-navigation-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.22,
              }}
              className="
                fixed inset-0 z-40
                md:hidden
              "
            >
              {/* Backdrop */}

              <motion.button
                type="button"
                aria-label="Close navigation backdrop"
                onClick={closeMobileMenu}
                className="
                  absolute inset-0
                  bg-black/70
                  backdrop-blur-sm
                "
              />

              {/* Navigation panel */}

              <motion.div
                ref={mobilePanelRef}
                id={mobileMenuId}
                role="dialog"
                aria-modal="true"
                aria-labelledby={mobileTitleId}
                initial={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : -16,
                  scale: prefersReducedMotion ? 1 : 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : -10,
                  scale: prefersReducedMotion ? 1 : 0.98,
                }}
                transition={springTransition}
                className="
                  absolute inset-x-3 top-[88px] bottom-3
                  flex flex-col
                  overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-[#101010]
                  p-5
                  shadow-[0_25px_100px_rgba(0,0,0,0.6)]
                  sm:inset-x-6 sm:p-7
                "
              >
                {/* Panel heading */}

                <div className="
                  flex items-center justify-between
                  border-b border-white/10 pb-5
                ">
                  <div>
                    <p
                      id={mobileTitleId}
                      className="
                        text-xs font-medium uppercase
                        tracking-[0.25em] text-white
                      "
                    >
                      Navigation
                    </p>

                    <p className="
                      mt-1 text-[11px] text-white/35
                    ">
                      Explore the experience
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Close navigation"
                    className="
                      grid size-10 place-items-center
                      rounded-full border border-white/15
                      text-lg text-white/70
                      transition-colors hover:bg-white/10
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-white
                    "
                  >
                    ×
                  </button>
                </div>

                {/* Mobile links */}

                <nav
                  aria-label="Mobile navigation"
                  className="flex-1 overflow-y-auto py-5"
                >
                  <div className="space-y-2">
                    {items.map((item, index) => {
                      const isActive =
                        currentActiveId === item.id;

                      return (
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
                            y: 5,
                          }}
                          transition={{
                            duration: prefersReducedMotion ? 0.01 : 0.24,
                            delay: prefersReducedMotion
                              ? 0
                              : index * 0.045,
                          }}
                        >
                          <NavigationLink
                            ref={(node) => {
                              mobileLinkRefs.current[index] = node;
                            }}
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noreferrer" : undefined}
                            aria-current={
                              isActive ? "page" : undefined
                            }
                            onClick={() => handleSelect(item)}
                            className={`
                              group relative isolate
                              flex w-full items-center
                              gap-4 rounded-2xl
                              px-4 py-5
                              outline-none
                              transition-colors
                              focus-visible:ring-2
                              focus-visible:ring-white/60
                              ${
                                isActive
                                  ? "text-white"
                                  : "text-white/55 hover:text-white"
                              }
                            `}
                          >
                            {/* Mobile active background */}

                            {isActive && (
                              <motion.span
                                layoutId={`${generatedId}-mobile-active`}
                                className="
                                  absolute inset-0 -z-10
                                  rounded-2xl
                                  bg-white/[0.08]
                                "
                                transition={springTransition}
                              />
                            )}

                            {/* Number */}

                            <span className="
                              shrink-0 font-mono
                              text-[10px] text-white/30
                            ">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            {/* Label and description */}

                            <span className="min-w-0 flex-1">
                              <span className="
                                block text-xl font-medium
                                tracking-tight sm:text-2xl
                              ">
                                {item.label}
                              </span>

                              {showDescriptions && item.description && (
                                <span className="
                                  mt-1 block text-xs
                                  leading-5 text-white/35
                                ">
                                  {item.description}
                                </span>
                              )}
                            </span>

                            <span
                              aria-hidden="true"
                              className="
                                shrink-0 text-lg text-white/35
                                transition-transform duration-300
                                group-hover:translate-x-1
                              "
                            >
                              ↗
                            </span>
                          </NavigationLink>
                        </motion.div>
                      );
                    })}
                  </div>
                </nav>

                {/* Mobile CTA */}

                {cta && (
                  <div className="
                    border-t border-white/10 pt-5
                  ">
                    {renderCTA(true)}
                  </div>
                )}

                {/* Footer */}

                <div className="
                  pt-4 text-center
                  text-[9px] uppercase
                  tracking-[0.2em] text-white/25
                ">
                  {brand} / Navigation
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    </LayoutGroup>
  );
}
