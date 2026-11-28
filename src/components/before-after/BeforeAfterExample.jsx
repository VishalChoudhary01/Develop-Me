
import { useState } from "react";

import BeforeAfterComparison from "./BeforeAfterComparison";

export default function BeforeAfterExample() {
  const [position, setPosition] = useState(50);

  const interiorImage =
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85";

  return (
    <main className="min-h-screen bg-[#090909] px-5 py-16 text-white sm:px-10 lg:px-16">

      {/* Header */}

      <section className="mx-auto mb-16 max-w-5xl text-center">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/40">
          Interactive experiment / 01
        </p>

        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          Before
          <span className="text-white/35"> / </span>
          After
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
          Compare two visual states using an interactive
          draggable image divider.
        </p>
      </section>

      {/* Main comparison */}

      <section className="mx-auto max-w-6xl">
        <BeforeAfterComparison
          beforeImage={interiorImage}
          afterImage={interiorImage}
          beforeAlt="Interior before color correction"
          afterAlt="Interior after color correction"

          beforeLabel="Before"
          afterLabel="After"

          initialPosition={50}
          orientation="horizontal"
          aspectRatio="16 / 9"

          smooth={false}
          showLabels
          showInstructions

          beforeImageStyle={{
            filter:
              "grayscale(1) saturate(0.3) brightness(0.65)",
          }}

          afterImageStyle={{
            filter:
              "saturate(1.15) contrast(1.05)",
          }}

          onPositionChange={setPosition}
        />

        {/* Position indicator */}

        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/35">
              Comparison position
            </p>

            <p className="mt-2 text-2xl font-medium tabular-nums">
              {Math.round(position)}%
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPosition(50)}
            className="
              rounded-full border border-white/15
              px-5 py-3 text-xs text-white/65
              transition-colors
              hover:border-white/50 hover:text-white
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-white
            "
          >
            Reset position
          </button>
        </div>
      </section>

      {/* Vertical comparison example */}

      <section className="mx-auto mt-32 max-w-3xl">
        <div className="mb-8">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-white/40">
            Alternative orientation
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Vertical comparison
          </h2>

          <p className="mt-3 text-sm leading-7 text-white/45">
            The divider moves from top to bottom instead of
            left to right.
          </p>
        </div>

        <BeforeAfterComparison
          beforeImage={interiorImage}
          afterImage={interiorImage}
          beforeAlt="Interior before vertical comparison"
          afterAlt="Interior after vertical comparison"
          orientation="vertical"
          aspectRatio="4 / 5"
          initialPosition={50}
          beforeLabel="Before"
          afterLabel="After"
          beforeImageStyle={{
            filter: "grayscale(1) brightness(0.65)",
          }}
          afterImageStyle={{
            filter: "saturate(1.15)",
          }}
        />
      </section>

      {/* Outro */}

      <section className="grid min-h-[50svh] place-items-center text-center">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/35">
            End of interaction
          </p>

          <h2 className="text-4xl font-semibold sm:text-6xl">
            One image. Two perspectives.
          </h2>
        </div>
      </section>

    </main>
  );
}
