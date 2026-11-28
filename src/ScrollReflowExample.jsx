import ScrollReflowSection from "./ScrollReflowSection";

export default function ScrollReflowExample() {
  return (
    <main className="bg-[#080d10] text-white">
      <section className="flex min-h-[75svh] items-center px-6 py-24">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-teal-300">
            Scroll interaction / 01
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-8xl">
            Content that makes room for what comes next.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
            Scroll down to watch the full-width story reorganize into a balanced
            two-column composition.
          </p>
        </div>
      </section>

      <ScrollReflowSection
        scrollLength={1.9}
        reflowAt={0.3}
        className="bg-[#0d171b]"
        stageClassName="py-10 sm:py-16"
        gridClassName="gap-3 md:gap-5 lg:gap-7"
        firstClassName="min-h-[20rem]"
        secondClassName="min-h-[18rem]"
        firstContent={
          <div className="flex h-full min-h-[20rem] flex-col justify-between rounded-[1.5rem] bg-[#15363a] p-7 sm:p-10 lg:p-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-200/80">
                The first frame
              </span>
              <h2 className="mt-8 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-7xl">
                One idea. The entire canvas.
              </h2>
            </div>
            <div className="mt-12 flex items-end justify-between gap-6">
              <p className="max-w-md text-sm leading-6 text-white/65 sm:text-base">
                The opening content begins with the full available width. As you
                scroll, it gives up space to reveal the next part of the story.
              </p>
              <span className="hidden text-4xl text-teal-200 sm:block">01</span>
            </div>
          </div>
        }
        secondContent={
          <div className="flex h-full min-h-[18rem] flex-col justify-between rounded-[1.5rem] border border-white/10 bg-[#172328] p-7 sm:p-10 lg:p-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-200/80">
                The second frame
              </span>
              <h3 className="mt-8 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                The next chapter finds its place beside it.
              </h3>
            </div>
            <div className="mt-10">
              <div className="mb-4 h-px w-full bg-white/15" />
              <p className="text-sm leading-6 text-white/60">
                This block starts underneath the first. When the layout changes,
                CSS Grid gives it the right-hand column and Motion animates the
                real layout transition.
              </p>
              <span className="mt-8 block text-4xl text-teal-200">02</span>
            </div>
          </div>
        }
      />

      <section className="flex min-h-[75svh] items-center px-6 py-24">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-teal-300">
            After the transition
          </p>
          <h2 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-8xl">
            Keep the story moving.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
            The reflow section returns to normal document flow after its scroll
            runway, and the page continues naturally.
          </p>
        </div>
      </section>
    </main>
  );
}
