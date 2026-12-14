/*
 * KP Technologies — static site interactions.
 * Callback requests are delivered over WhatsApp to the business number below.
 */
const SITE_CONFIG = {
  whatsappNumber: "917774843561", // Digits only, country code first.
  whatsappDefaultMessage: "Hello KP Technologies, I would like to discuss a project.",
};

// ---------- Mobile navigation ----------
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNavigation.classList.toggle("is-open", !isOpen);
  });

  primaryNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNavigation.classList.remove("is-open");
    });
  });
}

// ---------- WhatsApp links ----------
const serviceSelect = document.querySelector("#service");
const callbackSection = document.querySelector("#callback");

function initialiseWhatsAppLinks() {
  const phone = String(SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  const phoneIsValid = phone.length >= 8 && phone.length <= 15;
  const setupNote = document.querySelector("#whatsapp-setup-note");

  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const message = link.dataset.whatsappMessage || SITE_CONFIG.whatsappDefaultMessage;

    if (phoneIsValid) {
      link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("data-whatsapp-unconfigured");
      link.removeAttribute("title");
      return;
    }

    // No real number yet → fall back to the callback form.
    link.href = "#callback";
    link.dataset.whatsappUnconfigured = "true";
    link.title = "WhatsApp contact is not configured yet. Use the callback form for now.";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      callbackSection?.scrollIntoView({ block: "start" });
      if (setupNote) {
        setupNote.hidden = false;
        setupNote.focus({ preventScroll: true });
      }
    });
  });
}

initialiseWhatsAppLinks();

// ---------- Service pre-fill from intent / solution cards ----------
function selectService(service) {
  if (!serviceSelect || !service) return;
  const option = Array.from(serviceSelect.options).find(
    (item) => item.value === service || item.textContent.trim() === service
  );
  if (option) serviceSelect.value = option.value;
}

document.querySelectorAll("[data-service]").forEach((button) => {
  button.addEventListener("click", () => {
    selectService(button.dataset.service);
    callbackSection?.scrollIntoView({ block: "start" });
  });
});

document.querySelectorAll("[data-prefill]").forEach((link) => {
  link.addEventListener("click", () => selectService(link.dataset.prefill));
});

// Footer section navigation updates the address bar without the browser's native
// fragment scroll, then performs one scroll using the CSS scroll-padding offset.
// This avoids browsers applying a second scroll while retaining normal hash URLs.
document.querySelectorAll(".footer-link-col a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    history.pushState(null, "", link.hash);
    // Move focus off the footer link before scrolling. Otherwise some browsers
    // can bring the focused source link back into view after the destination jump.
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: "auto" });
  });
});

// ---------- Footer year ----------
const yearNode = document.querySelector("#current-year");
if (yearNode) yearNode.textContent = String(new Date().getFullYear());

// ---------- Callback form ----------
const callbackForm = document.querySelector("#callback-form");
const feedback = document.querySelector("#form-feedback");

function showFeedback(message, isError = false) {
  if (!feedback) return;
  feedback.hidden = false;
  feedback.classList.toggle("error", isError);
  feedback.textContent = message;
  feedback.focus();
}

function getPayload(form) {
  const data = new FormData(form);
  const countryCode = String(data.get("country_code") || "+91");
  const localNumber = String(data.get("phone") || "").replace(/[^\d]/g, "");
  return {
    name: String(data.get("name") || "").trim(),
    phone: `${countryCode} ${localNumber}`,
    service: String(data.get("service") || ""),
    preferred_call_time: String(data.get("call_time") || ""),
    brief: String(data.get("brief") || "").trim(),
  };
}

// Compose the message the lead sends to the business over WhatsApp.
function buildCallbackMessage(payload) {
  const lines = [
    "*New callback request — KP Technologies*",
    "",
    `*Name:* ${payload.name}`,
    `*Phone / WhatsApp:* ${payload.phone}`,
    `*Service needed:* ${payload.service}`,
    `*Preferred call time:* ${payload.preferred_call_time}`,
  ];
  if (payload.brief) lines.push(`*Requirement:* ${payload.brief}`);
  return lines.join("\n");
}

if (callbackForm) {
  callbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.hidden = true;
    feedback.classList.remove("error");

    if (!callbackForm.reportValidity()) return;

    const payload = getPayload(callbackForm);
    const digits = payload.phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      showFeedback("Please enter a valid phone number with the selected country code.", true);
      document.querySelector("#phone-number")?.focus();
      return;
    }

    const businessNumber = String(SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
    if (businessNumber.length < 8 || businessNumber.length > 15) {
      showFeedback(
        "The WhatsApp number is not configured correctly. Please contact KP Technologies through another channel.",
        true
      );
      return;
    }

    const message = buildCallbackMessage(payload);
    const waUrl = `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp with the request pre-filled; the lead taps Send to deliver it.
    window.open(waUrl, "_blank", "noopener,noreferrer");

    showFeedback(
      `Thanks, ${payload.name}. WhatsApp is opening with your request to KP Technologies — just tap Send there and the team will get back to you about your preferred slot (${payload.preferred_call_time}).`
    );
    callbackForm.reset();
  });
}
