
import { motion } from "motion/react";


const Mark = ({ children, delay = 0, reduceMotion = false, active = true }) => (
  <span className="relative isolate inline-block h-[1.346em] overflow-hidden rounded-[0.14em] bg-transparent px-[0.18em] align-middle leading-[1.346em] whitespace-nowrap text-paper">
    {/* Black highlight rises from bottom */}
    <motion.span
      aria-hidden="true"
      initial={
        reduceMotion
          ? false
          : {
              scaleY: 0,
            }
      }
      animate={{
        scaleY: active ? 1 : 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        transformOrigin: "bottom",
      }}
      className="absolute inset-0 z-0 rounded-[0.14em] bg-ink"
    />

    {/* White text rises and reveals */}
    <motion.span
      initial={
        reduceMotion
          ? false
          : {
              y: "110%",
              opacity: 0,
            }
      }
      animate={{
        y: active ? "0%" : "110%",
        opacity: active ? 1 : 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : delay + 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative z-10 inline-block"
    >
      {children}
    </motion.span>
  </span>
);

export default Mark;