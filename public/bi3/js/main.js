/* BI3 Wellness Spa — shared constants + page behaviour
   ------------------------------------------------------------------
   EDIT YOUR REAL BUSINESS DETAILS HERE. Every placeholder on the site
   is rendered from this object, so one change updates every page.
   ------------------------------------------------------------------ */

export const BI3 = {
  phone: "[ADD BI3 PHONE]",
  phoneHref: "tel:+910000000000", // replace with the real number
  whatsapp: "[ADD BI3 WHATSAPP]",
  whatsappHref: "https://wa.me/910000000000", // replace with the real number
  email: "[ADD BI3 EMAIL]",
  address: "[ADD BI3 ADDRESS]",
  hours: "[ADD OPENING HOURS]",
  mapEmbed: "", // paste a Google Maps embed URL to activate the map
};

/* Fill any element marked with data-bi3="key" */
function hydrateBrandDetails() {
  document.querySelectorAll("[data-bi3]").forEach((el) => {
    const key = el.getAttribute("data-bi3");
    const value = BI3[key];
    if (!value) return;
    if (el.tagName === "A" && BI3[key + "Href"]) {
      el.setAttribute("href", BI3[key + "Href"]);
    }
    if (el.dataset.bi3Attr) {
      el.setAttribute(el.dataset.bi3Attr, value);
    } else {
      el.textContent = value;
    }
    el.classList.remove("placeholder");
  });

  document.querySelectorAll("[data-bi3-href]").forEach((el) => {
    const key = el.getAttribute("data-bi3-href");
    if (BI3[key]) el.setAttribute("href", BI3[key]);
  });

  const map = document.querySelector("[data-map]");
  if (map && BI3.mapEmbed) {
    map.innerHTML = `<iframe src="${BI3.mapEmbed}" loading="lazy" title="BI3 Wellness Spa location" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  }
}

/* Services filtering ------------------------------------------------ */
function initFilters() {
  const bar = document.querySelector("[data-filters]");
  if (!bar) return;
  const items = Array.from(document.querySelectorAll("[data-category]"));

  bar.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    const filter = button.dataset.filter;

    bar.querySelectorAll("button").forEach((b) => {
      const active = b === button;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    items.forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.hidden = !show;
    });
  });
}

/* Service detail modal ---------------------------------------------- */
function initServiceModal() {
  const modal = document.querySelector("[data-service-modal]");
  if (!modal) return;
  const title = modal.querySelector("[data-service-title]");
  const body = modal.querySelector("[data-service-body]");
  const image = modal.querySelector("[data-service-image]");
  let lastFocused = null;

  const open = (card) => {
    lastFocused = document.activeElement;
    title.textContent = card.dataset.title || "";
    body.innerHTML = card.dataset.detail || "";
    if (image && card.dataset.image) {
      image.src = card.dataset.image;
      image.alt = card.dataset.title || "";
    }
    modal.classList.add("is-open");
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal__close").focus();
  };

  const close = () => {
    modal.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (lastFocused) lastFocused.focus();
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-service-open]");
    if (trigger) {
      event.preventDefault();
      open(trigger.closest("[data-service-card]") || trigger);
      return;
    }
    if (event.target.closest("[data-close-modal]") && event.target.closest("[data-service-modal]")) {
      close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) close();
  });
}

/* Generic form validation ------------------------------------------- */
function validateField(field) {
  const input = field.querySelector("input, select, textarea");
  const error = field.querySelector(".error");
  if (!input || !input.required) return true;

  let message = "";
  const value = input.value.trim();

  if (!value) {
    message = "This field is required.";
  } else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    message = "Enter a valid email address.";
  } else if (input.type === "tel" && !/^[+\d][\d\s-]{7,}$/.test(value)) {
    message = "Enter a valid phone number.";
  }

  field.classList.toggle("has-error", Boolean(message));
  if (error) error.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
  return !message;
}

export function initForm(form, onValid) {
  if (!form) return;
  const fields = Array.from(form.querySelectorAll(".field"));

  fields.forEach((field) => {
    const input = field.querySelector("input, select, textarea");
    if (!input) return;
    input.addEventListener("blur", () => validateField(field));
    input.addEventListener("input", () => {
      if (field.classList.contains("has-error")) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = fields.map(validateField);
    if (results.includes(false)) {
      form.querySelector(".has-error input, .has-error select, .has-error textarea")?.focus();
      return;
    }
    onValid(new FormData(form), form);
  });
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  initForm(form, (data, el) => {
    const note = el.querySelector("[data-form-success]");
    if (note) {
      note.hidden = false;
      note.textContent = `Thank you, ${data.get("name")}. Your request has been prepared — send it to us on WhatsApp or call to confirm your appointment.`;
    }
    el.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateBrandDetails();
  initFilters();
  initServiceModal();
  initContactForm();
  document.documentElement.classList.add("is-ready");
});
