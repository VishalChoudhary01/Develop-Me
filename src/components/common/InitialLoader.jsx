import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const MINIMUM_DISPLAY_MS = 850;
const MAXIMUM_DISPLAY_MS = 4500;

const InitialLoader = () => {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState("loading");
  const startedAt = useRef(Date.now());

  useEffect(() => {
    let finishTimer;

    const dismiss = () => {
      const elapsed = Date.now() - startedAt.current;
      finishTimer = window.setTimeout(
        () => setPhase("exit"),
        Math.max(0, MINIMUM_DISPLAY_MS - elapsed),
      );
    };

    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
    }

    const fallbackTimer = window.setTimeout(
      () => setPhase("exit"),
      MAXIMUM_DISPLAY_MS,
    );

    return () => {
      window.removeEventListener("load", dismiss);
      window.clearTimeout(finishTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      transition={{
        duration: reduceMotion ? 0.16 : 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => {
        if (phase === "exit") setPhase("done");
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#000000] text-[#FDFFFB]"
      role="status"
      aria-label="Loading DEVLOP.ME"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-[280px] rounded-full bg-[radial-gradient(circle,rgba(199,255,66,0.11)_0%,rgba(199,255,66,0.035)_34%,transparent_70%)]"
      />

      <div className="relative grid size-[112px] place-items-center">
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ rotate: reduceMotion ? 0 : 360 }}
          transition={{
            duration: 2.4,
            ease: "linear",
            repeat: reduceMotion ? 0 : Infinity,
          }}
          className="absolute inset-0 rounded-full border border-white/10 border-t-[#C7FF42] border-r-[#C7FF42]"
        />
        <motion.img
          src="/logo-mark.svg"
          alt=""
          aria-hidden="true"
          draggable={false}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.78, rotate: -9 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: reduceMotion ? 0.16 : 0.72,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10 h-[58px] w-[58px] object-contain"
        />
      </div>

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduceMotion ? 0 : 0.18, duration: 0.45 }}
        className="font-brand mt-9 text-[11px] leading-none tracking-[0.32em] text-white/55"
      >
        LOADING <span className="font-semibold text-lime-brand">DEVLOP.ME</span>
      </motion.p>
    </motion.div>
  );
};

export default InitialLoader;
