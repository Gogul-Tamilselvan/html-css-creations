/* BI3 Wellness Spa — booking modal */

import { BI3, initForm } from "./main.js";

const modal = document.querySelector("[data-booking-modal]");
const form = document.querySelector("[data-booking-form]");
let lastFocused = null;

function openBooking(preset) {
  if (!modal) return;
  lastFocused = document.activeElement;
  if (preset) {
    const select = modal.querySelector('select[name="service"]');
    if (select && Array.from(select.options).some((o) => o.value === preset)) {
      select.value = preset;
    }
  }
  modal.classList.add("is-open");
  document.body.classList.add("no-scroll");
  modal.querySelector("input, select")?.focus();
}

function closeBooking() {
  if (!modal) return;
  modal.classList.remove("is-open");
  document.body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-book]");
  if (trigger) {
    event.preventDefault();
    openBooking(trigger.dataset.book);
    return;
  }
  if (modal && modal.classList.contains("is-open") && event.target.closest("[data-close-booking]")) {
    closeBooking();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("is-open")) closeBooking();
  if (event.key !== "Tab" || !modal?.classList.contains("is-open")) return;
  const focusables = modal.querySelectorAll(
    'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
  );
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

initForm(form, (data, el) => {
  const summary = [
    "New appointment request — BI3 Wellness Spa",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Treatment: ${data.get("service")}`,
    `Preferred date: ${data.get("date")}`,
    `Preferred time: ${data.get("time")}`,
    data.get("message") ? `Notes: ${data.get("message")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const note = el.querySelector("[data-form-success]");
  if (note) {
    note.hidden = false;
    note.textContent =
      "Your request is ready. Send it on WhatsApp or call the spa and our team will confirm your slot.";
  }

  const wa = el.querySelector("[data-whatsapp-send]");
  if (wa) {
    wa.hidden = false;
    wa.href = `${BI3.whatsappHref}?text=${encodeURIComponent(summary)}`;
  }
});
