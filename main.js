/* aCXend — Vanilla JS
   - Mobile nav toggle
   - Dropdown toggle (mobile)
   - Active nav link
   - Smooth scroll for in-page anchors
   - Intersection Observer scroll reveal
   - Web3Forms contact submit
*/
(function () {
  "use strict";
  // ---- Mobile nav ----
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  // ---- Dropdowns (click on mobile / hover on desktop via CSS) ----
  document.querySelectorAll(".has-dropdown > .nav-trigger").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const parent = btn.parentElement;
      const isOpen = parent.classList.contains("open");
      document.querySelectorAll(".has-dropdown.open").forEach((el) => el.classList.remove("open"));
      if (!isOpen) parent.classList.add("open");
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-dropdown")) {
      document.querySelectorAll(".has-dropdown.open").forEach((el) => el.classList.remove("open"));
    }
  });
  // ---- Active link by current page ----
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a[href]").forEach((a) => {
    const href = a.getAttribute("href").split("#")[0];
    if (href === here) a.classList.add("active");
  });
  // ---- Smooth scroll for same-page anchors (browser handles via CSS, but offset header) ----
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top, behavior: "smooth" });
          if (menu && menu.classList.contains("open")) {
            menu.classList.remove("open");
            toggle.classList.remove("open");
          }
        }
      }
    });
  });
  // ---- Scroll reveal ----
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
  // ---- Year in footer ----
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
  // ---- Contact form (Web3Forms) ----
  const form = document.querySelector("#contact-form");
  if (form) {
    const status = form.querySelector(".form__status");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.textContent = "Sending...";
      status.className = "form__status";
      const data = new FormData(form);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: data,
        });
        const json = await res.json();
        if (json.success) {
          status.textContent = "Thanks — we’ll be in touch shortly.";
          status.classList.add("success");
          form.reset();
        } else {
          throw new Error(json.message || "Submission failed");
        }
      } catch (err) {
        status.textContent = "Sorry, something went wrong. Please email us directly.";
        status.classList.add("error");
      }
    });
  }
})();