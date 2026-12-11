import { motion, useReducedMotion } from "motion/react";
import FluidButton from "../common/FluidButton";
import Mark from "../common/Mark";




// Social links
// const socials = [
//   {
//     label: "Twitter",
//     href: "#",
//     node: <img src="/icons/twitter.svg" alt="" className="h-full w-full object-contain" />,
//   },
//   {
//     label: "Instagram",
//     href: "#",
//     node: <img src="/icons/instagram.svg" alt="" className="h-full w-full object-contain" />,
//   },
//   {
//     label: "Facebook",
//     href: "#",
//     node: <img src="/icons/fb.svg" alt="" className="h-full w-full object-contain" />,
//   },
// ];


// mirrored on phones only; from md up (the Figma desktop rail) they stay exactly as they are now
const ICON = "h-full w-full object-contain rotate-90 md:rotate-0 ";

const socials = [
  { label: "Twitter",   href: "#", node: <img src="/icons/twitter.svg"   alt="" className={ICON} /> },
  { label: "Instagram", href: "#", node: <img src="/icons/instagram.svg" alt="" className={ICON} /> },
  { label: "Facebook",  href: "#", node: <img src="/icons/fb.svg"        alt="" className={ICON} /> },
];

const HeroSection = ({ introComplete = true }) => {
  const reduceMotion = useReducedMotion();

  return (

      <section
        id="home"
        className="bg-canvas relative w-full  overflow-hidden bg-[url('/images/background/home-gradient.svg')] bg-cover bg-center bg-no-repeat "
      >
        <div className="mx-auto w-full max-w-frame xl:min-h-[832px]">
          {/* Header spacing */}
          <div aria-hidden="true" className="h-[68px] md:h-[76px] xl:h-[88px]" />

          {/* Hero content */}
          <div className="px-5 pt-10 pb-14 sm:px-8 md:pt-14 md:pb-20 xl:px-[50px] xl:pt-[86px] xl:pb-[128px]">
            {/* Main heading */}
            <motion.h1
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 28,
                    }
              }
              animate={{
                opacity: introComplete || reduceMotion ? 1 : 0,
                y: introComplete || reduceMotion ? 0 : 28,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion || !introComplete ? 0 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-sporting xl:text-hero text-pretty text-[35px] leading-[1.615] font-bold tracking-[-0.03em] text-ink sm:text-[46px] lg:text-[78px]"
            >
              Trusted{" "}
              <Mark delay={0.58} reduceMotion={reduceMotion} active={introComplete || reduceMotion}>
                Partner
              </Mark>{" "}
              for
              <br className="hidden md:block" /> Your Website{" "}
              <Mark delay={0.95} reduceMotion={reduceMotion} active={introComplete || reduceMotion}>
                Develop.
              </Mark>
            </motion.h1>

            {/* Description, CTA and social rail */}
            <div className="relative mt-8 md:mt-12 md:min-h-[189px] xl:mt-[50px]">
              {/* Description and CTA */}
              <div className="md:ml-[130px] xl:ml-[336px]">
                {/* Description */}
                <motion.p
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 18,
                        }
                  }
                  animate={{
                    opacity: introComplete || reduceMotion ? 1 : 0,
                    y: introComplete || reduceMotion ? 0 : 18,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    delay: reduceMotion || !introComplete ? 0 : 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-sporting xl:text-body max-w-[703px] text-[18px] leading-[33px] text-ink"
                >
                  Building the worlds best marketing websites for over a decade.
                  <br className="hidden lg:block" /> Your trusted partner for strategy, design, and
                  dev.
                </motion.p>

                {/* Schedule a Call */}

                {/* Schedule a Call */}
                <motion.div
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 20,
                          scale: 0.96,
                        }
                  }
                  animate={{
                    opacity: introComplete || reduceMotion ? 1 : 0,
                    y: introComplete || reduceMotion ? 0 : 20,
                    scale: introComplete || reduceMotion ? 1 : 0.96,
                  }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 150,
                          damping: 19,
                          delay: introComplete ? 1.1 : 0,
                        }
                  }
                  className="mt-8 inline-flex xl:mt-[42px]"
                >
                  {/* Colours come from FluidButton's `light` preset — no local overrides */}
                  <FluidButton
                    href="#contact"
                    size="hero"
                    icon={
                      <img src="/icons/telephone.svg" alt="" className="w-[19px] md:w-[20px]" />
                    }
                  >
                    Schedule a Call
                  </FluidButton>
                </motion.div>
              </div>

              {/* Social rail */}
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: -18,
                      }
                }
                animate={{
                  opacity: introComplete || reduceMotion ? 1 : 0,
                  x: introComplete || reduceMotion ? 0 : -18,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion || !introComplete ? 0 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex items-center gap-5 md:absolute md:inset-y-0 md:left-0 md:mt-0 md:block md:w-[110px]"
              >
                <span className="font-brand md:text-body text-[16px] text-ink md:absolute md:bottom-0 md:left-[8px] md:w-[18px] md:rotate-180 md:leading-[18px] md:[writing-mode:vertical-rl]">
                  @williamrey
                </span>

                <ul className="flex items-center gap-5 md:absolute md:top-[4px] md:left-[56px] md:flex-col md:gap-[22px]">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        aria-label={social.label}
                        className="block size-[24px] text-ink transition-opacity duration-300 hover:opacity-60 md:size-[26px]"
                      >
                        {social.node}
                      </a>
                    </li>
                  ))}
                </ul>

                <span className="hidden md:absolute md:bottom-0 md:left-[69px] md:block md:h-[46px] md:w-[1.5px] md:bg-ink" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default HeroSection;
