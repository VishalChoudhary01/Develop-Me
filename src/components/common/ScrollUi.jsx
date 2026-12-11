import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useLenis } from "lenis/react";

const SECTIONS = [
  { id: "home", label: "Intro" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
  { id: "footer", label: "Footer" },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const findEl = (id) =>
  document.getElementById(id) ?? (id === "footer" ? document.querySelector("footer") : null);

/* ============================ shared model ============================ */

function useScrollModel() {
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const { scrollY, scrollYProgress } = useScroll();

  const [items, setItems] = useState([]);
  const [docH, setDocH] = useState(1);
  const [active, setActive] = useState(0);
  const [scrolling, setScrolling] = useState(false);

  const itemsRef = useRef([]);
  const idle = useRef();

  /* measure every section; segments are contiguous so they always add up to the document height */
  const measure = useCallback(() => {
    const doc = document.documentElement.scrollHeight;
    const raw = SECTIONS.map((s) => ({ ...s, el: findEl(s.id) }))
      .filter((s) => s.el)
      .map((s) => ({
        id: s.id,
        label: s.label,
        top: s.el.getBoundingClientRect().top + window.scrollY,
      }));
    const list = raw.map((s, i) => {
      const top = i === 0 ? 0 : s.top;
      const end = raw[i + 1] ? raw[i + 1].top : doc;
      return { id: s.id, label: s.label, top, height: Math.max(1, end - top) };
    });
    itemsRef.current = list;
    setItems(list);
    setDocH(doc);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    const t1 = setTimeout(measure, 800); // fonts / physics section settle
    const t2 = setTimeout(measure, 2500);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [measure]);

  const pos = useTransform([scrollY, scrollYProgress], ([y, p]) => y + window.innerHeight * p);

  useMotionValueEvent(pos, "change", (v) => {
    const list = itemsRef.current;
    if (!list.length) return;
    let i = list.findIndex((it) => v >= it.top && v < it.top + it.height);
    if (i === -1) i = v <= 0 ? 0 : list.length - 1;
    setActive((prev) => (prev === i ? prev : i));
  });

  // "scrolling" turns on with the very first pixel and off 600ms after the last one
  useMotionValueEvent(scrollY, "change", () => {
    setScrolling(true);
    clearTimeout(idle.current);
    idle.current = setTimeout(() => setScrolling(false), 600);
  });

  const velocity = useVelocity(scrollY);
  const smoothVel = useSpring(velocity, { stiffness: 300, damping: 60 });

  const goTo = useCallback(
    (y, { immediate = false, duration = 1.4 } = {}) => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      const target = clamp(y, 0, limit);
      if (lenis) {
        lenis.scrollTo(
          target,
          immediate
            ? { immediate: true, force: true }
            : { duration, easing: (t) => 1 - Math.pow(1 - t, 4) },
        );
      } else {
        window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
      }
    },
    [lenis],
  );

  return {
    reduced,
    scrollY,
    scrollYProgress,
    pos,
    items,
    docH,
    active,
    scrolling,
    smoothVel,
    goTo,
  };
}

/* ============================ 1. top progress ============================ */

const Segment = ({ item, pos, reduced, onClick }) => {
  const raw = useTransform(pos, (v) => clamp((v - item.top) / item.height));
  const fill = useSpring(raw, { stiffness: 220, damping: 32, mass: 0.4 });

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Go to ${item.label}`}
      style={{ flexGrow: item.height, flexBasis: 0 }}
      className="group pointer-events-auto relative h-[16px] min-w-[10px] cursor-pointer outline-none"
    >
      <span className="border-ink absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 overflow-hidden rounded-full border bg-white/60 backdrop-blur-sm transition-[height] duration-300 group-hover:h-[9px] group-focus-visible:h-[9px]">
        <motion.span
          style={{
            scaleX: reduced ? raw : fill,
            transformOrigin: "left center",
            backgroundColor: "var(--lime-brand)",
          }}
          className="absolute inset-0"
        >
          {/* travelling sheen — the fluid is never static */}
          {!reduced && (
            <motion.span
              aria-hidden="true"
              animate={{ backgroundPositionX: ["200%", "-100%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.9)_50%,transparent_65%)] bg-[length:200%_100%]"
            />
          )}
        </motion.span>
      </span>

      <span className="bg-ink font-brand text-paper pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-full px-3 py-1 text-[12px] leading-none whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        {item.label}
      </span>
    </button>
  );
};

const ProgressBar = ({ m }) => {
  const { pos, scrollY, items, docH, smoothVel, reduced, goTo } = m;
  const visible = useTransform(scrollY, [0, 80], [0, 1]);

  // comet head: rides the bar, stretches and glows with speed
  const left = useTransform(pos, (v) => `${clamp(v / docH) * 100}%`);
  const stretch = useTransform(smoothVel, (v) => 1 + Math.min(Math.abs(v) / 1200, 1.6));

  return (
    <motion.div
      style={{ opacity: visible }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] hidden px-[10px] pt-[3px] md:block md:px-[15px]"
    >
      <div className="relative flex gap-[6px]">
        {items.map((item) => (
          <Segment
            key={item.id}
            item={item}
            pos={pos}
            reduced={reduced}
            onClick={() => goTo(item.top)}
          />
        ))}

        <motion.span
          aria-hidden="true"
          style={{ left, scaleX: reduced ? 1 : stretch }}
          className="border-ink pointer-events-none absolute top-1/2 size-[13px] -translate-x-1/2 -translate-y-1/2 rounded-full border"
        >
          <span
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: "var(--lime-brand)" }}
          />
          {!reduced && (
            <span
              className="absolute inset-0 animate-ping rounded-full"
              style={{ backgroundColor: "var(--lime-brand)" }}
            />
          )}
        </motion.span>
      </div>
    </motion.div>
  );
};

/* ============================ 1b. mobile reading progress ============================ */

const MobileProgress = ({ m }) => {
  const { scrollY, scrollYProgress, items, active, reduced } = m;
  const progress = useSpring(scrollYProgress, {
    stiffness: reduced ? 1000 : 180,
    damping: reduced ? 100 : 32,
    mass: 0.4,
  });
  const opacity = useTransform(scrollY, [0, 28, 84], [0, 0.72, 1]);
  const y = useTransform(scrollY, [0, 84], [10, 0]);
  const percentage = useTransform(scrollYProgress, (value) => Math.round(clamp(value) * 100));
  const activeLabel = items[active]?.label ?? "Intro";
  const sectionNumber = String(Math.min(active + 1, items.length || 1)).padStart(2, "0");
  const sectionTotal = String(items.length || 1).padStart(2, "0");

  return (
    <motion.div
      aria-label={`Reading progress: ${activeLabel}`}
      style={{
        opacity,
        y,
        bottom: "max(16px, env(safe-area-inset-bottom))",
      }}
      className="pointer-events-none fixed inset-x-0 z-[70] mx-auto w-[min(320px,calc(100%-32px))] md:hidden"
    >
      <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-[#111111]/90 px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-8 h-16 w-28 rounded-full bg-[#C7FF42]/10 blur-2xl"
        />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex size-2 shrink-0">
              {!reduced && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#C7FF42]/50" />
              )}
              <span className="relative inline-flex size-2 rounded-full bg-[#C7FF42] shadow-[0_0_10px_rgba(199,255,66,0.65)]" />
            </span>

            <span className="font-brand shrink-0 text-[9px] leading-none tracking-[0.16em] text-white/45 uppercase">
              Reading
            </span>
            <motion.span
              key={activeLabel}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.22, ease: "easeOut" }}
              className="font-brand min-w-0 truncate text-[12px] leading-none text-white"
            >
              {activeLabel}
            </motion.span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="font-brand text-[10px] leading-none tabular-nums text-white/35">
              {sectionNumber}/{sectionTotal}
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <motion.span className="font-brand min-w-[30px] text-right text-[12px] leading-none tabular-nums text-[#C7FF42]">
              {percentage}
            </motion.span>
            <span className="font-brand text-[10px] leading-none text-[#C7FF42]/70">%</span>
          </div>
        </div>

        <div className="relative mt-2.5 h-[2px] overflow-hidden rounded-full bg-white/10">
          <motion.span
            aria-hidden="true"
            style={{
              scaleX: progress,
              transformOrigin: "left center",
              boxShadow: reduced ? "none" : "0 0 10px rgba(199,255,66,0.5)",
            }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B8FF00] via-[#C7FF42] to-[#F2FFD0]"
          />
        </div>
      </div>
    </motion.div>
  );
};

/* ============================ 2. custom scrollbar ============================ */

const PAD = 12; // gap above / below the track

const ScrollRail = ({ m }) => {
  const { scrollYProgress, items, docH, active, scrolling, goTo } = m;
  const [hover, setHover] = useState(false);
  const [drag, setDrag] = useState(false);
  const [vh, setVh] = useState(() => (typeof window === "undefined" ? 900 : window.innerHeight));
  const trackRef = useRef(null);

  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  // geometry: a real scrollbar — thumb length = visible part of the page
  const trackH = Math.max(120, vh - PAD * 2);
  const thumbH = clamp((vh / Math.max(docH, vh)) * trackH, 48, 140);
  const range = trackH - thumbH;

  const engaged = hover || drag; // pointer is on the rail
  const live = scrolling || engaged; // anything is happening

  // 1:1 with the real scroll position (Lenis already smooths it) = zero lag, always in sync
  const thumbY = useTransform(scrollYProgress, (v) => clamp(v) * range);
  const labelY = useTransform(thumbY, (y) => y + thumbH / 2 - 14);
  const trailScale = useTransform(thumbY, (y) => (y + thumbH / 2) / trackH);
  const percent = useTransform(scrollYProgress, (v) => Math.round(clamp(v) * 100));

  /* ---- drag / click => scroll ---- */
  const limit = () => document.documentElement.scrollHeight - window.innerHeight;
  const ratioFromPointer = (e) => {
    const r = trackRef.current.getBoundingClientRect();
    return clamp((e.clientY - r.top - thumbH / 2) / (r.height - thumbH));
  };

  const onThumbDown = (e) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag(true);
    document.body.style.userSelect = "none";
  };
  const onThumbMove = (e) => {
    if (drag) goTo(ratioFromPointer(e) * limit(), { immediate: true });
  };
  const onThumbUp = () => {
    setDrag(false);
    document.body.style.userSelect = "";
  };
  const onTrackDown = (e) => goTo(ratioFromPointer(e) * limit(), { duration: 1 });

  const thumbLook = drag
    ? "w-[9px] bg-[var(--lime-brand)] opacity-100 ring-1 ring-ink"
    : engaged
      ? "w-[8px] bg-ink opacity-100"
      : live
        ? "w-[4px] bg-ink opacity-90"
        : "w-[3px] bg-ink opacity-0"; // idle = invisible, so the gutter never looks like a scrollbar track

  return (
    // 22px invisible strip along the screen edge = the hover / click zone, like a native scrollbar
    <nav
      aria-label="Page sections"
      className="fixed top-0 right-0 z-[65] h-screen w-[22px]"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerDown={onTrackDown}
    >
      <div
        ref={trackRef}
        className="absolute right-[4px] w-[8px]"
        style={{ top: PAD, height: trackH }}
      >
        {/* hairline track */}
        <span
          aria-hidden="true"
          className={`bg-ink absolute inset-y-0 right-[3.5px] w-px transition-opacity duration-150 ${
            live ? "opacity-20" : "opacity-0"
          }`}
        />

        {/* lime trail: how far you have read */}
        <motion.span
          aria-hidden="true"
          style={{
            scaleY: trailScale,
            transformOrigin: "top",
            backgroundColor: "var(--lime-brand)",
          }}
          className={`absolute inset-y-0 right-[3px] w-[2px] rounded-full transition-opacity duration-150 ${
            live ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* section ticks — only when the pointer is on the rail */}
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            aria-label={`Go to ${it.label}`}
            tabIndex={engaged ? 0 : -1}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => goTo(it.top)}
            style={{ top: (it.top / docH) * range + thumbH / 2 }}
            className={`absolute right-[10px] grid h-4 w-4 -translate-y-1/2 place-items-center transition-opacity duration-150 ${
              engaged ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <span
              className={`block h-px rounded-full ${i === active ? "w-[7px] bg-ink" : "w-[4px] bg-ink/40"}`}
            />
          </button>
        ))}

        {/* thumb */}
        <motion.div
          onPointerDown={onThumbDown}
          onPointerMove={onThumbMove}
          onPointerUp={onThumbUp}
          onPointerCancel={onThumbUp}
          style={{ y: thumbY, height: thumbH }}
          className={`absolute top-0 right-0 cursor-grab touch-none rounded-full transition-[width,opacity,background-color] duration-150 ease-out active:cursor-grabbing ${thumbLook}`}
        >
          {/* lime notch — the one rich detail, only while hovering */}
          <span
            aria-hidden="true"
            className={`absolute top-1/2 left-1/2 h-[34%] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-150 ${
              engaged && !drag ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundColor: "var(--lime-brand)" }}
          />
        </motion.div>

        {/* one small label next to the thumb (hover / drag only) */}
        <motion.div
          style={{ y: labelY }}
          className={`pointer-events-none absolute top-0 right-[26px] transition-[opacity,translate] duration-150 ease-out ${
            engaged ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
          }`}
        >
          <div className="bg-ink font-brand text-paper flex h-7 items-center gap-2 rounded-full px-3 text-[12px] leading-none whitespace-nowrap">
            <span>{items[active]?.label}</span>
            <span className="text-paper/55 tabular-nums">
              <motion.span>{percent}</motion.span>%
            </span>
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

const ScrollUI = () => {
  const m = useScrollModel();
  return (
    <>
      {/* Original segmented progress and draggable rail remain desktop/tablet only. */}
      <ProgressBar m={m} />
      <div className="hidden md:block">
        <ScrollRail m={m} />
      </div>

      {/* Compact section-aware reading progress replaces the desktop strip on phones. */}
      <MobileProgress m={m} />
    </>
  );
};

export default ScrollUI;
