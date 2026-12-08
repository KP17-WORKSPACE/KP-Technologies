/* =========================================================================
   KP Technologies — site interactions
   Lightweight, dependency-free. Progressive enhancement only.
   ========================================================================= */
(function () {
  "use strict";

  /* ---- Sticky nav shadow ------------------------------------------- */
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Mobile menu toggle ------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---- Reveal on scroll -------------------------------------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Current year ------------------------------------------------- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- Solution Explorer (interactive, auto-playing, cursor-tilt) --- */
  var exp = document.querySelector("[data-explorer]");
  if (exp) {
    var items = Array.prototype.slice.call(exp.querySelectorAll(".exp-item"));
    var panels = Array.prototype.slice.call(exp.querySelectorAll(".exp-panel"));
    var stage = exp.querySelector(".exp-stage");
    var tilt = exp.querySelector(".exp-tilt");
    var glow = exp.querySelector(".exp-glow");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var idx = 0, timer = null, ROT = 5400;

    function select(n, byUser) {
      idx = (n + items.length) % items.length;
      items.forEach(function (it, i) {
        var on = i === idx;
        it.setAttribute("aria-selected", on ? "true" : "false");
        var pr = it.querySelector(".exp-prog");
        if (pr) {
          pr.classList.remove("run");
          void pr.offsetWidth; // restart the CSS transition
          if (on && !byUser && !reduce) pr.classList.add("run");
        }
      });
      panels.forEach(function (p, i) { p.setAttribute("data-active", i === idx ? "true" : "false"); });
    }
    function start() {
      if (reduce) return;
      if (exp.contains(document.activeElement)) return; // don't interrupt typing/focus
      stop();
      select(idx, false);
      timer = setInterval(function () { select(idx + 1, false); }, ROT);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    items.forEach(function (it, i) {
      it.addEventListener("click", function () { stop(); select(i, true); });
      it.addEventListener("mouseenter", function () { stop(); select(i, true); });
      it.addEventListener("focus", function () { stop(); select(i, true); });
    });
    exp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); stop(); select(idx + 1, true); items[idx].focus(); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); stop(); select(idx - 1, true); items[idx].focus(); }
    });
    exp.addEventListener("mouseleave", function () { start(); });

    // Cursor-follow 3D tilt + spotlight glow
    if (!reduce && stage) {
      stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        tilt.style.transform = "rotateY(" + ((x - 0.5) * 7).toFixed(2) + "deg) rotateX(" + ((0.5 - y) * 7).toFixed(2) + "deg)";
        if (glow) { glow.style.left = (x * r.width) + "px"; glow.style.top = (y * r.height) + "px"; glow.style.opacity = "0.75"; }
      });
      stage.addEventListener("pointerleave", function () {
        tilt.style.transform = "";
        if (glow) glow.style.opacity = "0.45";
      });
    }

    // "Something else" → carry the description into the contact form
    var askGo = exp.querySelector("[data-ask-go]");
    var need = exp.querySelector("#exp-need");
    if (askGo) {
      askGo.addEventListener("click", function () {
        var v = need ? need.value.trim() : "";
        window.location.href = "contact.html?topic=other" + (v ? "&need=" + encodeURIComponent(v) : "");
      });
    }
    exp.querySelectorAll(".exp-chips button").forEach(function (c) {
      c.addEventListener("click", function () {
        if (need) { need.value = c.getAttribute("data-chip"); need.focus(); }
      });
    });

    // Only auto-play while the component is on screen
    select(0, true);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { if (!reduce && !timer) start(); }
          else { stop(); }
        });
      }, { threshold: 0.3 }).observe(exp);
    } else {
      start();
    }
  }

  /* ---- Hero project slider (auto-advancing, pauses on hover) -------- */
  var psl = document.querySelector("[data-pslider]");
  if (psl) {
    var pslides = Array.prototype.slice.call(psl.querySelectorAll(".psl-slide"));
    var pdots = Array.prototype.slice.call(psl.querySelectorAll(".psl-dot"));
    var pcurs = Array.prototype.slice.call(psl.querySelectorAll("[data-psl-cur]"));
    var preduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var pi = 0, pt = null, PD = 4500;
    psl.style.setProperty("--psl-d", PD + "ms");

    function pgo(n, byUser) {
      pi = (n + pslides.length) % pslides.length;
      pslides.forEach(function (s, k) { s.classList.toggle("on", k === pi); });
      pdots.forEach(function (d, k) {
        d.classList.remove("on");
        if (k === pi) { void d.offsetWidth; d.classList.add("on"); } // restart fill animation
      });
      pcurs.forEach(function (c) { c.textContent = (pi + 1 < 10 ? "0" : "") + (pi + 1); });
    }
    function pplay() { if (preduce) return; pstop(); pt = setInterval(function () { pgo(pi + 1); }, PD); }
    function pstop() { if (pt) { clearInterval(pt); pt = null; } }

    pdots.forEach(function (d, k) {
      d.addEventListener("click", function () { pstop(); pgo(k, true); pplay(); });
    });
    var pprev = psl.querySelector("[data-psl-prev]");
    var pnext = psl.querySelector("[data-psl-next]");
    if (pprev) pprev.addEventListener("click", function () { pstop(); pgo(pi - 1, true); pplay(); });
    if (pnext) pnext.addEventListener("click", function () { pstop(); pgo(pi + 1, true); pplay(); });

    // Keyboard arrows while the slider has focus
    psl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); pstop(); pgo(pi - 1, true); pplay(); }
      if (e.key === "ArrowRight") { e.preventDefault(); pstop(); pgo(pi + 1, true); pplay(); }
    });

    // Touch / pointer swipe on the frame
    var pframe = psl.querySelector(".psl-frame");
    if (pframe) {
      var sx = null;
      pframe.addEventListener("pointerdown", function (e) { sx = e.clientX; }, { passive: true });
      pframe.addEventListener("pointerup", function (e) {
        if (sx === null) return;
        var dx = e.clientX - sx; sx = null;
        if (Math.abs(dx) > 40) { pstop(); pgo(dx < 0 ? pi + 1 : pi - 1, true); pplay(); }
      }, { passive: true });
    }

    psl.addEventListener("mouseenter", pstop);
    psl.addEventListener("mouseleave", pplay);

    pgo(0);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { pplay(); } else { pstop(); } });
      }, { threshold: 0.3 }).observe(psl);
    } else {
      pplay();
    }
  }

  /* ---- Contact form (front-end only; no fake backend) --------------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector("[data-form-status]");
      if (status) {
        status.hidden = false;
        status.textContent =
          "Thank you! We’ve received your details — our team will call you back, usually within one business day.";
        status.className = "form-note accent-text";
      }
      form.querySelector("button[type=submit]").disabled = true;
    });
  }
})();
