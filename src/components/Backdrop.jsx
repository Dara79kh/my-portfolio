import { useEffect, useRef } from "react";

const GRID = 48; // Keep in sync with .backdrop-grid

// Soft light behind the page. It eases after the mouse, and on touch screens
// travels with the scroll. Frames are only requested until it catches up.
export const Backdrop = () => {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const lens = root.querySelector(".backdrop-lens");
    const grid = root.querySelector(".backdrop-grid");
    const glows = [...root.querySelectorAll(".backdrop-glow")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let mouse = null;
    let frame = 0;
    let last = 0;
    const now = { x: innerWidth * 0.7, y: innerHeight * 0.3, scroll: scrollY };

    const goal = () => ({
      x: mouse?.x ?? innerWidth * (0.5 + 0.4 * Math.cos(scrollY / 520)),
      y: mouse?.y ?? innerHeight * (0.5 + 0.3 * Math.sin(scrollY / 390)),
      scroll: scrollY,
    });

    const paint = () => {
      const { x, y, scroll } = now;
      const drift = (scroll * 0.25) % GRID;
      lens.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      grid.style.transform = `translate3d(${-x % GRID}px, ${(-y % GRID) - drift}px, 0)`;
      glows.forEach((glow, index) => {
        const depth = index + 1;
        const side = index % 2 ? -1 : 1;
        const dx = side * (x / innerWidth - 0.5) * 70 * depth;
        const dy = Math.sin(scroll / 700 + index * 2) * innerHeight * 0.22;
        glow.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
    };

    const tick = (time) => {
      // Scaled by elapsed time, so it feels the same at 60 and 120 Hz.
      const ease = 1 - Math.exp(-Math.min(time - last, 50) / 130);
      last = time;
      const to = goal();
      let moving = false;
      for (const key in now) {
        const gap = to[key] - now[key];
        now[key] += gap * ease;
        if (Math.abs(gap) > 0.3) moving = true;
      }
      paint();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (frame || still.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onPointer = (event) => {
      if (event.pointerType === "mouse") {
        mouse = { x: event.clientX, y: event.clientY };
        wake();
      }
      const card = event.target.closest?.(".spot");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    };

    const options = { passive: true };
    paint();
    wake();
    window.addEventListener("scroll", wake, options);
    window.addEventListener("resize", wake, options);
    window.addEventListener("pointermove", onPointer, options);
    window.addEventListener("pointerdown", onPointer, options);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="backdrop">
      <span className="backdrop-glow" />
      <span className="backdrop-glow" />
      <span className="backdrop-glow" />
      <div className="backdrop-lens">
        <div className="backdrop-window">
          <div className="backdrop-grid" />
        </div>
      </div>
    </div>
  );
};
