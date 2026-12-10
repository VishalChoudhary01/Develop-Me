import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/*
  SectionTitle — "(down arrow) Label" pill.
  Sizes: 36px phone -> 40px tablet -> 44px desktop (xl, the Figma size).
*/

const toneStyles = {
  light: {
    border: "border-paper",
    text: "text-paper",
    icon: "brightness-0 invert",
    hoverFill: "rgba(255,255,255,0.12)",
  },
  dark: {
    border: "border-ink",
    text: "text-ink",
    icon: "brightness-0",
    hoverFill: "rgba(0,0,0,0.06)",
  },
};

export default function SectionTitle({
  title = "Why Choose Me",
  tone = "light",
  className = "",
  interactive = false,
  onClick,
}) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.15,
  });

  const shouldReduceMotion = useReducedMotion();
  const isVisible = shouldReduceMotion || isInView;
  const isInteractive = interactive && typeof onClick === "function";

  const Wrapper = isInteractive ? motion.button : motion.div;
  const styles = toneStyles[tone] ?? toneStyles.light;

  const circleInitial = {
    opacity: 0,
    scale: 0.72,
    rotate: -18,
    y: 10,
  };

  const pillInitial = {
    opacity: 0,
    x: -18,
    y: 4,
  };

  return (
    <Wrapper
      ref={ref}
      {...(isInteractive ? { type: "button", onClick } : {})}
      whileHover={isInteractive && !shouldReduceMotion ? { y: -1 } : undefined}
      whileTap={isInteractive && !shouldReduceMotion ? { scale: 0.985 } : undefined}
      className={`inline-flex items-center ${isInteractive ? "appearance-none border-0 bg-transparent p-0 font-[inherit] text-left cursor-pointer" : ""} ${className}`}
    >
      {/* Animated circle */}
      <motion.span
        initial={shouldReduceMotion ? false : circleInitial}
        animate={
          isVisible
            ? {
                opacity: 1,
                scale: 1,
                rotate: 0,
                y: 0,
              }
            : circleInitial
        }
        transition={{
          type: "spring",
          stiffness: 160,
          damping: 18,
          mass: 0.85,
        }}
        whileHover={
          isInteractive && !shouldReduceMotion
            ? {
                scale: 1.055,
                backgroundColor: styles.hoverFill,
              }
            : undefined
        }
        className={`relative z-10 flex size-[36px] shrink-0 items-center justify-center rounded-full border-[1.5px] md:size-[40px] xl:size-[44px] ${styles.border}`}
      >
        <motion.img
          src="/icons/down.svg"
          alt=""
          aria-hidden="true"
          initial={false}
          animate={{ y: 0, rotate: 0 }}
          whileHover={
            isInteractive && !shouldReduceMotion
              ? {
                  y: 3,
                  rotate: 3,
                }
              : undefined
          }
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 18,
          }}
          className={`size-[14px] md:size-4 ${styles.icon}`}
        />
      </motion.span>

      {/* Animated title pill */}
      <motion.span
        initial={shouldReduceMotion ? false : pillInitial}
        animate={
          isVisible
            ? {
                opacity: 1,
                x: 0,
                y: 0,
              }
            : pillInitial
        }
        transition={{
          duration: 0.75,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.12,
        }}
        className={`flex h-[36px] items-center rounded-full border-[1.5px] md:h-[40px] xl:h-[44px] ${styles.border} ${styles.text} font-sporting px-[16px] text-[14px] leading-none md:px-[18px] md:text-[17px] md:leading-none xl:px-[20px] xl:py-[10px] xl:text-tag xl:leading-none`}
      >
        {title}
      </motion.span>
    </Wrapper>
  );
}