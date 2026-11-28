
import KineticText from "./KineticText";

const projects = [
  {
    number: "01",
    title: "Creative Development",
    description:
      "Building thoughtful digital experiences through engineering, interaction and design.",
  },
  {
    number: "02",
    title: "Visual Storytelling",
    description:
      "Transforming ideas into meaningful visual experiences with motion and typography.",
  },
  {
    number: "03",
    title: "Digital Experiences",
    description:
      "Creating responsive interfaces with attention to detail, usability and performance.",
  },
];

export default function KineticTypographyExample() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#eeeae2] text-[#25251f]">

      {/* Hero */}
      <section className="flex min-h-screen items-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">

          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#9a7653]">
            Creative studio / Independent digital craft
          </p>

          <KineticText
            as="h1"
            text="Design beyond the ordinary."
            splitBy="word"
            direction="up"
            duration={0.8}
            stagger={0.07}
            amount={0.2}
            once
            className="
              max-w-6xl
              text-5xl font-semibold
              leading-[0.98]
              tracking-[-0.065em]
              sm:text-7xl
              lg:text-9xl
            "
          />

          <KineticText
            as="p"
            text="We turn creative ideas into meaningful digital experiences through thoughtful design and motion."
            splitBy="word"
            duration={0.65}
            delay={0.3}
            stagger={0.025}
            blur={4}
            className="
              mt-10 max-w-2xl
              text-base leading-relaxed
              text-[#706a5e]
              sm:text-xl
            "
          />

          <a
            href="#work"
            className="
              mt-10 inline-flex
              border-b border-[#25251f]/40
              pb-2 text-sm font-medium
              transition-colors hover:border-[#25251f]
            "
          >
            Explore our work <span className="ml-3">↓</span>
          </a>

        </div>
      </section>

      {/* Character animation */}
      <section className="px-6 py-36 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-[#9a7653]">
            01 / Character animation
          </p>

          <KineticText
            as="h2"
            text="Make it memorable."
            splitBy="character"
            direction="up"
            duration={0.55}
            stagger={0.035}
            blur={3}
            once
            className="
              text-5xl font-semibold
              leading-tight tracking-[-0.055em]
              sm:text-7xl lg:text-8xl
            "
          />

        </div>
      </section>

      {/* Project list */}
      <section
        id="work"
        className="px-6 py-28 sm:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-20">
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-[#9a7653]">
              02 / Selected work
            </p>

            <KineticText
              as="h2"
              text="Ideas brought to life."
              duration={0.7}
              stagger={0.06}
              className="
                text-4xl font-semibold
                tracking-[-0.05em]
                sm:text-6xl lg:text-7xl
              "
            />
          </div>

          <div className="divide-y divide-[#25251f]/20 border-y border-[#25251f]/20">
            {projects.map((project) => (
              <article
                key={project.number}
                className="
                  grid gap-5 py-12
                  md:grid-cols-[80px_1fr]
                  lg:grid-cols-[100px_1fr_320px]
                  lg:gap-10
                "
              >
                <span className="text-sm text-[#9a7653]">
                  /{project.number}
                </span>

                <KineticText
                  as="h3"
                  text={project.title}
                  splitBy="word"
                  duration={0.65}
                  stagger={0.05}
                  amount={0.2}
                  once
                  className="
                    text-3xl font-medium
                    tracking-[-0.045em]
                    sm:text-5xl
                  "
                />

                <KineticText
                  as="p"
                  text={project.description}
                  duration={0.6}
                  stagger={0.025}
                  blur={3}
                  className="
                    text-sm leading-relaxed
                    text-[#706a5e]
                    sm:text-base
                  "
                />
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="flex min-h-[80vh] items-center px-6 py-28 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">

          <p className="mb-8 text-xs uppercase tracking-[0.2em] text-[#9a7653]">
            03 / Let's create
          </p>

          <KineticText
            as="h2"
            text="Something meaningful starts with an idea."
            splitBy="word"
            duration={0.8}
            stagger={0.055}
            className="
              max-w-5xl
              text-5xl font-semibold
              leading-[1.02]
              tracking-[-0.06em]
              sm:text-7xl lg:text-8xl
            "
          />

          <a
            href="mailto:hello@example.com"
            className="
              mt-12 inline-flex
              rounded-full bg-[#25251f]
              px-7 py-4 text-sm text-white
              transition-transform hover:-translate-y-1
            "
          >
            Start a conversation ↗
          </a>

        </div>
      </section>

    </main>
  );
}
