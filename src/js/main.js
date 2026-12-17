import "../scss/main.scss";
import { translations } from "./i18n.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Тема (Light / Dark)
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const savedTheme = localStorage.getItem("geo-theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("geo-theme", next);
    });
  }

  // 2. Язык (EN / RU)
  const langBtn = document.querySelector("[data-lang-toggle]");
  let currentLang = localStorage.getItem("geo-lang") || "en";

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.documentElement.lang = lang;
    if (langBtn) {
      langBtn.textContent = lang === "en" ? "RU" : "EN";
    }
  };

  applyLanguage(currentLang);

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "ru" : "en";
      localStorage.setItem("geo-lang", currentLang);
      applyLanguage(currentLang);
    });
  }

  // 3. Мобильное бургер-меню
  const burger = document.querySelector("[data-burger]");
  const nav = document.querySelector("[data-nav]");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("is-open");
    });
  }
});
