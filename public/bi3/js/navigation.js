/* BI3 Wellness Spa — header + mobile navigation */

const header = document.querySelector("[data-header]");
const burger = document.querySelector("[data-burger]");
const menu = document.querySelector("[data-mobile-menu]");

function onScroll() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeMenu() {
  if (!menu || !burger) return;
  menu.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

function openMenu() {
  if (!menu || !burger) return;
  menu.classList.add("is-open");
  burger.setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll");
  menu.querySelector("a")?.focus();
}

if (burger) {
  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });
}

if (menu) {
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  /* Focus trap while the overlay is open */
  document.addEventListener("keydown", (event) => {
    if (!menu.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeMenu();
      burger?.focus();
      return;
    }
    if (event.key !== "Tab") return;
    const focusables = menu.querySelectorAll("a, button");
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 992) closeMenu();
});
onScroll();
