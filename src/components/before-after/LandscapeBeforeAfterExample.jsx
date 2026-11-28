
import BeforeAfterComparison from "./BeforeAfterComparison";

const comparison = {
  before:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",

  after:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
};

export default function LandscapeBeforeAfterExample() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">

      {/* HERO */}

      <section className="grid min-h-[65svh] place-items-center px-5 py-20 text-center sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-white/30" />

            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/45 sm:text-xs">
              Visual transformation / 01
            </p>

            <span className="h-px w-8 bg-white/30" />
          </div>

          <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Before
            <span className="text-white/30"> / </span>
            <span className="text-white/45">After</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
            Two perspectives. One interactive experience.
            Drag the divider to reveal the transformation.
          </p>

          <div className="mt-10 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] text-white/35">
            <span>Explore the difference</span>
            <span className="animate-bounce">↓</span>
          </div>
        </div>
      </section>

      {/* COMPARISON */}

      <section className="mx-auto w-full max-w-[1500px] px-4 pb-24 sm:px-8 lg:px-12">

        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-white/40">
              Interior design / Case study 01
            </p>

            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
              A change in perspective.
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-6 text-white/40 sm:text-right">
            Drag the central handle left or right to compare
            both visual states.
          </p>
        </div>

        {/* LANDSCAPE BEFORE / AFTER */}

        <BeforeAfterComparison
          beforeImage={comparison.before}
          afterImage={comparison.after}

          beforeAlt="Interior before transformation in grayscale"
          afterAlt="Interior after transformation in full color"

          beforeLabel="Before"
          afterLabel="After"

          orientation="horizontal"
          aspectRatio="16 / 9"
          imageFit="cover"

          beforeObjectPosition="center"
          afterObjectPosition="center"

          // BEFORE: BLACK AND WHITE
          beforeImageStyle={{
            filter: "grayscale(1)",
          }}

          // AFTER: FULL COLOR
          afterImageStyle={{
            filter: "grayscale(0) saturate(1.1) contrast(1.05)",
          }}

          initialPosition={50}
          minPosition={0}
          maxPosition={100}
          step={1}

          smooth={false}

          showLabels
          showInstructions
          showDivider

          className="w-full"
          viewportClassName="rounded-xl sm:rounded-2xl lg:rounded-3xl"
        />

        {/* BOTTOM INFORMATION */}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-white/40" />
              <span className="text-xs text-white/45">
                Original · Grayscale
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-white" />
              <span className="text-xs text-white/45">
                Enhanced · Color
              </span>
            </div>
          </div>

          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
            Interactive comparison / 16:9
          </p>
        </div>
      </section>

      {/* SECOND SECTION */}

      <section className="border-t border-white/10 px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/35">
            One frame. Two perspectives.
          </p>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            See the difference.
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/40">
            A simple interaction can tell a powerful visual
            story. Compare, explore and discover every detail.
          </p>
        </div>
      </section>

    </main>
  );
}
