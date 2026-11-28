import ScrollBackgroundLayout from "../../components/scroll-background/ScrollBackgroundLayout";
import ScrollBackgroundSection from "../../components/scroll-background/ScrollBackgroundSection";

const projects = [
  {
    number: "01",
    title: "Digital experiences",
    description:
      "Responsive interfaces shaped around clarity, detail, and purposeful motion.",
    tags: "React · Next.js · Motion",
  },
  {
    number: "02",
    title: "Interactive systems",
    description:
      "Reusable UI systems that make complex experiences feel effortless.",
    tags: "Design systems · Accessibility",
  },
  {
    number: "03",
    title: "Creative development",
    description:
      "Thoughtful experiments that bring engineering and visual design together.",
    tags: "WebGL · CSS · Interaction",
  },
];

export default function ScrollBackgroundExamplePage() {
  return (
    <ScrollBackgroundLayout
      initialBackground="#F6C85F"
      transitionStart={1}
      transitionEnd={0.02}
      className="text-neutral-950"
    >
      <ScrollBackgroundSection
        id="intro"
        background="#F6C85F"
        className="flex min-h-screen items-center px-6 py-24 sm:px-10 lg:px-16"
        contentClassName="mx-auto w-full max-w-7xl"
      >
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-neutral-700">
            Independent digital craft
          </p>
          <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
            Make the web feel more human.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-800 sm:text-xl">
            Ordinary page content moves through a continuous, scroll-driven
            background color experience. The sections stay in normal document flow.
          </p>
          <a
            href="#about"
            className="mt-10 inline-flex items-center rounded-full border border-neutral-950/30 px-6 py-3 text-sm font-medium transition-colors hover:bg-neutral-950 hover:text-white"
          >
            Explore the page <span className="ml-3" aria-hidden="true">↓</span>
          </a>
        </div>
      </ScrollBackgroundSection>

      <ScrollBackgroundSection
        id="about"
        background="#55BFA4"
        className="flex min-h-screen items-center px-6 py-24 sm:px-10 lg:px-16"
        contentClassName="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
      >
        <div>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-950/75">
            01 / The approach
          </p>
          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl">
            Good interactions should feel natural.
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-emerald-950/90">
          <p>
            The sections remain in normal document flow. There is no scroll
            locking, pinned content, or forced section-to-section handoff.
          </p>
          <p>
            A single fixed canvas blends from the current section color to the
            next section color as that section enters the viewport.
          </p>
          <div className="border-t border-emerald-950/25 pt-6 text-sm font-medium uppercase tracking-widest text-emerald-950/80">
            Scroll down to continue
          </div>
        </div>
      </ScrollBackgroundSection>

      <ScrollBackgroundSection
        id="projects"
        background="#1E2A44"
        className="min-h-[115svh] px-6 py-28 text-white sm:px-10 lg:px-16 lg:py-36"
        contentClassName="mx-auto w-full max-w-7xl"
      >
        <div className="mb-16 max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-teal-200/80">
            02 / Selected work
          </p>
          <h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl">
            Built with intention. Made to be useful.
          </h2>
        </div>
        <div className="divide-y divide-white/20 border-y border-white/20">
          {projects.map((project) => (
            <article
              key={project.number}
              className="grid gap-5 py-9 sm:grid-cols-[5rem_1fr] sm:gap-8 lg:grid-cols-[7rem_1fr_15rem]"
            >
              <span className="text-sm text-teal-200/80">{project.number}</span>
              <div>
                <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>
              <p className="text-xs uppercase leading-relaxed tracking-wider text-slate-300 lg:pt-2">
                {project.tags}
              </p>
            </article>
          ))}
        </div>
      </ScrollBackgroundSection>

      <ScrollBackgroundSection
        id="contact"
        background="#F17C67"
        className="flex min-h-screen items-center px-6 py-24 sm:px-10 lg:px-16"
        contentClassName="mx-auto w-full max-w-7xl"
      >
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-rose-950/75">
            03 / Next steps
          </p>
          <h2 className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-rose-950 sm:text-7xl">
            Have something meaningful to make?
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-rose-950/85">
            Let's create something thoughtful, useful, and memorable.
          </p>
          <a
            href="mailto:hello@example.com"
            className="mt-10 inline-flex items-center rounded-full bg-rose-950 px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            Start a conversation <span className="ml-3" aria-hidden="true">↗</span>
          </a>
        </div>
      </ScrollBackgroundSection>
    </ScrollBackgroundLayout>
  );
}
