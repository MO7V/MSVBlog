import gsap from "gsap";

const root = document.documentElement;
const strokes = gsap.utils.toArray("[data-stroke]");
const dot = document.querySelector("[data-dot]");
const reveal = document.querySelector("[data-reveal]");

// Must match the hidden start state in layouts/404.html.
const HIDDEN_OFFSET = 1.05;

// Tests wait for this attribute instead of guessing animation timing.
const markDone = () => root.setAttribute("data-anim-404", "done");

if (strokes.length === 3 && dot && reveal) {
  const mm = gsap.matchMedia();

  // Reduced motion: nothing animates, the finished artwork is already visible.
  mm.add("(prefers-reduced-motion: reduce)", markDone);

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const [left, ring, right] = strokes;

    // The dot's float runs along the ring's gap: mostly in and out of the ring,
    // with a small sway along it so the path is a slow figure of eight.
    const angle = (35 * Math.PI) / 180; // the gap sits at -35 degrees on the ring
    const outward = { x: Math.cos(angle), y: -Math.sin(angle) };
    const along = { x: Math.sin(angle), y: Math.cos(angle) };
    const REACH = 11; // travel in and out of the ring, in SVG units
    const SWAY = 4; // travel along the ring; small enough to stay clear of its ends

    const drift = { phase: 0, amp: 0 };
    const setX = gsap.quickSetter(dot, "x");
    const setY = gsap.quickSetter(dot, "y");

    const float = gsap.to(drift, {
      phase: Math.PI * 2,
      duration: 7,
      ease: "none", // a steady phase makes the sine motion perfectly smooth
      repeat: -1,
      paused: true,
      onUpdate: () => {
        const r = Math.sin(drift.phase) * REACH * drift.amp;
        const s = Math.sin(drift.phase * 2) * SWAY * drift.amp;
        setX(r * outward.x + s * along.x);
        setY(r * outward.y + s * along.y);
      },
    });

    // The float eases in, so it starts without any sudden jump in speed.
    const ramp = gsap.to(drift, { amp: 1, duration: 2.5, ease: "sine.inOut", paused: true });

    // One orchestrated moment: the pen draws 4, 0, 4, then the dot lands in the gap.
    const draw = { strokeDashoffset: 0, ease: "power2.inOut" };
    const tl = gsap.timeline({ onComplete: markDone });

    tl.fromTo(left, { strokeDashoffset: HIDDEN_OFFSET }, { ...draw, duration: 0.7 }, 0)
      .fromTo(ring, { strokeDashoffset: HIDDEN_OFFSET }, { ...draw, duration: 1 }, "-=0.25")
      .addLabel("ringEnd")
      .fromTo(right, { strokeDashoffset: HIDDEN_OFFSET }, { ...draw, duration: 0.7 }, "ringEnd-=0.25")
      .fromTo(
        dot,
        { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" },
        { opacity: 1, scale: 1, duration: 0.9, ease: "back.out(1.4)" },
        "ringEnd+=0.2"
      )
      .fromTo(
        reveal,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power1.out" },
        "ringEnd+=0.45"
      )
      .add(() => {
        float.play();
        ramp.play();
      }, "ringEnd+=1.05");

    // If the visitor switches to reduced motion later, put the dot back in its gap.
    return () => gsap.set(dot, { clearProps: "all" });
  });
}
