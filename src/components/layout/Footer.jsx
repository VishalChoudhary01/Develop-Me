import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Container from "../common/Container";
import { CONTACT, MENU, SOCIAL } from "../../constants/footer";

const START_ANGLE = 78;



const Label = ({ children }) => (
  <p className="font-sporting text-muted-label text-supporting-mobile md:text-supporting-tablet xl:text-footer m-0 font-bold">
    {children}
  </p>
);

const LinkList = ({ items }) => (
  <ul className="m-0 mt-2 flex list-none flex-col gap-0 p-0 xl:mt-5 xl:gap-[10px]">
    {items.map((item) => (
      <li key={item.label}>
        <a
          href={item.href}
          className="font-sporting text-muted-light hover:text-lime-brand inline-block py-[6px] text-supporting-mobile md:text-supporting-tablet uppercase transition-colors duration-300 xl:py-0 xl:text-[16px] xl:leading-[24px]"
        >
          {item.text}
        </a>
      </li>
    ))}
  </ul>
);

const Footer = () => {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  // 0 when the footer's top touches the bottom of the screen, 1 when the page ends
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.6 });

  // finishes at 80% so the footer is already perfectly flat before the very end of the page
  const rotateX = useTransform(p, [0, 0.8], [reduced ? 0 : START_ANGLE, 0]);
  const y = useTransform(p, [0, 0.8], [reduced ? 0 : 60, 0]);
  const opacity = useTransform(p, [0, 0.3], [reduced ? 1 : 0.15, 1]);

  return (
    <footer
      ref={ref}
      className="relative z-10 -mt-[32px] w-full pb-[15px] xl:-mt-[52px]"
      style={{
        background:
          "linear-gradient(to bottom, transparent calc(100% - 15px), var(--paper) calc(100% - 15px))",
      }}
    >
      <div className="relative" style={{ perspective: 1400, perspectiveOrigin: "50% 100%" }}>
        <motion.div
          style={{ rotateX, y, opacity, transformOrigin: "50% 100%" }}
          className="mx-section-gutter-compact bg-ink text-paper md:mx-section-gutter xl:rounded-footer-image xl:px-frame-inset xl:pt-frame-inset-top relative overflow-hidden rounded-[32px] px-5 pt-10 pb-8 will-change-transform md:px-8 md:pt-14 md:pb-10 xl:pb-[74px]"
        >
          <Container className="grid xl:grid-cols-[538px_343px_226px_1fr]">
            {/* ---------- row 1: logo + heading ---------- */}
            <a
              href="#home"
              aria-label="Devlop.me home"
              className="font-wordmark text-lime-brand xl:text-wordmark mt-px h-fit w-fit text-[22px] leading-none font-extrabold tracking-[-0.02em] md:text-[26px]"
            >
              DEVLOP.ME
            </a>

            <h2 className="font-sporting text-paper text-[length:var(--text-section-heading-mobile)] leading-[var(--text-section-heading-mobile--line-height)] md:text-[length:var(--text-section-heading-tablet)] md:leading-[var(--text-section-heading-tablet--line-height)] xl:text-display-large m-0 mt-8 font-bold tracking-[-0.07em] whitespace-nowrap md:mt-10 xl:leading-none xl:col-span-3 xl:col-start-2 xl:mt-0">
              As you can
            </h2>

            {/* ---------- row 2: link columns ---------- */}
            <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1.5fr_1fr_1fr] sm:gap-x-8 md:mt-16 xl:col-span-3 xl:col-start-2 xl:mt-[128px] xl:grid-cols-[343px_226px_1fr] xl:gap-0">
              {/* col 1: say hello + call */}
              <div className="col-span-2 sm:col-span-1">
                {CONTACT.map((group, i) => (
                  <div key={group.label} className={i > 0 ? "mt-9 xl:mt-[50px]" : ""}>
                    <Label>{group.label}</Label>
                    <LinkList items={group.items} />
                  </div>
                ))}
              </div>

              <div>
                <Label>Menu</Label>
                <LinkList items={MENU} />
              </div>

              <div>
                <Label>Social</Label>
                <LinkList items={SOCIAL} />
              </div>
            </div>

            {/* ---------- row 3: bottom row ---------- */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-y-4 border-t border-white/15 pt-6 md:mt-14 xl:col-span-4 xl:mt-[133px] xl:grid xl:grid-cols-[538px_343px_226px_1fr] xl:items-center xl:gap-0 xl:border-0 xl:pt-0">
              <p className="font-sporting text-paper order-1 m-0 text-[20px] leading-[24px] font-bold tracking-[-0.02em] uppercase xl:order-none xl:text-[22px]">
                Besnik
              </p>
              <p className="font-sporting text-muted-footer text-supporting-mobile md:text-supporting-tablet order-3 m-0 basis-full xl:order-none xl:basis-auto xl:text-[18px] xl:leading-[24px]">
                © devlop.me 2022
              </p>
              <span aria-hidden="true" className="hidden xl:block" />
              <a
                href="#privacy"
                className="font-sporting text-muted-footer hover:text-paper text-supporting-mobile md:text-supporting-tablet order-2 uppercase transition-colors duration-300 xl:order-none xl:text-[18px] xl:leading-[24px]"
              >
                Privacy - Terms
              </a>
            </div>
          </Container>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
