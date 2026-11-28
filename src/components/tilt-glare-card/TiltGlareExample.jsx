
import TiltGlareCard from "./TiltGlareCard";

const projects = [
  {
    number: "01",
    title: "Creative experiences",
    category: "Web development",
    description:
      "Meaningful digital interfaces combining visual design and engineering.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
    tags: ["React", "Motion", "Next.js"],
  },
  {
    number: "02",
    title: "Visual storytelling",
    category: "Creative direction",
    description:
      "Visual experiences built around composition, imagery and interactions.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    tags: ["Design", "Photography", "CSS"],
  },
  {
    number: "03",
    title: "Digital exploration",
    category: "Interactive design",
    description:
      "Exploring the relationship between movement, typography and modern interfaces.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    tags: ["Interaction", "UI", "Motion"],
  },
];

export default function TiltGlareExample() {
  return (
    <main className="min-h-screen bg-[#101820] px-6 py-24 text-white sm:px-10 lg:px-16">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <header className="mb-20 max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Creative experiments / 005
          </p>

          <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            Interactive depth. Dynamic light.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-400">
            Move your cursor across the cards. Watch their
            perspective shift and the light reflection follow
            your movement.
          </p>
        </header>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">

          {projects.map((project) => (
            <TiltGlareCard
              key={project.number}
              perspective={1100}
              maxTilt={12}
              hoverScale={1.025}
              glare
              glareIntensity={0.38}
              glareSize={58}
              springConfig={{
                stiffness: 180,
                damping: 24,
                mass: 0.55,
              }}
              className="h-full"
              cardClassName="
                h-full rounded-[24px]
                border border-white/10
                bg-[#192733]
                shadow-[0_25px_70px_rgba(0,0,0,0.3)]
              "
            >
              <div className="tilt-glare-surface rounded-[24px]">

                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="
                      absolute inset-0 h-full w-full
                      object-cover
                      transition-transform duration-700
                    "
                  />

                  {/* Image overlay */}
                  <div className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#0b141e]/95
                    via-[#0b141e]/15
                    to-transparent
                  " />

                  {/* Image content */}
                  <div className="
                    absolute inset-x-0 bottom-0
                    z-10 p-7 sm:p-8
                  ">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="
                        text-xs font-semibold
                        uppercase tracking-[0.2em]
                        text-cyan-200
                      ">
                        {project.category}
                      </span>

                      <span className="text-xs text-white/60">
                        /{project.number}
                      </span>
                    </div>

                    <h2 className="
                      text-3xl font-semibold
                      leading-tight tracking-[-0.04em]
                    ">
                      {project.title}
                    </h2>

                    <p className="
                      mt-4 text-sm leading-relaxed
                      text-white/65
                    ">
                      {project.description}
                    </p>

                    <div className="
                      mt-7 flex flex-wrap gap-2
                    ">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            rounded-full
                            border border-white/20
                            bg-white/10
                            px-3 py-1.5
                            text-[10px] uppercase
                            tracking-wider text-white/80
                            backdrop-blur-md
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#projects"
                      className="
                        mt-8 inline-flex items-center
                        gap-3 text-sm font-semibold
                        text-white
                        transition-colors
                        hover:text-cyan-300
                      "
                    >
                      Explore project <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </TiltGlareCard>
          ))}

        </div>

        {/* Footer */}
        <footer className="
          mt-24 border-t border-white/10
          pt-7 text-xs uppercase tracking-widest
          text-slate-500
        ">
          React · Motion · 3D transforms · Dynamic glare
        </footer>

      </div>
    </main>
  );
}
