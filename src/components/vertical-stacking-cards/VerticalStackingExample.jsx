
import VerticalStackingCards from
  "./VerticalStackingCards";

const projects = [
  {
    id: "trailor",
    number: "01",
    title: "Trailor Ride",
    category: "Transportation / Landing page",
    description:
      "A responsive landing page built around engaging storytelling, detailed visual hierarchy and custom interactions.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85",
    alt: "Cinematic landscape",
    stack: ["Next.js", "Motion", "Tailwind CSS"],
    background: "#E9E5DC",
    textColor: "#25251F",
    href: "#trailor",
  },
  {
    id: "creative",
    number: "02",
    title: "Creative Experiences",
    category: "Creative development",
    description:
      "A digital experience combining reusable UI architecture, sophisticated animations and responsive design.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2000&q=85",
    alt: "Modern architecture",
    stack: ["React", "CSS", "Motion"],
    background: "#C9D5CC",
    textColor: "#20352C",
    href: "#creative",
  },
  {
    id: "visual",
    number: "03",
    title: "Visual Stories",
    category: "Editorial / Digital",
    description:
      "An editorial-inspired visual system exploring imagery, typography and immersive web interactions.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85",
    alt: "Mountain lake landscape",
    stack: ["JavaScript", "Tailwind", "Motion"],
    background: "#252F44",
    textColor: "#FFFFFF",
    href: "#visual",
  },
  {
    id: "modern",
    number: "04",
    title: "Modern Spaces",
    category: "Architecture / Web experience",
    description:
      "A clean digital presentation exploring modern spaces through composition, motion and refined typography.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",
    alt: "Modern interior space",
    stack: ["Next.js", "JavaScript", "CSS"],
    background: "#D9C1A7",
    textColor: "#392C23",
    href: "#modern",
  },
];

export default function VerticalStackingExample() {
  return (
    <main className="min-h-screen bg-[#EEECE5]">

      {/* Opening hero */}
      <section className="
        flex min-h-[80svh] items-center
        px-6 py-24 sm:px-10 lg:px-16
      ">
        <div className="mx-auto w-full max-w-7xl">
          <p className="
            mb-6 text-xs font-semibold
            uppercase tracking-[0.24em]
            text-[#927753]
          ">
            Creative development / 2026
          </p>

          <h1 className="
            max-w-5xl text-5xl font-semibold
            leading-[0.98] tracking-[-0.06em]
            text-[#25251F]
            sm:text-7xl lg:text-8xl
          ">
            Experiences that unfold as you scroll.
          </h1>

          <p className="
            mt-8 max-w-2xl text-lg
            leading-relaxed text-[#777064]
          ">
            A curated collection of creative development,
            interactive design and digital storytelling.
          </p>
        </div>
      </section>

      {/* Stacking gallery */}
      <VerticalStackingCards
        items={projects}
        eyebrow="Portfolio / Selected work"
        title="Projects with depth and intention."
        description="Explore each project as the next card takes over the visual stage."
        cardHeight="min(72svh, 660px)"
        minCardHeight={460}
        maxWidth="1240px"
        stackOffset={22}
        cardGap="clamp(80px, 14vh, 150px)"
        finalHold="90svh"
        scaleStep={0.035}
        background="#EEECE5"
        accentColor="#987A53"
        outroTitle="Let's create something memorable."
        outroDescription="Have an interesting idea? Let's make it happen."
        outroHref="mailto:hello@example.com"
        showProgress
      />

    </main>
  );
}
