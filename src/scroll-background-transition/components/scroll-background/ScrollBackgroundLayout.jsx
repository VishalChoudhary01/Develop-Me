"use client";

import {
  useLayoutEffect,
  useRef,
} from "react";

import {
  motion,
  useMotionValue,
} from "motion/react";

import { getBackgroundAtScroll } from "./scroll-algorithm.js";

const SECTION_SELECTOR = "[data-scroll-background-section]";

export default function ScrollBackgroundLayout({
  children,
  initialBackground = "#ffffff",
  transitionStart = 0.95,
  transitionEnd = 0.5,
  className = "",
  contentClassName = "",
  backgroundClassName = "",
}) {
  const rootRef = useRef(null);

  // The only animated background value.
  const backgroundColor = useMotionValue(initialBackground);

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    let disposed = false;

    let scrollFrame = 0;
    let measureFrame = 0;

    let sections = [];

    let resizeObserver = null;
    let mutationObserver = null;

    let observedNodes = new Set();

    const getScrollY = () =>
      window.scrollY ??
      window.pageYOffset ??
      document.documentElement.scrollTop ??
      0;

    /**
     * Calculate and update background.
     * No React state updates occur during scrolling.
     */
    const updateBackground = () => {
      if (disposed) return;

      const nextColor = getBackgroundAtScroll({
        sections,
        scrollY: getScrollY(),
        viewportHeight: window.innerHeight,
        initialBackground,
        transitionStart,
        transitionEnd,
      });

      backgroundColor.set(nextColor);

      // Useful for debugging in browser DevTools.
      if (import.meta.env?.DEV) {
        const canvas = root.querySelector(
          "[data-scroll-background-canvas]"
        );

        if (canvas) {
          canvas.dataset.currentBackground = nextColor;
        }
      }
    };

    /**
     * Measure section positions only when layout changes.
     */
    const measureSections = () => {
      measureFrame = 0;

      if (disposed) return;

      const nodes = Array.from(
        root.querySelectorAll(SECTION_SELECTOR)
      );

      const currentScrollY = getScrollY();

      sections = nodes
        .map((element, index) => {
          const rect = element.getBoundingClientRect();

          return {
            id: element.id || `section-${index}`,
            top: rect.top + currentScrollY,
            height: rect.height,
            bottom: rect.bottom + currentScrollY,
            background:
              element.getAttribute("data-background") ||
              (index === 0 ? initialBackground : null),
          };
        })
        .filter((section) => section.background)
        .sort((a, b) => a.top - b.top);

      // Observe newly added sections and remove old ones.
      if (resizeObserver) {
        const nextObservedNodes = new Set([
          root,
          ...nodes,
        ]);

        observedNodes.forEach((element) => {
          if (!nextObservedNodes.has(element)) {
            resizeObserver.unobserve(element);
          }
        });

        nextObservedNodes.forEach((element) => {
          if (!observedNodes.has(element)) {
            resizeObserver.observe(element);
          }
        });

        observedNodes = nextObservedNodes;
      }

      // Important: immediately calculate the color
      // after measuring, including on direct page refresh.
      updateBackground();
    };

    /**
     * Schedule measurement using requestAnimationFrame.
     */
    const scheduleMeasure = () => {
      if (disposed || measureFrame) return;

      measureFrame = window.requestAnimationFrame(
        measureSections
      );
    };

    /**
     * Handle continuous window scrolling.
     */
    const handleScroll = () => {
      if (disposed || scrollFrame) return;

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        updateBackground();
      });
    };

    // Observe dynamic section dimensions.
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleMeasure);
    }

    // Detect new sections and changed background metadata.
    if (typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(scheduleMeasure);

      mutationObserver.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: [
          "data-background",
          "class",
          "style",
        ],
      });
    }

    // Normal document/window scrolling.
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", scheduleMeasure, {
      passive: true,
    });

    window.addEventListener(
      "orientationchange",
      scheduleMeasure
    );

    window.addEventListener("load", scheduleMeasure);

    window.addEventListener("pageshow", scheduleMeasure);

    // Recalculate after web fonts finish loading.
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (!disposed) scheduleMeasure();
        })
        .catch(() => {});
    }

    // Initial measurement happens before paint.
    measureSections();

    return () => {
      disposed = true;

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener(
        "orientationchange",
        scheduleMeasure
      );
      window.removeEventListener("load", scheduleMeasure);
      window.removeEventListener("pageshow", scheduleMeasure);

      resizeObserver?.disconnect();
      mutationObserver?.disconnect();

      if (scrollFrame) {
        window.cancelAnimationFrame(scrollFrame);
      }

      if (measureFrame) {
        window.cancelAnimationFrame(measureFrame);
      }

      observedNodes.clear();
      sections = [];
    };
  }, [
    initialBackground,
    transitionStart,
    transitionEnd,
    backgroundColor,
  ]);

  return (
    <div
      ref={rootRef}
      className={`relative isolate min-h-screen w-full ${className}`}
    >
      {/* One persistent background canvas */}
      <motion.div
        aria-hidden="true"
        data-scroll-background-canvas=""
        className={`
          pointer-events-none
          fixed inset-0 z-0
          ${backgroundClassName}
        `}
        style={{
          backgroundColor,
        }}
      />

      {/* All content scrolls naturally */}
      <div className={`relative z-10 ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * Normal-flow section.
 * The background prop is metadata, not an actual CSS background.
 */
export function ScrollBackgroundSection({
  id,
  background,
  className = "",
  contentClassName = "",
  children,
  ...props
}) {
  return (
    <section
      {...props}
      id={id}
      data-scroll-background-section=""
      data-background={background}
      className={`relative w-full ${className}`}
    >
      <div className={contentClassName}>
        {children}
      </div>
    </section>
  );
}