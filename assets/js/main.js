document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const note = document.querySelector("#form-note");
      note.textContent = "پیام شما در این نسخه آزمایشی ارسال نشد. برای دریافت پیام واقعی باید فرم به سرویس ارسال پیام متصل شود.";
      note.classList.add("form-note-alert");
    });
  }
});