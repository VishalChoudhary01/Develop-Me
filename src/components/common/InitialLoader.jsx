import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const PERSISTENT_KEY = "devlop-me:intro-complete:v1";
const LEGACY_SESSION_KEY = "devlop-me:initial-loader-complete";
const MINIMUM_DISPLAY_MS = 850;
const MAXIMUM_DISPLAY_MS = 4500;
const EXIT_DURATION_MS = 420;

// This document-level guard prevents accidental remounts from replaying the intro.
let completedInCurrentDocument = false;

export const hasCompletedInitialLoader = () => {
  if (completedInCurrentDocument) return true;

  try {
    if (window.localStorage.getItem(PERSISTENT_KEY) === "true") return true;

    // Migrate visitors who already completed the older session-only loader.
    if (window.sessionStorage.getItem(LEGACY_SESSION_KEY) === "true") {
      window.localStorage.setItem(PERSISTENT_KEY, "true");
      return true;
    }

    return false;
  } catch {
    return false;
  }
};

const rememberLoaderCompletion = () => {
  completedInCurrentDocument = true;

  try {
    window.localStorage.setItem(PERSISTENT_KEY, "true");
  } catch {
    // The in-memory guard still prevents the loader from returning this page.
  }
};

const InitialLoader = ({ onComplete }) => {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(() =>
    hasCompletedInitialLoader() ? "done" : "loading",
  );
  const startedAt = useRef(Date.now());
  const initialPhase = useRef(phase);
  const exitStarted = useRef(false);
  const finished = useRef(phase === "done");

  // Lock the page only for the first intro. This effect deliberately does not
  // depend on phase, so the scroll lock stays in place throughout the fade-out.
  useEffect(() => {
    if (initialPhase.current === "done") return undefined;

    // Persist as soon as the first loader display begins. This prevents a
    // remount or scroll-driven subtree update from replaying the overlay.
    rememberLoaderCompletion();

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    let minimumTimer;
    let fallbackTimer;

    const beginExit = () => {
      if (exitStarted.current || finished.current) return;
      exitStarted.current = true;
      window.clearTimeout(fallbackTimer);
      setPhase("exit");
    };

    const handlePageLoad = () => {
      const elapsed = Date.now() - startedAt.current;
      minimumTimer = window.setTimeout(
        beginExit,
        Math.max(0, MINIMUM_DISPLAY_MS - elapsed),
      );
    };

    if (document.readyState === "complete") {
      handlePageLoad();
    } else {
      window.addEventListener("load", handlePageLoad, { once: true });
    }

    fallbackTimer = window.setTimeout(beginExit, MAXIMUM_DISPLAY_MS);

    return () => {
      window.removeEventListener("load", handlePageLoad);
      window.clearTimeout(minimumTimer);
      window.clearTimeout(fallbackTimer);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, []);

  // Complete only after the overlay has had time to finish its exit animation.
  useEffect(() => {
    if (phase !== "exit") return undefined;

    const exitDuration = reduceMotion ? 160 : EXIT_DURATION_MS;
    const finishTimer = window.setTimeout(() => {
      if (finished.current) return;
      finished.current = true;
      rememberLoaderCompletion();
      setPhase("done");
      onComplete?.();
    }, exitDuration + 40);

    return () => window.clearTimeout(finishTimer);
  }, [phase, onComplete, reduceMotion]);

  if (phase === "done") return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      transition={{
        duration: reduceMotion ? 0.16 : EXIT_DURATION_MS / 1000,
        ease: [0.22, 1, 0.36, 1],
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
