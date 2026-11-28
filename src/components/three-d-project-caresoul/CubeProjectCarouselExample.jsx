
import CubeProjectCarousel from "./CubeProjectCarousel";

const projects = [
  {
    id: "forma",
    title: "Forma Architecture",
    category: "Architecture",
    year: "2026",
    description:
      "A visual-first architecture experience featuring refined typography, immersive imagery and responsive interactions.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85",
    tags: ["Next.js", "Tailwind CSS", "Motion"],
    href: "#forma",
  },
  {
    id: "workspace",
    title: "Workspace Studio",
    category: "Creative Studio",
    year: "2026",
    description:
      "A modern studio website focused on an editorial layout, expressive visual elements and a memorable browsing experience.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    tags: ["React", "JavaScript", "Motion"],
    href: "#workspace",
  },
  {
    id: "architecture",
    title: "Urban Perspectives",
    category: "Digital Experience",
    year: "2025",
    description:
      "An immersive digital showcase combining strong visual storytelling with reusable frontend components.",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
    tags: ["Next.js", "Responsive UI", "CSS"],
    href: "#urban",
  },
  {
    id: "interior",
    title: "Interior Stories",
    category: "Interior Design",
    year: "2025",
    description:
      "A minimal interior design experience with generous spacing, carefully considered imagery and smooth interactions.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
    tags: ["React", "Tailwind CSS", "UI Design"],
    href: "#interior",
  },
];

export default function CubeProjectCarouselExample() {
  return (
    <main className="min-h-screen bg-[#050505] px-4 py-8 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1500px]">
        <CubeProjectCarousel projects={projects} />
      </div>
    </main>
  );
}
