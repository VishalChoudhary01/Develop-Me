
import {
  VelocityBlur,
  VelocityBlurImage,
} from "./VelocityBlur";

const projects = [
  {
    id: "01",
    title: "Creative experiences",
    category: "Frontend development",
    description:
      "Crafting responsive digital experiences with attention to motion, detail and performance.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: "02",
    title: "Visual storytelling",
    category: "Creative direction",
    description:
      "Exploring visual composition, cinematic photography and interactive layouts.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: "03",
    title: "Digital exploration",
    category: "Interaction design",
    description:
      "Building interactive interfaces with expressive transitions and reusable components.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85",
  },
];

export default function VelocityBlurExample() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#ece9e1] text-[#25251f]">

      {/* HERO */}
      <section className="
        flex min-h-[90svh] items-center
        px-6 py-24 sm:px-10 lg:px-16
      ">
        <div className="mx-auto w-full max-w-7xl">

          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b7950]">
            Motion experiment / 006
          </p>

          <VelocityBlur
            directional
            blurIntensity={0.85}
          >
            <h1 className="
              max-w-5xl text-5xl font-semibold
              leading-[0.98] tracking-[-0.06em]
              sm:text-7xl lg:text-8xl
            ">
              Movement creates emotion.
            </h1>
          </VelocityBlur>

          <p className="
            mt-8 max-w-2xl text-lg
            leading-relaxed text-[#736d62]
          ">
            Scroll at different speeds. Watch how the visual
            elements respond to your movement and return to
            clarity when scrolling stops.
          </p>

          <div className="mt-12 text-xs font-semibold uppercase tracking-widest text-[#9b7950]">
            Scroll to experience <span className="ml-2">↓</span>
          </div>

        </div>
      </section>

      {/* FEATURE IMAGE */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <VelocityBlurImage
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2400&q=90"
            alt="Mountain landscape and reflective lake"
            aspectRatio="16 / 9"
            blurIntensity={1.2}
            directional
            directionalIntensity={1}
            stretch={0.008}
            className="rounded-2xl"
          />

          <div className="mt-5 flex justify-between text-xs uppercase tracking-widest text-[#8b806f]">
            <span>Featured landscape</span>
            <span>Velocity / 01</span>
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b7950]">
              Selected work / 2026
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
              A different kind of motion.
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => (
              <article key={project.id}>

                <VelocityBlurImage
                  src={project.image}
                  alt={project.title}
                  aspectRatio="4 / 5"
                  blurIntensity={1}
                  directional
                  className="rounded-xl"
                />

                <div className="mt-6">
                  <VelocityBlur
                    blurIntensity={0.7}
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#9b7950]">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#736d62]">
                      {project.description}
                    </p>
                  </VelocityBlur>
                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* LONG CONTENT TO TEST SCROLL VELOCITY */}
      <section className="flex min-h-screen items-center px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <VelocityBlur directional blurIntensity={0.6}>
            <h2 className="max-w-5xl text-5xl font-semibold leading-[1.02] tracking-[-0.06em] sm:text-7xl">
              Slow down. Observe the details.
            </h2>

            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[#736d62]">
              A visual system that reacts to movement rather
              than relying on traditional entrance animations.
              The faster the scroll, the stronger the motion response.
            </p>
          </VelocityBlur>

        </div>
      </section>

      <footer className="border-t border-black/10 px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl text-xs uppercase tracking-widest text-[#8b806f]">
          React · Motion · Velocity-based animation
        </div>
      </footer>

    </main>
  );
}
