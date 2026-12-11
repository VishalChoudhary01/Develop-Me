import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import { STEPS } from "../../constants/worksStep";

const CARD_ACTIVE_BG = "#c7ff42";
const CARD_REST_BG = "#000000";
const DEFAULT_ACTIVE = 1; // Strategy



/* tilt angle per breakpoint (Figma: 3.85deg on desktop) */
const useTilt = () => {
  const get = () => {
    if (typeof window === "undefined") return 3.85;
    const w = window.innerWidth;
    return w >= 1280 ? 3.85 : w >= 1024 ? 3 : w >= 768 ? 2.5 : 2;
  };
  const [tilt, setTilt] = useState(get);
  useEffect(() => {
    const on = () => setTilt(get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return tilt;
};

const WorkCard = ({ step, active, tilt, reduced }) => (
  <motion.article
    initial={false}
    animate={{
      rotate: active && !reduced ? tilt : 0,
      backgroundColor: active ? CARD_ACTIVE_BG : CARD_REST_BG,
    }}
    transition={
      reduced
        ? { duration: 0 }
        : {
            // low damping = the card "falls" into its tilt and settles, instead of snapping
            rotate: { type: "spring", stiffness: 130, damping: 10, mass: 1 },
            backgroundColor: { duration: 0.35 },
          }
    }
    className={`xl:rounded-card xl:p-process-card-padding flex h-full min-h-[230px] flex-col rounded-[24px] p-5 will-change-transform md:p-6 xl:min-h-[280px] ${
      active ? "text-ink" : "text-paper"
    }`}
  >
    <div className="flex items-center justify-between gap-4">
      <span
        className={`rounded-category-tag font-brand inline-flex h-9 items-center px-5 text-[18px] leading-none transition-colors duration-300 xl:h-10 xl:px-[30px] xl:text-[24px] ${
          active ? "bg-ink text-paper" : "bg-mint text-ink"
        }`}
      >
        {step.tag}
      </span>

      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        className="font-brand inline-flex items-center gap-2 text-[16px] underline decoration-1 underline-offset-[3px] xl:mr-[6px] xl:text-[20px]"
      >
        <img
          src="/icons/small_right_arrow.svg"
          alt=""
          draggable={false}
          className={`w-[18px] transition-[filter] duration-300 xl:w-[22px] ${
            active ? "brightness-0" : "brightness-0 invert"
          }`}
        />
        Read More
      </a>
    </div>

    <p
      className={`font-brand text-body-mobile md:text-body-tablet md:leading-[28px] xl:text-body mt-8 transition-colors duration-300 xl:mt-[40px] ${
        active ? "text-ink" : "text-white/80"
      }`}
    >
      {step.text}
    </p>
  </motion.article>
);

const WorkSection = () => {
  const [active, setActive] = useState(DEFAULT_ACTIVE);
  const tilt = useTilt();
  const reduced = useReducedMotion();

  const mouseOnly = (fn) => (e) => {
    if (e.pointerType === "mouse") fn();
  };

  return (
    <section id="process" className="bg-canvas w-full">
      <div className="mx-section-gutter-compact bg-surface-dark md:mx-section-gutter md:rounded-large-container xl:px-frame-inset xl:pb-frame-inset-bottom xl:pt-frame-inset-top overflow-hidden rounded-[28px] px-5 pt-14 pb-10 md:px-8 md:pt-[72px] md:pb-14">
        <Container>
          {/* ---------- header: pill left, heading centred in the frame (xl) ---------- */}
          <header className="flex flex-col items-start gap-5 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:items-center xl:gap-0">
            <div className="flex">
              <SectionTitle title="Work Process" tone="light" />
            </div>

            <h2 className="font-sporting text-paper text-[length:var(--text-section-heading-mobile)] leading-[var(--text-section-heading-mobile--line-height)] md:text-[length:var(--text-section-heading-tablet)] md:leading-[var(--text-section-heading-tablet--line-height)] xl:text-section-heading font-bold tracking-[-0.03em] xl:text-center">
              My Work Process
            </h2>

            <span aria-hidden="true" className="hidden xl:block" />
          </header>

          {/* ---------- cards ---------- */}
          <div
            role="list"
            onPointerLeave={mouseOnly(() => setActive(DEFAULT_ACTIVE))}
            className="md:gap-process-card-gap mt-8 grid grid-cols-1 gap-3 md:mt-10 md:grid-cols-2 xl:mt-[50px]"
          >
            {STEPS.map((step, i) => (
              <div
                key={step.tag}
                role="listitem"
                tabIndex={0}
                aria-current={active === i}
                onPointerEnter={mouseOnly(() => setActive(i))}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="focus-visible:rounded-card relative cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                style={{ zIndex: active === i ? 10 : 1 }}
              >
                <WorkCard step={step} active={active === i} tilt={tilt} reduced={reduced} />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
};

export default WorkSection;
