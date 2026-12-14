/*
 * KP Technologies — static site interactions.
 * Configure FORM_ENDPOINT and whatsappNumber before launch.
 */
const SITE_CONFIG = {
  formEndpoint: "", // Example: https://your-domain.in/api/callback-requests
  whatsappNumber: "917774843561",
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
      callbackSection?.scrollIntoView({ behavior: "smooth", block: "start" });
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
    callbackSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll("[data-prefill]").forEach((link) => {
  link.addEventListener("click", () => selectService(link.dataset.prefill));
});

// ---------- Scroll-reveal animations ----------
(function initScrollReveal() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll(
    ".section-heading, .solution-card, .solution-note, .detail-intro, .detail-capabilities, .cap-card, .client-logo-slot, .trust-grid article, .trust-bar, .testimonial-card, .innovation-step, .faq-list details"
  );

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
  );

  targets.forEach((el) => {
    // Stagger siblings slightly so grids cascade in instead of popping at once.
    const siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.transitionDelay = `${Math.min((siblings % 8) * 55, 330)}ms`;
    el.classList.add("reveal");
    observer.observe(el);
  });
})();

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
    country_code: countryCode,
    service: String(data.get("service") || ""),
    preferred_call_time: String(data.get("call_time") || ""),
    brief: String(data.get("brief") || "").trim(),
    consent: data.get("consent") === "on",
    source: "KP Technologies website callback form",
  };
}

if (callbackForm) {
  callbackForm.addEventListener("submit", async (event) => {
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

    const submitButton = callbackForm.querySelector("button[type='submit']");
    const originalLabel = submitButton?.innerHTML;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Submitting…";
    }

    try {
      if (!SITE_CONFIG.formEndpoint) {
        showFeedback(
          "Your details look complete. This is a static-site preview, so the request has not been sent to KP Technologies yet. Connect a secure form endpoint in script.js before publishing to receive callback requests."
        );
        return;
      }

      const response = await fetch(SITE_CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      showFeedback(
        `Thank you, ${payload.name}. Your callback request has been submitted. The team will review your preferred slot (${payload.preferred_call_time}) and contact you to confirm a suitable time.`
      );
      callbackForm.reset();
    } catch (error) {
      console.error("Callback form submission failed:", error);
      showFeedback(
        "We could not submit your request right now. Please try again or contact the team through the contact details published on this website.",
        true
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalLabel || 'Call Me Back <span aria-hidden="true">↗</span>';
      }
    }
  });
}
