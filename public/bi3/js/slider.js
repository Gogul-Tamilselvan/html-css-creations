/* BI3 Wellness Spa — drag/swipe rails for gallery + testimonials */

function makeDraggable(rail) {
  let down = false;
  let startX = 0;
  let startScroll = 0;

  rail.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    down = true;
    startX = event.clientX;
    startScroll = rail.scrollLeft;
    rail.classList.add("is-dragging");
  });

  rail.addEventListener("pointermove", (event) => {
    if (!down) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 4) rail.setPointerCapture(event.pointerId);
    rail.scrollLeft = startScroll - delta;
  });

  const release = () => {
    down = false;
    rail.classList.remove("is-dragging");
  };

  rail.addEventListener("pointerup", release);
  rail.addEventListener("pointercancel", release);
  rail.addEventListener("pointerleave", release);
}

function wireControls(rail) {
  const group = rail.closest("[data-rail-group]");
  if (!group) return;
  group.querySelectorAll("[data-rail-prev], [data-rail-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const step = rail.clientWidth * 0.8;
      rail.scrollBy({
        left: button.hasAttribute("data-rail-next") ? step : -step,
        behavior: "smooth",
      });
    });
  });
}

document.querySelectorAll("[data-rail]").forEach((rail) => {
  makeDraggable(rail);
  wireControls(rail);

  rail.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") rail.scrollBy({ left: 320, behavior: "smooth" });
    if (event.key === "ArrowLeft") rail.scrollBy({ left: -320, behavior: "smooth" });
  });
});
