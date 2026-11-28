
import ScrollScrubbedVideo from "./ScrollScrubbedVideo";

const chapters = [
  {
    number: "01",
    eyebrow: "The beginning",
    title: "A different perspective.",
    description:
      "The visual journey begins. Scroll down to move through the video timeline and explore each chapter.",
    detail: "Explore the details",
  },
  {
    number: "02",
    eyebrow: "The experience",
    title: "Every moment has a story.",
    description:
      "The video responds directly to your scroll position. Move forward to reveal the next moment, or scroll backward to revisit the previous frame.",
    detail: "Discover the experience",
  },
  {
    number: "03",
    eyebrow: "The details",
    title: "Designed around motion.",
    description:
      "The sticky video stays in view while the supporting content moves independently alongside it.",
    detail: "See what's possible",
  },
  {
    number: "04",
    eyebrow: "The conclusion",
    title: "You control the story.",
    description:
      "The final chapter brings the video sequence to its ending as you reach the bottom of the content.",
    detail: "End of sequence",
  },
];

export default function ScrollScrubbedExample() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">

      {/* INTRO */}

      <section className="grid min-h-screen place-items-center px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/50">
            Scroll interaction / 01
          </p>

          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
            Scroll-scrubbed
            <span className="block text-white/40">
              video experience.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
            A cinematic video experience with a fixed
            visual on the left and scrolling storytelling
            on the right.
          </p>

          <div className="mt-10 animate-bounce text-sm text-white/50">
            ↓ Scroll to explore
          </div>
        </div>
      </section>

      {/* VIDEO + CHAPTERS */}

      <ScrollScrubbedVideo
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        startTime={0}
        fit="cover"
        preload="auto"
        muted
        decorative
        showProgress
        showGradient
      >
        {chapters.map((chapter) => (
          <article
            key={chapter.number}
            className="
              flex min-h-[80svh] flex-col
              justify-center
              border-b border-white/10
              px-7 py-16
              sm:px-12
              md:min-h-[100svh] md:px-14
              lg:px-16
            "
          >
            <div className="mb-12 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.25em] text-white/40">
                Chapter {chapter.number}
              </span>

              <span className="h-px w-16 bg-white/30" />
            </div>

            <div className="max-w-xl">
              <p className="mb-5 text-xs uppercase tracking-[0.25em] text-white/40">
                {chapter.eyebrow}
              </p>

              <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {chapter.title}
              </h2>

              <p className="mt-7 max-w-md text-sm leading-7 text-white/50 sm:text-base">
                {chapter.description}
              </p>

              <div className="mt-10 inline-flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-white/80">
                <span>{chapter.detail}</span>
                <span aria-hidden="true">↗</span>
              </div>
            </div>

            <div className="mt-16 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />

              <span className="text-xs text-white/35">
                Scroll to continue
              </span>
            </div>
          </article>
        ))}
      </ScrollScrubbedVideo>

      {/* OUTRO */}

      <section className="grid min-h-screen place-items-center px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/40">
            End of sequence
          </p>

          <h2 className="text-4xl font-semibold sm:text-6xl">
            That's the interaction.
          </h2>

          <p className="mt-6 text-white/50">
            One sticky video. Multiple scrolling chapters.
            One connected timeline.
          </p>
        </div>
      </section>

    </main>
  );
}
    