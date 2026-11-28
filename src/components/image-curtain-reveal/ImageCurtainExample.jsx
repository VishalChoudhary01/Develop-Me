
import ImageCurtainReveal from "./ImageCurtainReveal";

const gallery = [
  {
    id: "01",
    title: "Into the wilderness",
    category: "Landscape",
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85",
    alt: "Golden sunlight over a countryside landscape",
    direction: "left-to-right",
    curtainColor: "#D9C7A5",
  },
  {
    id: "02",
    title: "A different perspective",
    category: "Architecture",
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85",
    alt: "Modern architecture and geometric forms",
    direction: "bottom-to-top",
    curtainColor: "#A9B9B2",
  },
  {
    id: "03",
    title: "Beyond the horizon",
    category: "Travel",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
    alt: "Open landscape with mountains and sky",
    direction: "diagonal",
    curtainColor: "#B8A0A0",
  },
  {
    id: "04",
    title: "The quiet details",
    category: "Editorial",
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85",
    alt: "Mountain lake with reflections",
    direction: "right-to-left",
    curtainColor: "#C0B4D0",
  },
];

export default function ImageCurtainExample() {
  return (
    <main className="min-h-screen bg-[#eeeae2] px-6 py-24 text-[#25251f] sm:px-10 lg:px-16">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <header className="mb-24 max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#977b57]">
            Creative experiments / 004
          </p>

          <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            Reveal what lies beneath.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#72695d]">
            Each image is hidden behind an editorial curtain.
            Scroll to reveal the photography through different
            directions and transitions.
          </p>
        </header>

        {/* Gallery */}
        <div className="space-y-28 sm:space-y-40">

          {gallery.map((item, index) => (
            <article key={item.id} className="space-y-6">

              <ImageCurtainReveal
                src={item.src}
                alt={item.alt}
                direction={item.direction}
                curtainColor={item.curtainColor}
                aspectRatio={16 / 9}
                mobileAspectRatio={4 / 3}
                amount={0.2}
                once
                duration={1.1}
                delay={index * 0.08}
                imageScale={1.09}
                borderRadius={12}
                showRevealEdge
                className="w-full"
              />

              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#977b57]">
                    {item.category}
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-4xl">
                    {item.title}
                  </h2>
                </div>

                <span className="text-sm text-[#977b57]">
                  /{item.id}
                </span>
              </div>

              <p className="text-xs uppercase tracking-widest text-[#8c8174]">
                Reveal direction: {item.direction}
              </p>

            </article>
          ))}

        </div>
      </div>
    </main>
  );
}
