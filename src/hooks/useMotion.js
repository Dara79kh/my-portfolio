import { useEffect } from "react";

// Drives scroll motion with IntersectionObserver, which every browser supports.
// `.reveal` / `.draw` play once when first seen; `.live` loops only on screen.
export const useMotion = () => {
  useEffect(() => {
    const once = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, boundingClientRect, target }) => {
          if (!isIntersecting && boundingClientRect.bottom > 0) return;
          target.dataset.seen = "";
          once.unobserve(target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );

    const live = new IntersectionObserver((entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        target.toggleAttribute("data-live", isIntersecting);
        if (!isIntersecting) return;
        // Loops pause off screen, so put them back on the shared clock. This
        // keeps the orbit and the layers below it in step.
        target.getAnimations({ subtree: true }).forEach((animation) => {
          if (animation.effect.getTiming().iterations === Infinity) {
            animation.currentTime = document.timeline.currentTime;
          }
        });
      }),
    );

    document
      .querySelectorAll(".reveal, .draw")
      .forEach((element) => once.observe(element));
    document
      .querySelectorAll(".live")
      .forEach((element) => live.observe(element));

    return () => {
      once.disconnect();
      live.disconnect();
    };
  }, []);
};
