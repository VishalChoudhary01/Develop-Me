
import MorphingNavigation from "./MorphingNavigation";

const navigationItems = [
  {
    id: "home",
    label: "Home",
    href: "#home",
    description: "Back to the beginning",
  },
  {
    id: "work",
    label: "Work",
    href: "#work",
    description: "Selected projects and experiments",
  },
  {
    id: "about",
    label: "About",
    href: "#about",
    description: "Learn more about the studio",
  },
  {
    id: "services",
    label: "Services",
    href: "#services",
    description: "What we create and deliver",
  },
];

export default function MorphingNavigationExample() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">

      {/* NAVIGATION */}

      <MorphingNavigation
        items={navigationItems}
        brand="MONO STUDIO"
        brandMark="M"
        brandHref="#home"
        defaultActiveId="home"
        cta={{
          label: "Let's talk",
          href: "#contact",
        }}
        sticky
      />

      {/* HERO */}

      <section
        id="home"
        className="
          grid min-h-[85svh]
          place-items-center px-6
          text-center
        "
      >
        <div className="mx-auto max-w-5xl">
          <p className="
            mb-6 text-xs uppercase
            tracking-[0.3em] text-white/40
          ">
            Creative development / 2026
          </p>

          <h1 className="
            text-5xl font-semibold
            leading-[0.95] tracking-tight
            sm:text-7xl lg:text-8xl
          ">
            Navigation with
            <span className="block text-white/35">
              a little motion.
            </span>
          </h1>

          <p className="
            mx-auto mt-7 max-w-xl
            text-sm leading-7 text-white/45
            sm:text-base
          ">
            A modern navigation experience with a
            morphing active state and responsive mobile menu.
          </p>
        </div>
      </section>

      {/* SECTIONS */}

      <section
        id="work"
        className="
          grid min-h-screen place-items-center
          border-t border-white/10 px-6
        "
      >
        <h2 className="text-5xl font-semibold sm:text-7xl">
          Selected Work
        </h2>
      </section>

      <section
        id="about"
        className="
          grid min-h-screen place-items-center
          border-t border-white/10 px-6
        "
      >
        <h2 className="text-5xl font-semibold sm:text-7xl">
          About Us
        </h2>
      </section>

      <section
        id="services"
        className="
          grid min-h-screen place-items-center
          border-t border-white/10 px-6
        "
      >
        <h2 className="text-5xl font-semibold sm:text-7xl">
          Our Services
        </h2>
      </section>

      <section
        id="contact"
        className="
          grid min-h-screen place-items-center
          border-t border-white/10 px-6
        "
      >
        <h2 className="text-5xl font-semibold sm:text-7xl">
          Let's Talk
        </h2>
      </section>

    </main>
  );
}
