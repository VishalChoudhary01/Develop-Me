
"use client";

import {
  createRef,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import "./vertical-stacking-cards.css";

const clamp = (value, min, max) =>
  Math.min(max, Math.max(min, value));

/**
 * Responsive breakpoint hook.
 */
function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);

    const update = () => setMatches(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/**
 * Default project card.
 */
function DefaultProjectCard({
  item,
  index,
  accentColor,
}) {
  const technologies = Array.isArray(item.stack)
    ? item.stack
    : item.stack
      ? [item.stack]
      : [];

  return (
    <article
      className="
        vertical-stack-panel
        grid h-full min-h-[440px]
        grid-cols-1 overflow-hidden
        rounded-[28px]
        border border-black/5
        bg-[#E9E5DC]
        text-[#26251F]
        md:grid-cols-[1.08fr_0.92fr]
      "
      style={{
        background: item.background || "#E9E5DC",
        color: item.textColor || "#26251F",
      }}
    >
      {/* Project image */}
      <div className="
        relative min-h-[250px]
        overflow-hidden bg-neutral-300
        md:min-h-0
      ">
        {item.image ? (
          <img
            src={item.image}
            alt={item.alt || item.title}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="
              absolute inset-0
              h-full w-full
              object-cover
            "
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#C9BEAA]">
            <span className="text-sm uppercase tracking-widest">
              Project {index + 1}
            </span>
          </div>
        )}

        {/* Image gradient */}
        <div className="
          pointer-events-none absolute inset-0
          bg-gradient-to-t
          from-black/30 to-transparent
          md:bg-gradient-to-r
        " />

        <span className="
          absolute left-6 top-6
          rounded-full bg-black/30
          px-4 py-2 text-xs
          text-white backdrop-blur-md
        ">
          {item.category || "Featured project"}
        </span>
      </div>

      {/* Project information */}
      <div className="
        flex flex-col justify-between
        p-7 sm:p-10 lg:p-12
      ">
        <div>
          <div
            className="
              mb-10 text-xs font-semibold
              uppercase tracking-[0.2em]
            "
            style={{ color: accentColor }}
          >
            Project / {item.number || String(index + 1).padStart(2, "0")}
          </div>

          <h3 className="
            text-3xl font-semibold
            leading-[1.04] tracking-[-0.05em]
            sm:text-4xl lg:text-5xl
          ">
            {item.title}
          </h3>

          <p className="
            mt-6 max-w-xl
            text-sm leading-relaxed
            opacity-70 sm:text-base
          ">
            {item.description}
          </p>
        </div>

        <div className="
          mt-10 border-t border-current/15
          pt-6
        ">
          <p className="
            mb-3 text-[10px] font-semibold
            uppercase tracking-[0.2em] opacity-50
          ">
            Technologies
          </p>

          <div className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="
                  rounded-full border border-current/15
                  px-3 py-2 text-xs
                "
              >
                {technology}
              </span>
            ))}
          </div>

          {item.href && (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-8 inline-flex items-center gap-3
                text-sm font-semibold
                transition-transform hover:translate-x-1
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-current
              "
            >
              Explore project <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * Individual stacking card.
 *
 * The next card's invisible marker controls the
 * scale and depth of the current card.
 */
function StackingCard({
  item,
  index,
  nextMarkerRef,
  hasNext,
  enabled,
  stackOffset,
  scaleStep,
  cardHeight,
  minCardHeight,
  cardGap,
  mobileGap,
  maxWidth,
  accentColor,
  renderCard,
}) {
  const ownRef = useRef(null);

  const nextTop = (index + 1) * stackOffset;

  // Track the next card's stable marker.
  const trackingTarget = nextMarkerRef || ownRef;

  const { scrollYProgress } = useScroll({
    target: trackingTarget,
    offset: nextMarkerRef
      ? ["start end", `start ${nextTop}px`]
      : ["start end", "start start"],
  });

  const reduction = clamp(scaleStep, 0, 0.08);

  /*
   * Current card shrinks as the next card
   * approaches its sticky position.
   */
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [
      1,
      enabled && hasNext ? 1 - reduction : 1,
    ]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [
      0,
      enabled && hasNext ? -10 : 0,
    ]
  );

  const rotateX = useTransform(
    scrollYProgress,
    [0, 1],
    [
      0,
      enabled && hasNext ? 1.2 : 0,
    ]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [
      1,
      enabled && hasNext ? 0.96 : 1,
    ]
  );

  return (
    <>
      {/* Stable card marker */}
      <div
        aria-hidden="true"
        ref={nextMarkerRef || undefined}
        className="pointer-events-none h-px w-px"
      />

      {/* Sticky outer wrapper: no animated transforms here */}
      <div
        ref={ownRef}
        className="vertical-stack-sticky"
        data-stack-index={index}
        style={{
          position: enabled ? "sticky" : "relative",
          top: enabled ? index * stackOffset : "auto",
          zIndex: index + 1,
          width: "calc(100% - 32px)",
          maxWidth,
          marginInline: "auto",
          marginBottom: enabled ? cardGap : mobileGap,
        }}
      >
        {/* Animated inner layer */}
        <motion.div
          className="w-full"
          style={{
            scale: enabled ? scale : 1,
            y: enabled ? y : 0,
            rotateX: enabled ? rotateX : 0,
            opacity: enabled ? opacity : 1,
            transformOrigin: "center top",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="w-full"
            style={{
              height: enabled ? cardHeight : "auto",
              minHeight: enabled ? minCardHeight : undefined,
            }}
          >
            {renderCard
              ? renderCard(item, index)
              : (
                <DefaultProjectCard
                  item={item}
                  index={index}
                  accentColor={accentColor}
                />
              )}
          </div>
        </motion.div>
      </div>
    </>
  );
}

/**
 * VERTICAL STACKING CARDS
 *
 * Desktop:
 * - CSS sticky positioning.
 * - Scroll-linked card scaling.
 * - Layered card composition.
 *
 * Mobile / reduced motion:
 * - Normal vertically stacked cards.
 */
export default function VerticalStackingCards({
  items = [],

  // Content
  eyebrow = "Selected work / 2026",
  title = "Ideas worth experiencing.",
  description = "A curated collection of projects and creative explorations.",

  outroTitle = "Have something meaningful to create?",
  outroDescription = "Let's build something worth remembering.",
  outroHref = "mailto:hello@example.com",
  showOutro = true,

  // Layout
  cardHeight = "min(72svh, 680px)",
  minCardHeight = 440,
  maxWidth = "1240px",
  stackOffset = 20,

  // Spacing
  cardGap = "clamp(72px, 12vh, 140px)",
  mobileGap = "48px",
  finalHold = "85svh",

  // Animation
  scaleStep = 0.035,

  // Appearance
  background = "#EEECE5",
  textColor = "#25251F",
  accentColor = "#987A53",

  // Responsive
  mobileBreakpoint = 767,

  // Custom card renderer
  renderCard,

  showProgress = true,
  className = "",
}) {
  const deckRef = useRef(null);
  const markerRefs = useRef(new Map());

  const isMobile = useMediaQuery(
    `(max-width: ${mobileBreakpoint}px)`
  );

  const prefersReducedMotion = useReducedMotion();

  const stackingEnabled = !isMobile && !prefersReducedMotion;

  // Keep stable refs based on item IDs.
  const entries = items.map((item, index) => {
    const key = String(item.id ?? item.number ?? index);

    if (!markerRefs.current.has(key)) {
      markerRefs.current.set(key, createRef());
    }

    return {
      item,
      index,
      key,
      markerRef: markerRefs.current.get(key),
    };
  });

  // Remove refs for deleted items.
  useEffect(() => {
    const activeKeys = new Set(
      entries.map((entry) => entry.key)
    );

    markerRefs.current.forEach((value, key) => {
      if (!activeKeys.has(key)) {
        markerRefs.current.delete(key);
      }
    });
  }, [items]);

  // Track the complete deck for a progress indicator.
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start end", "end start"],
    trackContentSize: true,
  });

  const progressWidth = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  return (
    <section
      className={`vertical-stacking-section relative w-full ${className}`}
      style={{
        background,
        color: textColor,
      }}
    >
      {/* Introduction */}
      <header className="
        mx-auto w-full max-w-7xl
        px-6 pb-16 pt-28
        sm:px-10 sm:pb-20
        lg:px-16
      ">
        <p
          className="
            mb-6 text-xs font-semibold
            uppercase tracking-[0.24em]
          "
          style={{ color: accentColor }}
        >
          {eyebrow}
        </p>

        <h2 className="
          max-w-5xl text-5xl font-semibold
          leading-[0.98] tracking-[-0.06em]
          sm:text-7xl lg:text-8xl
        ">
          {title}
        </h2>

        <p className="
          mt-8 max-w-2xl
          text-base leading-relaxed
          opacity-65 sm:text-lg
        ">
          {description}
        </p>

        {stackingEnabled && (
          <p className="
            mt-8 text-xs font-semibold
            uppercase tracking-widest
          "
          style={{ color: accentColor }}
          >
            Scroll to explore <span className="ml-2">↓</span>
          </p>
        )}
      </header>

      {/* Stack deck.
          Important: all sticky cards are direct siblings
          inside this common, non-clipping parent.
      */}
      <div
        ref={deckRef}
        className="vertical-stacking-deck relative w-full"
      >
        {entries.map((entry) => {
          const { item, index, key, markerRef } = entry;

          const nextMarkerRef =
            entries[index + 1]?.markerRef || null;

          return (
            <StackingCard
              key={key}
              item={item}
              index={index}
              nextMarkerRef={nextMarkerRef}
              hasNext={Boolean(nextMarkerRef)}
              enabled={stackingEnabled}
              stackOffset={stackOffset}
              scaleStep={scaleStep}
              cardHeight={cardHeight}
              minCardHeight={minCardHeight}
              cardGap={cardGap}
              mobileGap={mobileGap}
              maxWidth={maxWidth}
              accentColor={accentColor}
              renderCard={renderCard}
            >
              {null}
            </StackingCard>
          );
        })}

        {/* Final runway lets the last card remain pinned
            while the complete deck settles.
        */}
        {stackingEnabled && (
          <div
            aria-hidden="true"
            style={{ height: finalHold }}
          />
        )}
      </div>

      {/* Overall scroll progress */}
      {showProgress && stackingEnabled && (
        <div className="
          sticky bottom-0 z-50
          h-[3px] w-full overflow-hidden
          bg-black/10
        ">
          <motion.div
            className="h-full origin-left"
            style={{
              width: progressWidth,
              background: accentColor,
            }}
          />
        </div>
      )}

      {/* Closing section */}
      {showOutro && (
        <footer className="
          flex min-h-[75svh] items-center
          px-6 py-28 sm:px-10 lg:px-16
        ">
          <div className="mx-auto w-full max-w-7xl">
            <p
              className="
                mb-8 text-xs font-semibold
                uppercase tracking-[0.24em]
              "
              style={{ color: accentColor }}
            >
              The next chapter
            </p>

            <h2 className="
              max-w-5xl text-5xl font-semibold
              leading-[1.02] tracking-[-0.06em]
              sm:text-7xl lg:text-8xl
            ">
              {outroTitle}
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-relaxed opacity-65">
              {outroDescription}
            </p>

            <a
              href={outroHref}
              className="
                mt-10 inline-flex items-center gap-3
                rounded-full bg-[#25251F]
                px-7 py-4 text-sm font-medium text-white
                transition-transform hover:-translate-y-1
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-offset-4
              "
            >
              Let's talk <span>↗</span>
            </a>
          </div>
        </footer>
      )}
    </section>
  );
}
