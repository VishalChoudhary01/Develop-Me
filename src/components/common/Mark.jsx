import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const Mark = ({ children, delay = 0, reduceMotion = false, active = true }) => {
  const markRef = useRef(null);
  const inView = useInView(markRef, {
    once: true,
    amount: 0.35,
  });
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = reduceMotion || prefersReducedMotion;
  const shouldReveal = active && (inView || shouldReduceMotion);

  return (
    <span
      ref={markRef}
      className="relative isolate inline-block h-[1.346em] overflow-hidden rounded-[0.14em] bg-transparent px-[0.18em] align-middle leading-[1.346em] whitespace-nowrap text-paper"
    >
      <motion.span
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: shouldReveal ? 1 : 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.9,
          delay: shouldReduceMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "bottom" }}
        className="absolute inset-0 z-0 rounded-[0.14em] bg-ink"
      />
      <motion.span
        initial={shouldReduceMotion ? false : { y: "110%", opacity: 0 }}
        animate={{
          y: shouldReveal ? "0%" : "110%",
          opacity: shouldReveal ? 1 : 0,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.8,
          delay: shouldReduceMotion ? 0 : delay + 0.12,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
};

export default Mark;
