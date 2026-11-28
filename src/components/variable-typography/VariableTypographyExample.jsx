
"use client";

import { useRef } from "react";

import VariableTypography from
  "./VariableTypography";

const restAxes = {
  wght: 350,
  wdth: 82,
  opsz: 32,
  slnt: 0,
};

const activeAxes = {
  wght: 900,
  wdth: 135,
  opsz: 90,
  slnt: -8,
};

export default function VariableTypographyExample() {
  const scrollSectionRef = useRef(null);

  return (
    <main className="overflow-hidden bg-[#EEECE5] text-[#25251F]">

      {/* HERO — Pointer morph */}
      <section className="
        flex min-h-screen items-center
        px-6 py-24 sm:px-10 lg:px-16
      ">
        <div className="mx-auto w-full max-w-7xl">

          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#967A56]">
            Typography experiment / 007
          </p>

          <VariableTypography
            as="h1"
            trigger="pointer"
            restAxes={restAxes}
            activeAxes={activeAxes}
            pointerSensitivity={1.5}
            springConfig={{
              stiffness: 160,
              damping: 24,
              mass: 0.45,
            }}
            className="
              font-variable
              block max-w-6xl
              cursor-crosshair
              text-5xl leading-[0.98]
              sm:text-7xl lg:text-[112px]
              tracking-[-0.055em]
            "
          >
            DESIGN THAT MOVES.
          </VariableTypography>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-[#716A5F]">
            Move your cursor across the headline and watch
            the typography change its weight, width and
            character. The letters respond directly to
            your movement.
          </p>

          <div className="mt-10 text-xs font-semibold uppercase tracking-widest text-[#967A56]">
            Move your cursor over the heading ↗
          </div>
        </div>
      </section>

      {/* HOVER MORPH */}
      <section className="border-t border-black/10 px-6 py-32 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#967A56]">
            01 / Hover interaction
          </p>

          <VariableTypography
            as="h2"
            trigger="hover"
            restAxes={restAxes}
            activeAxes={activeAxes}
            className="
              font-variable
              block max-w-5xl
              cursor-pointer
              text-5xl leading-tight
              tracking-[-0.05em]
              sm:text-7xl lg:text-8xl
            "
            tabIndex={0}
          >
            Typography is a living system.
          </VariableTypography>

          <p className="mt-6 text-sm text-[#716A5F]">
            Hover or focus the heading to morph its font axes.
          </p>

        </div>
      </section>

      {/* SCROLL MORPH */}
      <section
        ref={scrollSectionRef}
        className="
          flex min-h-[100svh] items-center
          border-t border-black/10
          px-6 py-32 sm:px-10 lg:px-16
        "
      >
        <div className="mx-auto w-full max-w-7xl">

          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#967A56]">
            02 / Scroll-driven typography
          </p>

          <VariableTypography
            as="h2"
            trigger="scroll"
            scrollTargetRef={scrollSectionRef}
            scrollOffset={[
              "start 0.9",
              "end 0.15",
            ]}
            restAxes={restAxes}
            activeAxes={activeAxes}
            springConfig={{
              stiffness: 130,
              damping: 28,
              mass: 0.5,
            }}
            className="
              font-variable
              block max-w-6xl
              text-5xl leading-[1.02]
              tracking-[-0.05em]
              sm:text-7xl lg:text-8xl
            "
          >
            Words are more than shapes.
          </VariableTypography>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-[#716A5F]">
            As this section moves through the viewport,
            its typography gradually changes from
            condensed and light to wide and expressive.
          </p>

        </div>
      </section>

      {/* SECOND SCROLL EXAMPLE */}
      <section className="
        flex min-h-screen items-center
        border-t border-black/10
        px-6 py-32 sm:px-10 lg:px-16
      ">
        <div className="mx-auto max-w-7xl">

          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#967A56]">
            03 / The final composition
          </p>

          <VariableTypography
            as="h2"
            trigger="pointer"
            restAxes={{
              wght: 400,
              wdth: 90,
              opsz: 36,
              slnt: 0,
            }}
            activeAxes={{
              wght: 850,
              wdth: 120,
              opsz: 96,
              slnt: -5,
            }}
            className="
              font-variable
              block max-w-6xl
              cursor-crosshair
              text-5xl leading-none
              sm:text-7xl lg:text-9xl
            "
          >
            CREATIVE BY NATURE.
          </VariableTypography>

        </div>
      </section>

      <footer className="border-t border-black/10 px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl text-xs uppercase tracking-widest text-[#967A56]">
          React · Motion · Variable typography
        </div>
      </footer>

    </main>
  );
}
