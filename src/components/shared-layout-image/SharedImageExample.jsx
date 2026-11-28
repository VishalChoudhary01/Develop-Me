
import SharedLayoutImageGallery from
  "./SharedLayoutImageGallery";

const projects = [
  {
    id: "trailor-ride",
    number: "01",
    title: "Trailor Ride",
    category: "Landing page / Transportation",
    description:
      "A responsive landing page built around engaging storytelling, custom interactions, considered typography and reusable frontend components.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=90",
    alt: "Cinematic natural landscape",
    year: "2026",
    stack: ["Next.js", "Motion", "Tailwind CSS"],
    href: "https://example.com",
  },
  {
    id: "creative-experiences",
    number: "02",
    title: "Creative Experiences",
    category: "Creative development",
    description:
      "An exploration of immersive digital interfaces, subtle animation and thoughtful interaction design.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2000&q=90",
    alt: "Modern architectural building",
    year: "2026",
    stack: ["React", "CSS", "Motion"],
  },
  {
    id: "visual-stories",
    number: "03",
    title: "Visual Stories",
    category: "Digital storytelling",
    description:
      "A visual experience combining imagery, content structure and responsive storytelling.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=90",
    alt: "Mountain lake landscape",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Motion"],
  },
  {
    id: "modern-spaces",
    number: "04",
    title: "Modern Spaces",
    category: "Editorial experience",
    description:
      "A responsive editorial experience focused on visual hierarchy and sophisticated composition.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90",
    alt: "Modern interior architecture",
    year: "2026",
    stack: ["Next.js", "JavaScript", "CSS"],
  },
];

export default function SharedImageExample() {
  return (
    <main className="min-h-screen bg-[#F0EEE7]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8 sm:px-10 lg:px-16">
        <a
          href="#top"
          className="text-xs font-bold uppercase tracking-[0.2em]"
        >
          Studio / Works
        </a>

        <span className="text-xs uppercase tracking-widest text-neutral-500">
          Interactive portfolio
        </span>
      </header>

      <section
        id="top"
        className="mx-auto flex min-h-[65svh] max-w-7xl items-center px-6 py-20 sm:px-10 lg:px-16"
      >
        <div>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#B18A5A]">
            Selected experiments / 2026
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            One image. A completely different perspective.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-600">
            Explore the collection and select a project.
            Watch its image transition from a small thumbnail
            into a full project experience.
          </p>
        </div>
      </section>

      <SharedLayoutImageGallery
        projects={projects}
        desktopColumns={2}
        background="#F0EEE7"
        accentColor="#B18A5A"
        detailBackground="#171916"
        imageAspectRatio="4 / 3"
        imageRadius={18}
        showCategory
        showNumber
      />

      <footer className="border-t border-black/10 px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl text-xs uppercase tracking-widest text-neutral-500">
          Studio / Interactive image transitions
        </div>
      </footer>
    </main>
  );
}
