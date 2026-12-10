import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { NAV_LINKS } from "../../constants/navMenu";

// Liquid navigation indicator dimensions
const INDICATOR_HEIGHT = 42;
const INDICATOR_PADDING_X = 12;

const HEADER_MAX_WIDTH = 1340;
const HEADER_MAX_WIDTH_COMPACT = 1120;

// Responsive expanded header dimensions
const getHeaderMetrics = () => {
  if (typeof window === "undefined") {
    return {
      width: "calc(100% - 100px)",
      height: 58,
      top: 28,
    };
  }

  if (window.innerWidth >= 1280) {
    return {
      width: "calc(100% - 100px)",
      height: 58,
      top: 28,
    };
  }

  if (window.innerWidth >= 768) {
    return {
      width: "calc(100% - 64px)",
      height: 76,
      top: 20,
    };
  }

  return {
    width: "calc(100% - 32px)",
    height: 68,
    top: 12,
  };
};

// Start Project Button
const StartProjectButton = ({ className = "", compact = false }) => (
  <a
    href="#contact"
    className={`group font-brand border-ink text-ink relative isolate inline-flex shrink-0 items-center gap-[10px] overflow-hidden rounded-full border pr-[14px] pl-px ${
      compact ? "h-[40px]" : "h-[44px] xl:h-[58px] md:w-[182px]"
    } ${className}`}
  >
    {/* Fluid background fill */}
    <span
      aria-hidden="true"
      className="bg-ink absolute inset-0 z-0 origin-bottom scale-y-0 transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
    />

    {/* Arrow circle */}
    <span className="border-ink bg-paper relative z-10 flex size-[40px] shrink-0 items-center justify-center rounded-full border transition-transform duration-500 ease-out group-hover:scale-[0.96]">
      <img src="/icons/ctarightarrow.svg" alt="" className="w-[20px]" />
    </span>

    {/* Button label */}
    <span className="group-hover:text-paper relative z-10 text-[16px] whitespace-nowrap transition-colors duration-500 ease-out">
      Start Project
    </span>
  </a>
);

// Desktop Navigation with Liquid Jelly Indicator
const DesktopNavigation = ({ isScrolled }) => {
  const navRef = useRef(null);
  const navListRef = useRef(null);
  const hasActivatedRef = useRef(false);

  const [activeItem, setActiveItem] = useState(null);

  const reduceMotion = useReducedMotion();

  // Target positions
  const indicatorX = useMotionValue(0);
  const indicatorWidth = useMotionValue(0);

  // Spring physics
  const springConfig = reduceMotion
    ? {
        stiffness: 1000,
        damping: 100,
        mass: 0.1,
      }
    : {
        stiffness: 520,
        damping: 34,
        mass: 0.65,
      };

  const x = useSpring(indicatorX, springConfig);

  const width = useSpring(indicatorWidth, {
    stiffness: reduceMotion ? 1000 : 520,
    damping: reduceMotion ? 100 : 36,
    mass: 0.65,
  });

  // Track horizontal velocity
  const velocity = useVelocity(x);

  // Velocity-driven jelly deformation
  const stretch = useTransform(velocity, (latest) => {
    if (reduceMotion) return 0;

    return Math.min(Math.abs(latest) / 1000, 1);
  });

  // Horizontal elastic stretch
  const scaleX = useTransform(stretch, (latest) => 1 + latest * 0.2);

  // Vertical compression
  const scaleY = useTransform(stretch, (latest) => 1 - latest * 0.12);

  // Keep the trailing edge elastic
  const transformOrigin = useTransform(velocity, (latest) =>
    latest >= 0 ? "right center" : "left center",
  );

  // Update indicator position and width
  const activateIndicator = (event, label) => {
    const container = navListRef.current;
    const target = event.currentTarget;

    if (!container || !target) return;

    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    const targetX = targetRect.left - containerRect.left - INDICATOR_PADDING_X;

    const targetWidth = targetRect.width + INDICATOR_PADDING_X * 2;

    // First activation appears under the selected item.
    // Subsequent movements follow spring physics.
    if (!hasActivatedRef.current) {
      indicatorX.jump(targetX);
      indicatorWidth.jump(targetWidth);

      x.jump(targetX);
      width.jump(targetWidth);

      hasActivatedRef.current = true;
    } else {
      indicatorX.set(targetX);
      indicatorWidth.set(targetWidth);
    }

    setActiveItem(label);
  };

  // Hide indicator when pointer leaves navigation
  const handlePointerLeave = () => {
    if (!navRef.current?.contains(document.activeElement)) {
      setActiveItem(null);
    }
  };

  // Keyboard focus exit
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setActiveItem(null);
    }
  };

  return (
    <div
      className={`hidden min-w-0 flex-1 items-center justify-end lg:flex ${
        isScrolled ? "mr-5 gap-6 sm:mr-7 xl:mr-8 lg:gap-[67px]" : "mr-0 gap-6 lg:gap-[67px]"
      }`}
    >
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        onPointerLeave={handlePointerLeave}
        onBlur={handleBlur}
      >
        <ul
          ref={navListRef}
          className={`relative isolate flex items-center text-[16px] ${
            isScrolled ? "gap-6 xl:gap-8" : "gap-6 xl:gap-[37px]"
          }`}
          style={{
            height: `${INDICATOR_HEIGHT}px`,
          }}
        >
          {/* Shared liquid indicator */}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: activeItem ? 1 : 0,
            }}
            transition={{
              opacity: {
                duration: reduceMotion ? 0.08 : 0.22,
                ease: "easeOut",
              },
            }}
            style={{
              x,
              y: "-50%",
              width,
              height: INDICATOR_HEIGHT,
              scaleX,
              scaleY,
              transformOrigin,
            }}
            className="bg-ink pointer-events-none absolute top-1/2 left-0 z-0 rounded-[14px] will-change-transform"
          />

          {NAV_LINKS.map((link) => {
            const isActive = activeItem === link.label;

            return (
              <li key={link.label} className="relative z-10 flex h-full items-center">
                <a
                  href={link.href}
                  onPointerEnter={(event) => activateIndicator(event, link.label)}
                  onFocus={(event) => activateIndicator(event, link.label)}
                  className={`font-bw-gradual focus-visible:outline-ink inline-flex h-full items-center text-[16px] leading-none font-normal whitespace-nowrap transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    isActive ? "text-paper" : "text-ink"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* CTA - 67px from navigation */}
      <StartProjectButton compact={isScrolled} />
    </div>
  );
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [expandedMetrics, setExpandedMetrics] = useState(getHeaderMetrics);

  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const { scrollY } = useScroll();

  // Track scroll position
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  // Update responsive header dimensions — coalesced to one frame per resize burst
  useEffect(() => {
    let frame = 0;

    const updateLayout = () => {
      frame = 0;
      setExpandedMetrics(getHeaderMetrics());
      setIsScrolled(window.scrollY > 24);
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(updateLayout);
    };

    updateLayout();

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  // Close mobile menu when navigating
  const closeMobileMenu = () => {
    setOpen(false);
  };

  // Escape closes the menu and returns focus to its toggle; a press anywhere outside does too
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };

    const handlePointerDown = (event) => {
      if (menuRef.current?.contains(event.target) || toggleRef.current?.contains(event.target)) {
        return;
      }
      setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={false}
        animate={{
          width: isScrolled ? "calc(100% - 32px)" : expandedMetrics.width,

          maxWidth: isScrolled ? HEADER_MAX_WIDTH_COMPACT : HEADER_MAX_WIDTH,

          height: isScrolled ? 60 : expandedMetrics.height,

          marginTop: isScrolled ? 16 : expandedMetrics.top,

          borderRadius: isScrolled ? 999 : 0,

          backgroundColor: isScrolled ? "rgba(255,255,255,0.78)" : "rgba(255,255,255,0)",

          backdropFilter: isScrolled ? "blur(18px) saturate(160%)" : "blur(0px) saturate(100%)",

          borderColor: isScrolled ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0)",

          boxShadow: isScrolled ? "0 8px 30px rgba(0,0,0,0.06)" : "0 0px 0px rgba(0,0,0,0)",
        }}
        transition={{
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`pointer-events-auto relative mx-auto flex items-center justify-between border ${
          isScrolled ? "gap-6 xl:gap-10" : "gap-6 xl:gap-[77px]"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className={`site-wordmark text-ink shrink-0 ${
            isScrolled
              ? "ml-5 sm:ml-7 xl:ml-8 md:text-[22px] text-[15px]"
              : "ml-0 md:text-[34px] text-[15px]"
          }`}
        >
          DEVLOP.ME
        </a>

        {/* Desktop Navigation */}
        <DesktopNavigation isScrolled={isScrolled} />

        {/* Mobile Toggle */}
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="border-ink ml-auto flex size-10 shrink-0 items-center justify-center rounded-full border lg:hidden"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {open && (
            <motion.div
              ref={menuRef}
              id="mobile-navigation"
              initial={{
                opacity: 0,
                y: -8,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -8,
                scale: 0.98,
              }}
              transition={{
                duration: 0.22,
                ease: "easeOut",
              }}
              className="absolute top-[calc(100%+8px)] right-0 left-0 rounded-[20px] border border-black/10 bg-white/95 p-6 shadow-xl backdrop-blur-xl lg:hidden"
            >
              <nav aria-label="Mobile navigation">
                <ul className="flex flex-col gap-5">
                  {NAV_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={closeMobileMenu}
                        className="font-brand text-ink text-[18px] font-normal transition-opacity hover:opacity-50"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <StartProjectButton className="mt-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

export default Header;
