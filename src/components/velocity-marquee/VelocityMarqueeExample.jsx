
import VelocityReactiveMarquee from "./VelocityReactiveMarquee";

const projects = [
  {
    id: "architecture",
    title: "Architecture",
    category: "01 / Design",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "workspace",
    title: "Creative Workspace",
    category: "02 / Interior",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "urban",
    title: "Urban Perspectives",
    category: "03 / Architecture",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "interior",
    title: "Interior Stories",
    category: "04 / Lifestyle",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "minimal",
    title: "Minimal Spaces",
    category: "05 / Photography",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
];

export default function VelocityMarqueeExample() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">

      {/* Intro */}

      <section className="grid min-h-[75svh] place-items-center px-6 text-center">
        <div className="max-w-4xl">
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-white/40">
            Motion experiment / 01
          </p>

          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl lg:text-8xl">
            Feel the
            <span className="block text-white/35">
              velocity.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
            A responsive marquee that accelerates and
            distorts with your scrolling velocity.
          </p>

          <div className="mt-10 animate-bounce text-xs uppercase tracking-[0.2em] text-white/35">
            Scroll to interact ↓
          </div>
        </div>
      </section>

      {/* Marquees */}

      <section className="space-y-16 py-16 sm:space-y-24 sm:py-24">

        {/* First row: left */}

        <VelocityReactiveMarquee
          items={projects}
          title="Selected projects"
          description="Scroll faster to accelerate the moving images."
          direction="left"
          baseSpeed={35}
          velocityFactor={0.14}
          maxSpeed={380}
          maxSkew={6}
          itemGap={20}
          fadeColor="#090909"
          renderItem={(project, index) => (
            <article className="group relative w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#151515] sm:w-[340px] lg:w-[390px]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt=""
                  draggable="false"
                  loading="lazy"
                  decoding="async"
                  className="
                    h-full w-full object-cover
                    transition-transform duration-700
                    group-hover:scale-105
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.2em] text-white/75">
                  {project.category}
                </span>

                <h3 className="absolute bottom-5 left-5 right-5 text-2xl font-medium tracking-tight text-white sm:text-3xl">
                  {project.title}
                </h3>
              </div>
            </article>
          )}
        />

        {/* Second row: right */}

        <VelocityReactiveMarquee
          items={projects}
          title="Reverse direction"
          description="The second row moves in the opposite direction."
          direction="right"
          baseSpeed={30}
          velocityFactor={0.1}
          maxSpeed={320}
          maxSkew={5}
          itemGap={20}
          fadeColor="#090909"
          renderItem={(project) => (
            <div className="flex h-24 w-[220px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-6 sm:h-28 sm:w-[280px]">
              <span className="text-center text-xl font-medium tracking-tight text-white/80 sm:text-2xl">
                {project.title}
              </span>
            </div>
          )}
        />

      </section>

      {/* Outro */}

      <section className="grid min-h-[70svh] place-items-center px-6 text-center">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/35">
            Interaction complete
          </p>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Motion follows momentum.
          </h2>

          <p className="mt-6 text-sm text-white/45">
            Move through the page to experience the difference.
          </p>
        </div>
      </section>

    </main>
  );
}
