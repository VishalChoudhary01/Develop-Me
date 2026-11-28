import React from 'react'
import ScrollRetroImage from './ScrollRetroImage'
const gallery = [
  {
    number: "01",
    title: "A quieter kind of summer",
    category: "Landscape / 1978 mood",
    src: "https://images.unsplash.com/photo-1526779259212-939e64788e3c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "Golden morning light across a misty countryside landscape",
    objectPosition: "center 48%",
  },
  {
    number: "02",
    title: "Somewhere off the map",
    category: "Travel / Analog study",
    src: "https://images.unsplash.com/photo-1591779051696-1c3fa1469a79?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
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

const RetroImageScrollExample = () => {
  return (
    <main className="min-h-screen bg-[#eee9df] text-[#29251f]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 sm:px-10">
        <a href="#top" className="text-xs font-bold uppercase tracking-[0.2em]">
          Field Notes®
        </a>
        <span className="text-xs uppercase tracking-[0.18em] text-[#776d60]">
          Scroll-triggered image study
        </span>
      </header>

      <section id="top" className="mx-auto flex min-h-[78svh] w-full max-w-7xl items-center px-6 py-20 sm:px-10">
        <div className="max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#907b5d]">
            Motion experiment / 001
          </p>
          <h1 className="text-5xl font-semibold leading-[0.96] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            Images that change their character as you scroll.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#6c6257] sm:text-lg">
            Each photograph begins as a clean landscape rectangle. As it enters
            the viewport, it becomes a softer 4:3 print with restrained analog
            color, grain and vignette.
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
              A little less perfect.
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-[#776d60] sm:block">
            Scroll slowly. Each image has its own viewport trigger and transforms independently.
          </p>
        </div>

        <div className="space-y-28 sm:space-y-36">
          
{gallery.map((item, index) => (
  <article
    key={item.number}
    className="space-y-6"
  >
    <ScrollRetroImage
  src={item.src}
  alt={item.alt}
  startOffset="start end"
  endOffset="start 0.3"
  initialAspectRatio={16 / 9}
  finalAspectRatio={1}
  initialRadius={0}
  finalRadius={28}
  finalWidth={0.78}
  retroIntensity={1}
  grain
  vignette
  objectPosition={item.objectPosition}
/>

    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b8669]">
          {item.category}
        </p>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {item.title}
        </h3>
      </div>

      <span className="text-sm text-[#9b8669]">
        /{item.number}
      </span>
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
  )
}

export default RetroImageScrollExample