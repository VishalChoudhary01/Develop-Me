"use client";

import ScrollFlipCard from "./ScrollFlipCard";

const projects = [
  {
    id: "01",
    category: "INTERACTIVE EXPERIENCE",
    title: "Motion in every detail.",
    description: "A thoughtful digital experience shaped by movement, rhythm, and clarity.",
    backTitle: "A closer look",
    details:
      "The experience combines responsive layouts, reusable components, and carefully tuned motion to make every interaction feel intentional.",
    stack: ["Next.js", "Motion", "Tailwind CSS"],
  },
  {
    id: "02",
    category: "DIGITAL PRODUCT",
    title: "Make complexity feel simple.",
    description: "A clean interface that helps people focus on what matters.",
    backTitle: "Behind the interface",
    details:
      "A component-first system keeps the product consistent while allowing the interface to adapt to different screens and user needs.",
    stack: ["React", "JavaScript", "CSS Grid"],
  },
  {
    id: "03",
    category: "CREATIVE DEVELOPMENT",
    title: "A little depth goes a long way.",
    description: "Expressive visual details built on a fast, accessible foundation.",
    backTitle: "The interaction",
    details:
      "The visual language uses depth, contrast, and subtle transitions without compromising performance or readability.",
    stack: ["Three.js", "WebGL", "Motion"],
  },
];

export default function ScrollFlipCardExample() {
  return (
    <main className="min-h-screen bg-[#0b1113] px-5 py-24 text-white sm:px-8 lg:px-12">
      <section className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.24em] text-teal-300">
            SCROLL TO REVEAL
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            A different side of every card.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/60">
            Each card flips independently when it enters the viewport. After the
            back face appears, a soft diagonal reflection travels from the top-left.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ScrollFlipCard
              key={project.id}
              threshold={0.25}
              duration={3.05 + index * 0.05}
              shineDuration={0.95}
              className="rounded-2xl"
              frontClassName="rounded-2xl border border-white/10 bg-gradient-to-br from-[#1d3538] via-[#142326] to-[#101719] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.24)]"
              backClassName="rounded-2xl border border-teal-200/15 bg-gradient-to-br from-[#25464a] via-[#172c30] to-[#111b1e] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.30)]"
              frontContent={
                <div className="flex min-h-[330px] flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-teal-200/75">
                      FRONT
                    </span>
                    <span className="font-mono text-sm text-white/40">
                      {project.id}
                    </span>
                  </div>

                  <div className="my-auto py-12">
                    <div className="mb-6 h-px w-12 bg-teal-300/70" />
                    <h2 className="max-w-[15ch] text-3xl font-medium leading-tight tracking-tight">
                      {project.title}
                    </h2>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/45">
                    <span>SCROLL TO DISCOVER</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                </div>
              }
              backContent={
                <div className="relative z-10 flex min-h-[330px] flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-teal-200/75">
                      BACK
                    </span>
                    <span className="font-mono text-sm text-white/40">
                      {project.id}
                    </span>
                  </div>

                  <div className="my-auto py-10">
                    <h2 className="text-2xl font-medium tracking-tight">
                      {project.backTitle}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-white/70">
                      {project.details}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white/75"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-5 text-xs tracking-[0.16em] text-teal-100/65">
                    THE DETAILS MATTER
                  </div>
                </div>
              }
            />
          ))}
        </div>
      </section>
    </main>
  );
}
