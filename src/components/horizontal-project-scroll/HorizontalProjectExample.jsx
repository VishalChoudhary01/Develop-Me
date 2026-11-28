
import HorizontalProjectStorytelling from
  "./HorizontalProjectStorytelling";

const projects = [
  {
    id: "trailor-ride",
    number: "01",
    title: "Trailor Ride",
    category: "Web design / Landing page",
    description:
      "A responsive landing page built around engaging storytelling, visual hierarchy and custom interactions.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
    alt: "Cinematic open landscape",
    stack: ["Next.js", "Motion", "Tailwind CSS"],
    href: "#trailor-ride",
  },
  {
    id: "digital-experience",
    number: "02",
    title: "Digital Experiences",
    category: "Creative development",
    description:
      "A visually expressive web experience combining modern frontend architecture and immersive interactions.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85",
    alt: "Modern architectural structure",
    stack: ["React", "CSS", "Motion"],
    href: "#digital-experience",
  },
  {
    id: "visual-stories",
    number: "03",
    title: "Visual Stories",
    category: "Editorial / Photography",
    description:
      "A visual storytelling concept exploring imagery, typography and movement across digital experiences.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85",
    alt: "Mountain lake and alpine landscape",
    stack: ["React", "Tailwind", "Motion"],
    href: "#visual-stories",
  },
];

export default function HorizontalProjectExample() {
  return (
    <main>
      <section className="flex min-h-[75svh] items-center bg-[#EEECE5] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#927753]">
            Creative development / 2026
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            A different way to explore projects.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#716b61]">
            Scroll down to explore a horizontal sequence of selected
            projects and creative experiments.
          </p>
        </div>
      </section>

      <HorizontalProjectStorytelling
        projects={projects}
        eyebrow="Portfolio / Selected work"
        heading="Ideas deserve room to move."
        description="A curated collection of digital experiences, creative engineering and visual storytelling."
        outroTitle="Let's create something memorable."
        outroDescription="Have an interesting idea? Let's make it happen."
        outroHref="mailto:hello@example.com"
        background="#EEECE5"
        textColor="#25251F"
        accentColor="#927753"
        panelWidth="min(84vw, 1120px)"
        panelHeight="min(72svh, 680px)"
        gap="clamp(24px, 4vw, 64px)"
        showProgress
      />

      <footer className="bg-[#EEECE5] px-6 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl border-t border-black/15 pt-6 text-xs uppercase tracking-widest text-[#82786a]">
          Creative development / Horizontal storytelling
        </div>
      </footer>
    </main>
  );
}
