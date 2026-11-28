import ScrollRetroImage from "./ScrollRetroImage";

const gallery = [
  {
    number: "01",
    title: "A quieter kind of summer",
    category: "Landscape / 1978 mood",
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85",
    alt: "Golden morning light across a misty countryside landscape",
    objectPosition: "center 48%",
  },
  {
    number: "02",
    title: "Somewhere off the map",
    category: "Travel / Analog study",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
    alt: "Wide natural landscape with distant hills and open sky",
    objectPosition: "center",
  },
  {
    number: "03",
    title: "The long way home",
    category: "Nature / Film diary",
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85",
    alt: "Mountain lake reflecting a dramatic alpine landscape",
    objectPosition: "center 55%",
  },
];

export default function RetroImageScrollExample() {
  return (
    <main className="min-h-screen bg-[#eee9df] text-[#29251f]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 sm:px-10">
        <a href="#top" className="text-xs font-bold uppercase tracking-[0.2em]">
          Field Notes®
        </a>
        <span className="text-xs uppercase tracking-[0.18em] text-[#776d60]">
          Retro to modern image study
        </span>
      </header>

      <section id="top" className="mx-auto flex min-h-[78svh] w-full max-w-7xl items-center px-6 py-20 sm:px-10">
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#907b5d]">
            Motion experiment / 002
          </p>
          <h1 className="text-5xl font-semibold leading-[0.96] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            From old film to full color.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#6c6257] sm:text-lg">
            Each photograph begins as a small, muted vintage square. As it moves
            toward the center of the viewport, it expands into a vivid modern
            landscape photograph.
          </p>
          <a href="#gallery" className="mt-10 inline-flex items-center gap-3 border-b border-[#29251f]/40 pb-2 text-sm font-medium">
            Explore the images <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section id="gallery" className="mx-auto w-full max-w-7xl px-6 pb-32 sm:px-10">
        <div className="mb-14 flex items-end justify-between gap-6 border-t border-[#29251f]/15 pt-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#907b5d]">
              The collection
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Watch the photographs wake up.
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-[#776d60] sm:block">
            Scroll down and back up. The image transformation follows your scroll position.
          </p>
        </div>

        <div className="space-y-28 sm:space-y-36">
          {gallery.map((item) => (
            <article key={item.number} className="space-y-6">
              <ScrollRetroImage
                src={item.src}
                alt={item.alt}
                initialWidth={0.58}
                finalWidth={1}
                initialAspectRatio={1}
                finalAspectRatio={16 / 9}
                initialRadius={28}
                finalRadius={4}
                initialSepia={0.34}
                initialSaturation={0.68}
                finalSaturation={1.2}
                initialContrast={0.92}
                finalContrast={1.12}
                initialBrightness={0.94}
                finalBrightness={1.04}
                startOffset="start end"
                endOffset="center center"
                grain
                vignette
                warmWash
                objectPosition={item.objectPosition}
                className="w-full"
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8669]">
                    {item.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <span className="text-sm text-[#9b8669]">/{item.number}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#29251f]/15 px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs uppercase tracking-[0.16em] text-[#776d60] sm:flex-row">
          <span>Field Notes® — Image motion study</span>
          <span>React · Motion · Tailwind CSS</span>
        </div>
      </footer>
    </main>
  );
}
