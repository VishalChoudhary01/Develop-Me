
import RollingNumberCounter from "./RollingNumberCounter";

const statistics = [
  {
    id: "projects",
    value: 1250,
    suffix: "+",
    label: "Projects completed",
    description: "Digital experiences and creative builds.",
  },
  {
    id: "satisfaction",
    value: 98,
    suffix: "%",
    label: "Client satisfaction",
    description: "A focus on quality and user experience.",
  },
  {
    id: "technologies",
    value: 24,
    suffix: "+",
    label: "Technologies",
    description: "Modern tools and technologies.",
  },
  {
    id: "rating",
    value: 4.9,
    decimals: 1,
    suffix: "/5",
    label: "Average rating",
    description: "A consistently high-quality experience.",
  },
];

export default function RollingCounterExample() {
  return (
    <main className="
      min-h-screen bg-[#090909]
      px-5 py-20 text-white
      sm:px-8 sm:py-28
    ">

      {/* HERO */}

      <section className="
        mx-auto mb-24 max-w-5xl
        text-center
      ">
        <p className="
          mb-6 text-[10px] uppercase
          tracking-[0.3em] text-white/40
          sm:text-xs
        ">
          Motion experiment / 01
        </p>

        <h1 className="
          text-5xl font-semibold
          leading-[0.95] tracking-tight
          sm:text-7xl lg:text-8xl
        ">
          Numbers that
          <span className="block text-white/35">
            come to life.
          </span>
        </h1>

        <p className="
          mx-auto mt-7 max-w-xl
          text-sm leading-7 text-white/45
          sm:text-base
        ">
          An odometer-inspired number counter that
          rolls each digit independently into its
          final value.
        </p>

        <div className="
          mt-10 text-xs uppercase
          tracking-[0.2em] text-white/30
        ">
          Scroll to activate ↓
        </div>
      </section>

      {/* STATISTICS */}

      <section className="
        mx-auto max-w-7xl
        border-y border-white/10
        py-12 sm:py-16
      ">
        <div className="
          mb-12 flex flex-wrap
          items-end justify-between gap-5
        ">
          <div>
            <p className="
              mb-3 text-[10px] uppercase
              tracking-[0.25em] text-white/35
            ">
              By the numbers / 01—04
            </p>

            <h2 className="
              text-3xl font-semibold
              tracking-tight sm:text-4xl
            ">
              Measurable impact.
            </h2>
          </div>

          <p className="
            max-w-xs text-xs leading-6
            text-white/40 sm:text-right
          ">
            Each counter starts rolling when it
            enters the viewport.
          </p>
        </div>

        <div className="
          grid grid-cols-1 gap-10
          sm:grid-cols-2
          lg:grid-cols-4
          lg:gap-6
        ">
          {statistics.map((stat, index) => (
            <div
              key={stat.id}
              className="
                relative border-t border-white/10
                pt-7
              "
            >
              <span className="
                mb-7 block font-mono
                text-xs text-white/30
              ">
                / {String(index + 1).padStart(2, "0")}
              </span>

              <RollingNumberCounter
                value={stat.value}
                from={0}
                decimals={stat.decimals || 0}
                suffix={stat.suffix}
                label={stat.label}
                description={stat.description}
                startOnView
                once
                duration={1.6}
                digitStagger={0.065}
                animationType="tween"
                numberClassName="
                  text-5xl font-semibold
                  tracking-tight
                  sm:text-6xl
                  lg:text-5xl
                  xl:text-6xl
                "
                labelClassName="text-sm text-white/75"
                descriptionClassName="text-xs text-white/40"
              />
            </div>
          ))}
        </div>
      </section>

      {/* FORMATTING EXAMPLES */}

      <section className="
        mx-auto mt-32 max-w-7xl
      ">
        <div className="mb-10">
          <p className="
            mb-3 text-[10px] uppercase
            tracking-[0.25em] text-white/35
          ">
            Number formatting
          </p>

          <h2 className="
            text-3xl font-semibold
            tracking-tight sm:text-4xl
          ">
            More than whole numbers.
          </h2>
        </div>

        <div className="
          grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:grid-cols-3
        ">
          <div className="
            rounded-2xl border border-white/10
            bg-white/[0.025] p-6 sm:p-8
          ">
            <p className="mb-6 text-xs text-white/40">
              Currency
            </p>

            <RollingNumberCounter
              value={125000}
              from={0}
              prefix="$"
              label="Revenue"
              numberClassName="text-4xl font-semibold"
            />
          </div>

          <div className="
            rounded-2xl border border-white/10
            bg-white/[0.025] p-6 sm:p-8
          ">
            <p className="mb-6 text-xs text-white/40">
              Decimal precision
            </p>

            <RollingNumberCounter
              value={98.75}
              from={0}
              decimals={2}
              suffix="%"
              label="Performance score"
              numberClassName="text-4xl font-semibold"
            />
          </div>

          <div className="
            rounded-2xl border border-white/10
            bg-white/[0.025] p-6 sm:p-8
          ">
            <p className="mb-6 text-xs text-white/40">
              Indian number format
            </p>

            <RollingNumberCounter
              value={1250000}
              from={0}
              locale="en-IN"
              label="Total amount"
              prefix="₹"
              numberClassName="text-4xl font-semibold"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <section className="
        mt-32 grid min-h-[40svh]
        place-items-center border-t border-white/10
        text-center
      ">
        <div>
          <p className="
            mb-5 text-[10px] uppercase
            tracking-[0.3em] text-white/35
          ">
            End of interaction
          </p>

          <h2 className="
            text-4xl font-semibold
            tracking-tight sm:text-6xl
          ">
            Every digit has a journey.
          </h2>
        </div>
      </section>

    </main>
  );
}
