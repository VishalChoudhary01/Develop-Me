import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Matter from "matter-js";
import SectionTitle from "../common/SectionTitle";
import Mark from "../common/Mark";

const { Engine, Runner, Bodies, Body, Composite, Constraint, Events, Sleeping } = Matter;

const WORLD_H = 2400; // design units above the floor — always taller than the section
const WALL = 200;

// cx = centre x inside the pile frame, dy = centre height ABOVE the floor, angle in degrees (clockwise +)
const DESKTOP = {
  key: "desktop",
  W: 1440, // width of the Figma frame the pile was measured in
  maxK: 1,
  flow: 283, // room the pile occupies in the page flow (Figma: paragraph -> next section)
  badges: [
    {
      id: "aww",
      label: "awwwards",
      w: 268,
      h: 90,
      cx: 610,
      dy: 136,
      angle: 11.5,
      dark: true,
      fs: 22,
    },
    { id: "cssw", label: "CSSWINNER", w: 276, h: 90, cx: 519, dy: 45, angle: 0, fs: 24 },
    { id: "fb", label: "facebook", w: 276, h: 90, cx: 1040, dy: 166, angle: 0, fs: 30 },
    { id: "tw", label: "thoughtworks", w: 292, h: 90, cx: 847, dy: 61, angle: -8.6, fs: 22 },
    { id: "ad", label: "Autodesk", w: 276, h: 90, cx: 1123, dy: 45, angle: 0, fs: 20 },
    {
      id: "cda",
      label: "CSS Design Awards",
      w: 276,
      h: 90,
      cx: 1306,
      dy: 110,
      angle: 16.6,
      fs: 18,
    },
  ],
};

const COMPACT = {
  key: "compact",
  W: 390,
  maxK: 1.5,
  flow: 215,
  badges: [
    {
      id: "aww",
      label: "awwwards",
      w: 160,
      h: 54,
      cx: 108,
      dy: 152,
      angle: 10,
      dark: true,
      fs: 14,
    },
    { id: "cssw", label: "CSSWINNER", w: 170, h: 54, cx: 98, dy: 27, angle: 0, fs: 15 },
    { id: "fb", label: "facebook", w: 170, h: 54, cx: 292, dy: 84, angle: 3, fs: 19 },
    { id: "tw", label: "thoughtworks", w: 180, h: 54, cx: 100, dy: 85, angle: -6, fs: 14 },
    { id: "ad", label: "Autodesk", w: 170, h: 54, cx: 285, dy: 27, angle: 0, fs: 13 },
    { id: "cda", label: "CSS Design Awards", w: 176, h: 54, cx: 280, dy: 160, angle: 12, fs: 12 },
  ],
};

const BadgeContent = ({ id }) => {
  switch (id) {
    case "aww":
      return <span className="font-sporting font-bold tracking-[0.02em]">awwwards.</span>;
    case "cssw":
      return <span className="font-brand tracking-[0.04em]">CSSWINNER</span>;
    case "tw":
      return (
        <span className="font-sporting font-bold tracking-[-0.02em] italic">/thoughtworks</span>
      );
    case "fb":
      return <span className="font-brand">facebook</span>;
    case "ad":
      return (
        <>
          <svg
            viewBox="0 0 24 16"
            fill="currentColor"
            className="h-[0.9em] w-[1.3em]"
            aria-hidden="true"
          >
            <path d="M0 16L17 0l7 16h-8l-4-8-4 8z" />
          </svg>
          <span className="font-sporting font-bold tracking-[-0.01em]">AUTODESK</span>
        </>
      );
    case "cda":
      return (
        <>
          <svg
            viewBox="0 0 20 28"
            fill="currentColor"
            className="h-[1.4em] w-[1em]"
            aria-hidden="true"
          >
            <path d="M6 0h14l-2.5 7H3.5L2 11h18l-4 17H0l3-8h12l1-3H2z" />
          </svg>
          <span className="font-brand tracking-[-0.02em]">
            CSS<span className="font-sporting font-bold">Design</span>Awards
          </span>
        </>
      );
    default:
      return null;
  }
};

const HeadMark = ({ children, delay, nudge }) => (
  <span className={`relative inline-flex align-top ${nudge}`}>
    <Mark delay={delay}>{children}</Mark>
  </span>
);

const FeatureSection = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const pillRefs = useRef({});
  const physics = useRef({});
  const geo = useRef({ k: 1, w: 1440, h: 900, floorGap: 0 });
  const drag = useRef(null);
  const zTop = useRef(10);

  const [mode, setMode] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 1024 ? "compact" : "desktop",
  );
  const [box, setBox] = useState({ w: 1440, h: 900 }); // real section size in px
  const layout = mode === "desktop" ? DESKTOP : COMPACT;
  const isDesktop = mode === "desktop";

  // scale (design units -> px) and the gap between the pile floor and the section bottom
  const padX = isDesktop ? 0 : box.w >= 640 ? 32 : 20;
  const floorGap = isDesktop ? 0 : 40;
  const k = Math.min(layout.maxK, Math.max(0.2, (box.w - padX * 2) / layout.W));
  const worldW = box.w / k;
  geo.current = { k, w: box.w, h: box.h, floorGap };

  /* desktop / compact switch at 1024px */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setMode(mq.matches ? "desktop" : "compact");
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* measure the whole section — the physics world is as big as the section */
  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const measure = () => {
      const next = { w: el.clientWidth, h: el.clientHeight };
      setBox((prev) => (prev.w === next.w && prev.h === next.h ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* physics world — rebuilt only when switching desktop <-> compact */
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const { badges } = layout;

    const engine = Engine.create({ enableSleeping: true });
    engine.gravity.y = 1;

    const bodies = {};
    badges.forEach((b) => {
      const body = Bodies.rectangle(0, 0, b.w, b.h, {
        angle: (b.angle * Math.PI) / 180,
        chamfer: { radius: b.h / 2 },
        restitution: 0.35,
        friction: 0.4,
        frictionAir: 0.012,
        density: 0.002,
      });
      Body.setStatic(body, true); // parked until the drop
      bodies[b.id] = body;
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const order = [...badges].sort((a, b) => a.dy - b.dy); // lowest pills fall first
    const jitter = {};
    badges.forEach((b) => (jitter[b.id] = (Math.random() - 0.5) * 50));
    const rows = layout.key === "desktop" ? 2 : 3; // parked pills never overlap each other
    const rowGap = badges[0].h + 50;
    const timers = [];

    // floor is fixed; ceiling + right wall are moved by fit() to follow the real section size
    const walls = {
      floor: Bodies.rectangle(0, WORLD_H + WALL / 2, 40000, WALL, { isStatic: true }),
      ceiling: Bodies.rectangle(0, 0, 40000, WALL, { isStatic: true }),
      left: Bodies.rectangle(-WALL / 2, WORLD_H / 2, WALL, WORLD_H * 2, { isStatic: true }),
      right: Bodies.rectangle(0, WORLD_H / 2, WALL, WORLD_H * 2, { isStatic: true }),
    };
    Composite.add(engine.world, [...Object.values(bodies), ...Object.values(walls)]);

    const sync = () => {
      badges.forEach((b) => {
        const el = pillRefs.current[b.id];
        const body = bodies[b.id];
        if (!el) return;
        el.style.transform = `translate(${body.position.x - b.w / 2}px, ${body.position.y - b.h / 2}px) rotate(${body.angle}rad)`;
      });
    };

    let awake = false;
    let dropped = false;
    let ceilingOn = reduced; // the ceiling is off while pills fall in from above
    const fit = () => {
      const { k: kk, w, h, floorGap: gap } = geo.current;
      const Wd = w / kk;
      const topDesign = (h - gap) / kk; // section top, measured up from the floor
      const topY = WORLD_H - topDesign;
      const ox = (Wd - layout.W) / 2; // pile stays centred in the (possibly wider) world
      Body.setPosition(walls.right, { x: Wd + WALL / 2, y: WORLD_H / 2 });
      Body.setPosition(walls.ceiling, { x: Wd / 2, y: ceilingOn ? topY - WALL / 2 : -100000 });
      if (!awake) {
        badges.forEach((b) =>
          Body.setPosition(
            bodies[b.id],
            reduced
              ? { x: b.cx + ox, y: WORLD_H - b.dy } // exact Figma pile
              : {
                  // parked above the section, spread over the pile width in separate lanes
                  x: ox + (layout.W * (order.indexOf(b) + 0.5)) / badges.length + jitter[b.id],
                  y: topY - 180 - (order.indexOf(b) % rows) * rowGap,
                },
          ),
        );
      }
      sync();
    };
    fit();

    // release the pills one after another so they rain into the pile
    const drop = () => {
      if (dropped) return;
      dropped = true;
      awake = true;
      if (reduced) {
        Object.values(bodies).forEach((body) => {
          Body.setStatic(body, false);
          body.sleepCounter = 0;
          Sleeping.set(body, false);
        });
        return;
      }
      order.forEach((b, i) => {
        timers.push(
          setTimeout(
            () => {
              const body = bodies[b.id];
              Body.setStatic(body, false);
              // a parked (static) body is put to sleep by the engine — wake it or it never falls
              body.sleepCounter = 0;
              Sleeping.set(body, false);
              Body.setAngle(body, ((b.angle + (Math.random() * 40 - 20)) * Math.PI) / 180);
              Body.setVelocity(body, { x: (Math.random() - 0.5) * 4, y: 2 });
              Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
            },
            250 + i * 170,
          ),
        );
      });
      // failsafe: switch the ceiling on even if a pill never reports as "inside"
      timers.push(
        setTimeout(() => {
          ceilingOn = true;
          fit();
        }, 6000),
      );
    };

    const afterUpdate = () => {
      // a body held still by the pointer must never fall asleep mid-drag (that caused stutter)
      if (drag.current) Sleeping.set(bodies[drag.current.id], false);
      // ceiling goes live once every pill has fallen inside the section
      if (dropped && !ceilingOn) {
        const { k: kk, h, floorGap: gap } = geo.current;
        const topY = WORLD_H - (h - gap) / kk;
        if (Object.values(bodies).every((b) => !b.isStatic && b.bounds.min.y > topY)) {
          ceilingOn = true;
          fit();
        }
      }
      // safety net: a pill that ever leaves the section is put back inside it
      if (awake) {
        const { k: kk, w, h, floorGap: gap } = geo.current;
        const Wd = w / kk;
        const topY = WORLD_H - (h - gap) / kk;
        Object.entries(bodies).forEach(([id, body]) => {
          if (body.isStatic || drag.current?.id === id) return;
          const { x, y } = body.position;
          const out = x < -40 || x > Wd + 40 || y > WORLD_H + 80 || (ceilingOn && y < topY - 120);
          if (out) {
            Body.setPosition(body, { x: Wd / 2, y: topY + 160 });
            Body.setVelocity(body, { x: 0, y: 0 });
            Body.setAngularVelocity(body, 0);
          }
        });
      }
      sync();
    };
    Events.on(engine, "afterUpdate", afterUpdate);

    const runner = Runner.create();
    Runner.run(runner, engine);

    // pause the simulation while the section is off-screen
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) Runner.run(runner, engine);
      else Runner.stop(runner);
    });
    io.observe(stage);

    // start the rain the first time the section is on screen
    const dropIO = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduced) drop(); // reduced motion: the pile stays frozen until a pill is grabbed
          dropIO.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    if (sectionRef.current) dropIO.observe(sectionRef.current);

    physics.current = { engine, bodies, activate: drop, fit };

    return () => {
      timers.forEach(clearTimeout);
      dropIO.disconnect();
      io.disconnect();
      Events.off(engine, "afterUpdate", afterUpdate);
      Runner.stop(runner);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      physics.current = {};
      drag.current = null;
    };
  }, [layout]);

  /* keep walls / frozen pile in step with the real section size */
  useLayoutEffect(() => {
    physics.current.fit?.();
  }, [k, box.w, box.h, layout]);

  /* ---------- pointer dragging (spring constraint) ---------- */
  const toDesign = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    const s = geo.current.k;
    return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s };
  };

  const onPointerDown = (e, id) => {
    const ph = physics.current;
    if (!ph.engine || drag.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    ph.activate();

    const body = ph.bodies[id];
    Sleeping.set(body, false);
    const p = toDesign(e);
    const c = Constraint.create({
      pointA: { x: p.x, y: p.y },
      bodyB: body,
      pointB: { x: p.x - body.position.x, y: p.y - body.position.y },
      stiffness: 0.2,
      damping: 0.1,
      length: 0.01,
    });
    c.angleB = body.angle;
    Composite.add(ph.engine.world, c);
    drag.current = { c, id, pointerId: e.pointerId };
    e.currentTarget.style.zIndex = String(++zTop.current);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const p = toDesign(e);
    d.c.pointA.x = p.x;
    d.c.pointA.y = p.y;
  };

  const endDrag = (e) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if (physics.current.engine) Composite.remove(physics.current.engine.world, d.c);
    drag.current = null;
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-paper relative isolate w-full overflow-hidden bg-[url('../images/background/featured_gradient.svg')] bg-cover bg-center bg-no-repeat"
    >
      {/* ============ LAYER 1 (back) — physics stage, as big as the whole section ============ */}
      <div
        className="pointer-events-none absolute inset-x-0 z-0 select-none"
        style={{ bottom: floorGap, height: WORLD_H * k }}
        aria-hidden="true"
      >
        <div
          ref={stageRef}
          className="absolute top-0 left-0 origin-top-left"
          style={{ width: worldW, height: WORLD_H, transform: `scale(${k})` }}
        >
          {isDesktop && (
            <p
              className="font-sporting text-ink absolute bottom-[66px] m-0 text-[26px] leading-[41px] font-bold uppercase"
              style={{ left: (worldW - layout.W) / 2 + 105 }}
            >
              Previously
              <br />
              worked on
            </p>
          )}

          {layout.badges.map((b) => (
            <div
              key={b.id}
              ref={(el) => (pillRefs.current[b.id] = el)}
              onPointerDown={(e) => onPointerDown(e, b.id)}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onLostPointerCapture={endDrag}
              style={{
                width: b.w,
                height: b.h,
                fontSize: b.fs,

                backgroundImage: `linear-gradient(to top, var(--lime-pill) 50%, transparent 50%)`,
                backgroundSize: "100% 200%",
              }}
              className={`group border-ink pointer-events-auto absolute top-0 left-0 flex cursor-grab touch-none items-center justify-center rounded-full border-2 bg-[position:0_0] whitespace-nowrap transition-[background-position] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform select-none hover:bg-[position:0_100%] active:cursor-grabbing active:bg-[position:0_100%] ${
                b.dark ? "bg-ink" : "bg-paper"
              }`}
            >
              <span
                className={`relative z-10 flex items-center gap-[0.3em] leading-none transition-colors duration-300 group-hover:delay-100 ${
                  b.dark ? "text-paper group-hover:text-ink group-active:text-ink" : "text-ink"
                }`}
              >
                <BadgeContent id={b.id} />
              </span>
            </div>
          ))}
        </div>
      </div>

      <ul className="sr-only">
        {layout.badges.map((b) => (
          <li key={b.id}>{b.label}</li>
        ))}
      </ul>

      {/* ============ LAYER 2 (front) — page content, click-through ============ */}
      <div className="pointer-events-none z-10 pt-16 outline md:pt-20 xl:pt-[130px]">
        {/* About pill (right-aligned to the heading box on desktop) */}
        <div className="max-w-heading-box xl:max-w-heading-box mx-auto flex w-full justify-end px-5 sm:px-8 lg:max-w-[880px] lg:px-0">
          <SectionTitle title="About" tone="dark" />
        </div>

        {/* heading */}
        <h2 className="max-w-heading-box font-sporting text-ink text-[length:var(--text-section-heading-mobile)] leading-[var(--text-section-heading-mobile--line-height)] md:text-[length:var(--text-section-heading-tablet)] md:leading-[var(--text-section-heading-tablet--line-height)] xl:text-hero mx-auto mt-6 w-full px-5 text-center font-bold tracking-[-0.03em] sm:px-8 md:w-max md:max-w-none md:px-0 md:whitespace-nowrap lg:mt-8 xl:leading-[1.615] xl:mt-[32px]">
          <span className="block">
            I’ve been{" "}
            <HeadMark delay={0.58} nudge="top-[0.04em]">
              Developing
            </HeadMark>
          </span>
          <span className="block">
            Websites since{" "}
            <HeadMark delay={0.75} nudge="-top-[0.026em]">
              2023
            </HeadMark>
          </span>
        </h2>

        {/* paragraph */}
        <p className="font-brand text-ink text-body-mobile md:text-body-tablet xl:text-body mx-auto mt-4 max-w-[960px] px-5 text-center sm:px-8 lg:mt-[12px] lg:px-0 xl:leading-[30px] xl:translate-x-[12px]">
          We start every new client interaction with an in-depth discovery call where we get
          <br className="hidden lg:block" /> to know each other and recommend the best course of
          action.
        </p>

        {/* compact only: label sits in the flow, above the pile */}
        {!isDesktop && (
          <p className="font-sporting text-ink m-0 mt-12 px-5 text-[20px] leading-[30px] font-bold uppercase sm:px-8 md:text-[22px] md:leading-[34px]">
            Previously
            <br />
            worked on
          </p>
        )}

        {/* Spacer = the room the pile occupies, so the section keeps its Figma height */}
        <div aria-hidden="true" style={{ height: layout.flow * k }} />
      </div>
    </section>
  );
};

export default FeatureSection;
