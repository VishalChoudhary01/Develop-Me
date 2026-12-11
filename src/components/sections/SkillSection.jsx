import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import { SKILLS } from "../../constants/skills";


const BLEED = 30; // vertical room so the tilted card is never clipped by the fade mask

const mod = (n, m) => ((n % m) + m) % m;

/* Per-breakpoint carousel geometry. xl is the exact Figma layout. */
const getLayout = (w) => {
  if (w >= 1280)
    return {
      cardW: 430,
      cardH: 365,
      gap: 10,
      padX: 65,
      fade: 65,
      visible: 3,
      activeSlot: 1,
      tilt: 6,
    };
  if (w >= 1024)
    return {
      cardW: 372,
      cardH: 365,
      gap: 10,
      padX: 48,
      fade: 48,
      visible: 3,
      activeSlot: 1,
      tilt: 5,
    };
  if (w >= 768)
    return {
      cardW: 340,
      cardH: 345,
      gap: 12,
      padX: 32,
      fade: 40,
      visible: 2,
      activeSlot: 0,
      tilt: 4,
    };
  // mobile: one big card + a peek of the next one
  const cardW = Math.min(340, w - 20 - 40 - 36);
  return {
    cardW,
    cardH: w < 360 ? 365 : 345,
    gap: 12,
    padX: 20,
    fade: 28,
    visible: 2,
    activeSlot: 0,
    tilt: 3,
  };
};

const useWidth = () => {
  const [w, setW] = useState(() => (typeof window === "undefined" ? 1440 : window.innerWidth));
  useEffect(() => {
    const onResize = () => setW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return w;
};

/* ---------- small pieces ---------- */

const ArrowButton = ({ dir, onClick, className = "" }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={dir === "prev" ? "Previous skill" : "Next skill"}
    className={`group flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-white transition-colors duration-200 hover:bg-white active:scale-95 ${className}`}
  >
    <img
      src={dir === "prev" ? "/icons/prevarrow.svg" : "/icons/nextarrow.svg"}
      alt=""
      draggable={false}
      className="w-[55%] transition group-hover:invert md:max-h-[24px] md:max-w-[36px]"
    />
  </button>
);

/* ---------- one card ---------- */

const SkillCard = ({ skill, slot, isActive, layout, reduced }) => {
  const x = layout.padX + slot * (layout.cardW + layout.gap);
  const visible = slot >= 0 && slot < layout.visible;

  // wrapping from one end to the other happens while invisible -> make it instant
  const prevSlot = useRef(slot);
  const jumped = Math.abs(slot - prevSlot.current) > 1;
  useEffect(() => {
    prevSlot.current = slot;
  }, [slot]);

  // pointer driven 3D tilt (springs) — only for the active card
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 200, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), spring);

  useEffect(() => {
    if (!isActive) {
      px.set(0);
      py.set(0);
    }
  }, [isActive, px, py]);

  const onMove = (e) => {
    if (!isActive || reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.li
      initial={false}
      animate={{ x, opacity: visible ? 1 : 0, rotate: isActive && !reduced ? layout.tilt : 0 }}
      transition={
        reduced || jumped
          ? { duration: 0 }
          : {
              x: { type: "spring", stiffness: 170, damping: 24, mass: 1 },
              opacity: { duration: 0.35 },
              // lower damping = the card wobbles into its tilt like a real object
              rotate: { type: "spring", stiffness: 120, damping: 9, mass: 1 },
            }
      }
      style={{
        position: "absolute",
        left: 0,
        top: BLEED,
        width: layout.cardW,
        height: layout.cardH,
        zIndex: isActive ? 10 : 1,
        pointerEvents: visible ? "auto" : "none",
      }}
      aria-hidden={!visible}
      aria-current={isActive ? "true" : undefined}
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="rounded-card bg-surface-card-wash flex h-full w-full flex-col overflow-hidden px-[26px] pt-[28px] md:px-[34px] md:pt-[50px]"
      >
        <img
          src="/icons/react_logo.svg"
          alt=""
          draggable={false}
          className="h-[72px] w-[79px] object-contain object-left md:h-[97px] md:w-[99px]"
        />
        <h3 className="font-sporting text-card-title-mobile md:text-card-title-tablet xl:text-card-title mt-6 font-bold text-white md:mt-[35px]">
          {skill.title}
        </h3>
        <p className="font-sporting text-supporting-mobile md:text-supporting-tablet xl:text-description mt-3 max-w-[300px] text-white/75 md:mt-[20px]">
          {skill.text}
        </p>
      </motion.div>
    </motion.li>
  );
};

/* ---------- section ---------- */

const SkillSection = () => {
  const width = useWidth();
  const layout = getLayout(width);
  const reduced = useReducedMotion();
  const n = SKILLS.length;

  const [active, setActive] = useState(() =>
    typeof window !== "undefined" && window.innerWidth >= 1024 ? 1 : 0,
  );

  const next = useCallback(() => setActive((a) => mod(a + 1, n)), [n]);
  const prev = useCallback(() => setActive((a) => mod(a - 1, n)), [n]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  // swipe / drag
  const onPanEnd = (_, info) => {
    if (info.offset.x < -40 || info.velocity.x < -400) next();
    else if (info.offset.x > 40 || info.velocity.x > 400) prev();
  };

  const fade = `linear-gradient(to right, var(--ink) 0, var(--ink) calc(100% - ${layout.fade}px), transparent 100%)`;

  return (
    <section id="skills" className="w-full">
      <div className="mx-section-gutter-compact md:mx-section-gutter md:rounded-large-container xl:px-frame-inset xl:pb-frame-inset-bottom xl:pt-frame-inset-top relative overflow-hidden rounded-[28px] bg-black px-5 pt-12 pb-10 text-white md:px-8 md:pt-16 md:pb-14 lg:px-[48px]">
        {/* lime glow, top-right corner */}
        <div className="pointer-events-none absolute top-0 right-0 h-[110px] w-[170px] bg-[radial-gradient(ellipse_at_top_right,var(--lime-glow),transparent_70%)]" />

        <Container>
          {/* ---------- top row ---------- */}
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <SectionTitle title="Why Choose me" tone="light" />

              <h2 className="font-sporting text-[length:var(--text-section-heading-mobile)] leading-[var(--text-section-heading-mobile--line-height)] md:text-[length:var(--text-section-heading-tablet)] md:leading-[var(--text-section-heading-tablet--line-height)] xl:text-section-heading mt-6 font-bold tracking-[-0.03em] xl:mt-[40px]">
                My Extensive
                <br />
                List of Skills
              </h2>
            </div>

            <div className="w-full lg:mt-[76px] lg:w-[400px] xl:mt-[94px] xl:w-[492px]">
              <p className="font-sporting text-body-mobile md:text-body-tablet xl:text-body xl:leading-[24px] tracking-tight text-white lg:text-right">
                Building the worlds best marketing Your trusted partner for strategy, design, and
                dev.
              </p>
              <div className="mt-[21px] hidden h-px bg-white/30 lg:block xl:mt-[24px]" />
              <div className="mt-[35px] hidden justify-end gap-5 lg:flex">
                <ArrowButton dir="prev" onClick={prev} className="size-[60px]" />
                <ArrowButton dir="next" onClick={next} className="size-[60px]" />
              </div>
            </div>
          </div>

          {/* ---------- carousel ---------- */}
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Skills"
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="relative -mx-5 mt-[10px] mb-[-30px] rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-white/30 md:-mx-8 lg:-mx-[48px] xl:-mx-[65px]"
          >
            <motion.ul
              onPanEnd={onPanEnd}
              style={{
                height: layout.cardH + BLEED * 2,
                WebkitMaskImage: fade,
                maskImage: fade,
                touchAction: "pan-y",
              }}
              className="relative m-0 w-full cursor-grab list-none p-0 select-none active:cursor-grabbing"
            >
              {SKILLS.map((skill, i) => {
                // slot range is [-1, n-2]; active card always sits in layout.activeSlot
                const slot = mod(i - active + layout.activeSlot + 1, n) - 1;
                return (
                  <SkillCard
                    key={skill.title}
                    skill={skill}
                    slot={slot}
                    isActive={i === active}
                    layout={layout}
                    reduced={reduced}
                  />
                );
              })}
            </motion.ul>
          </div>

          {/* ---------- mobile / tablet navigation ---------- */}
          <div className="relative mt-8 flex items-center justify-between gap-4 lg:hidden">
            <div className="flex items-center gap-2">
              {SKILLS.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Show ${s.title}`}
                  aria-current={i === active}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-lime" : "w-2 bg-white/30"}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <ArrowButton dir="prev" onClick={prev} className="size-[60px]" />
              <ArrowButton dir="next" onClick={next} className="size-[60px]" />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default SkillSection;
