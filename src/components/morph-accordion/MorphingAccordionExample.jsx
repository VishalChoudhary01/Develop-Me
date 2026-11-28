
import MorphingAccordion from "./MorphingAccordion";

const accordionItems = [
  {
    id: "strategy",
    title: "Strategy & Discovery",
    subtitle: "Understanding the problem before building.",
    category: "01 / Strategy",
    description:
      "Every successful digital experience starts with a clear direction. We explore the goals, understand the audience and identify opportunities to create something meaningful.",
    features: [
      "Research and discovery",
      "Product direction and planning",
      "User experience strategy",
    ],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Creative planning and strategy workspace",
    href: "#strategy",
    linkLabel: "Explore strategy",
  },
  {
    id: "design",
    title: "Creative Design",
    subtitle: "Turning ideas into expressive interfaces.",
    category: "02 / Design",
    description:
      "We combine visual storytelling, typography, color and composition to create interfaces that feel intentional, distinctive and easy to understand.",
    features: [
      "Visual identity and direction",
      "Responsive interface design",
      "Interactive prototypes",
    ],
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Creative design process and visual references",
    href: "#design",
    linkLabel: "Explore design",
  },
  {
    id: "development",
    title: "Development & Motion",
    subtitle: "Building experiences with purpose and precision.",
    category: "03 / Development",
    description:
      "The design becomes a responsive, accessible and performant product. Reusable components and carefully considered motion bring the interface to life.",
    features: [
      "Reusable frontend architecture",
      "Responsive React development",
      "Motion and interaction design",
    ],
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Frontend development workspace",
    href: "#development",
    linkLabel: "Explore development",
  },
  {
    id: "launch",
    title: "Launch & Optimization",
    subtitle: "Making the experience better over time.",
    category: "04 / Launch",
    description:
      "Launching is the beginning of the next phase. We monitor the experience, identify opportunities and continuously improve quality, usability and performance.",
    features: [
      "Quality assurance",
      "Performance optimization",
      "Continuous improvements",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Analytics and project performance dashboard",
    href: "#launch",
    linkLabel: "Explore optimization",
  },
];

export default function MorphingAccordionExample() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* HERO */}

      <section className="grid min-h-[65svh] place-items-center px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-white/35" />

            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
              Interactive experience / 01
            </p>

            <span className="h-px w-8 bg-white/35" />
          </div>

          <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Motion meets
            <span className="block text-white/35">
              information.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
            Explore an interactive accordion where every
            section expands into its own visual experience.
          </p>

          <div className="mt-10 text-xs uppercase tracking-[0.2em] text-white/30">
            Scroll to explore ↓
          </div>
        </div>
      </section>

      {/* MORPHING ACCORDION */}

      <section className="mx-auto w-full max-w-7xl px-5 pb-32 sm:px-8 lg:px-12">
        <MorphingAccordion
          items={accordionItems}
          defaultActiveId="strategy"
          allowCollapse
          eyebrow="What we do / 01—04"
          title="From the first idea to the final experience."
          description="Explore the process behind creating thoughtful digital products. Open each stage to discover the details."
          className="mx-auto max-w-6xl"
        />
      </section>

      {/* FOOTER */}

      <section className="border-t border-white/10 px-6 py-24 text-center">
        <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/35">
          End of interaction
        </p>

        <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Details make the difference.
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/40">
          An expressive way to reveal content while keeping
          the interface clear and easy to explore.
        </p>
      </section>
    </main>
  );
}
