import RetroHoverImage from "./RetroHoverImage.jsx";

const photographs = [
  {
    number: "01",
    title: "A quieter kind of summer",
    category: "Landscape / 1978 mood",
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85",
    alt: "Golden morning light across a misty countryside landscape",
    position: "center 48%",
  },
  {
    number: "02",
    title: "Somewhere off the map",
    category: "Travel / Analog study",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85",
    alt: "Wide natural landscape with distant hills and open sky",
    position: "center",
  },
  {
    number: "03",
    title: "The long way home",
    category: "Nature / Film diary",
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85",
    alt: "Mountain lake reflecting an alpine landscape",
    position: "center 55%",
  },
];

export default function RetroHoverImageExample() {
  return (
    <main className="min-h-screen bg-[#eee9df] text-[#29251f]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 sm:px-10">
        <a href="#top" className="text-xs font-bold uppercase tracking-[0.2em]">
          Field Notes®
        </a>
        <span className="text-xs uppercase tracking-[0.18em] text-[#776d60]">
          Retro / Original study
        </span>
      </header>

      <section id="top" className="mx-auto flex min-h-[72svh] w-full max-w-7xl items-center px-6 py-20 sm:px-10">
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#907b5d]">
            Interaction experiment / 002
          </p>
          <h1 className="text-5xl font-semibold leading-[0.96] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            Old photographs. New perspective.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#6c6257] sm:text-lg">
            Every image starts with a warm analog-film treatment. Hover or
            keyboard-focus a photograph to reveal its natural, original colors.
          </p>
          <a href="#gallery" className="mt-10 inline-flex items-center gap-3 border-b border-[#29251f]/40 pb-2 text-sm font-medium">
            Explore the collection <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section id="gallery" className="mx-auto w-full max-w-7xl px-6 pb-32 sm:px-10">
        <div className="mb-12 flex items-end justify-between gap-6 border-t border-[#29251f]/15 pt-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#907b5d]">
              The collection
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              A little less perfect.
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-[#776d60] sm:block">
            Hover over each photograph to remove the vintage treatment.
          </p>
        </div>

        <div className="grid gap-x-7 gap-y-14 md:grid-cols-2">
          {photographs.map((item, index) => (
            <article key={item.number} className={index === 2 ? "md:col-span-2" : ""}>
              <RetroHoverImage
                src={item.src}
                alt={item.alt}
                aspectRatio={index === 2 ? "16 / 9" : "4 / 3"}
                borderRadius={22}
                retroIntensity={index === 1 ? 0.85 : 1}
                grain
                vignette
                duration={0.65}
                hoverScale={1.015}
                objectPosition={item.position}
                className="w-full"
              />

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8669]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                    {item.title}
                  </h3>
                </div>
                <span className="pt-1 text-sm text-[#9b8669]">/{item.number}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#29251f]/15 px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs uppercase tracking-[0.16em] text-[#776d60] sm:flex-row">
          <span>Field Notes® — Image hover study</span>
          <span>React · Motion · Tailwind CSS</span>
        </div>
      </footer>
    </main>
  );
}
