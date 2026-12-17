import "../scss/main.scss";
import { translations } from "./i18n.js";

const NAV_ITEMS = [
  { id: "volcano", href: "volcano.html", key: "nav.volcano", label: "Volcano" },
  {
    id: "peninsula",
    href: "peninsula.html",
    key: "nav.peninsula",
    label: "Peninsula",
  },
  { id: "desert", href: "desert.html", key: "nav.desert", label: "Desert" },
  {
    id: "mountain",
    href: "mountain.html",
    key: "nav.mountain",
    label: "Mountain",
  },
  { id: "canyon", href: "canyon.html", key: "nav.canyon", label: "Canyon" },
  { id: "hill", href: "index.html", key: "nav.hill", label: "Hill" },
  { id: "bay", href: "bay.html", key: "nav.bay", label: "Bay" },
];

// ID YouTube-видео в высоком качестве для каждой страницы (4K nature documentaries)
const PAGE_VIDEOS = {
  hill: "LXb3EKWsInQ", // Природа и зеленые холмы (4K)
  volcano: "C3L6c6fG4bA", // Извержение вулкана в Исландии
  peninsula: "P2A_P6Z_nE8", // Побережье и полуострова с дрона
  desert: "hVvEISFw9w0", // Дюны пустыни Сахара
  mountain: "JkaxUblCGz0", // Альпийские вершины (Our Planet)
  canyon: "8Z1eMy2FoX4", // Гранд-Каньон с высоты птичьего полета
  bay: "ysz5S6PUM-U", // Изумрудные заливы и бухты
};

function renderLayout() {
  const currentPage = document.body.dataset.page || "hill";
  const navLinks = NAV_ITEMS.map(
    (item) =>
      `<li><a href="${item.href}" class="header__link${
        item.id === currentPage ? " is-active" : ""
      }" data-i18n="${item.key}">${item.label}</a></li>`,
  ).join("");

  const headerHTML = `
    <header class="header">
      <div class="container header__inner">
        <button class="header__burger" type="button" aria-label="Toggle menu" data-burger>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <nav class="header__nav" data-nav>
          <ul class="header__list">${navLinks}</ul>
        </nav>

        <div class="header__controls">
          <button class="header__control-btn" type="button" data-lang-toggle aria-label="Switch language">RU</button>
          <button class="header__control-btn header__theme-btn" type="button" data-theme-toggle aria-label="Switch theme">
            <svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="footer">
      <div class="container">
        <p data-i18n="common.copyright">© Copy Right. All rights reserved.</p>
      </div>
    </footer>

    <div class="video-modal" data-video-modal aria-hidden="true">
      <div class="video-modal__box">
        <button class="video-modal__close" type="button" aria-label="Close video" data-video-close>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <iframe class="video-modal__frame" data-video-frame src="" title="Landscape video" allow="autoplay; encrypted-media" allowfullscreen></iframe>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);
}

// Сразу применяем тему до отрисовки DOM
const savedTheme = localStorage.getItem("geo-theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);

document.addEventListener("DOMContentLoaded", () => {
  renderLayout();

  // 1. Тема (Light / Dark)
  const themeBtn = document.querySelector("[data-theme-toggle]");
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

    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !burger.contains(e.target)) {
        nav.classList.remove("is-open");
      }
    });
  }

  // 4. Модальное окно с видеоплеером
  const mediaTrigger = document.querySelector(".geo-type__media");
  const modal = document.querySelector("[data-video-modal]");
  const frame = document.querySelector("[data-video-frame]");
  const closeBtn = document.querySelector("[data-video-close]");

  const openModal = () => {
    if (!modal || !frame) return;
    const currentPage = document.body.dataset.page || "hill";
    const videoId = PAGE_VIDEOS[currentPage] || PAGE_VIDEOS.hill;
    frame.src = `https://youtube.com/${videoId}?autoplay=1&rel=0`;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal || !frame) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    frame.src = ""; // Останавливаем воспроизведение при закрытии
    document.body.style.overflow = "";
  };

  if (mediaTrigger && modal) {
    mediaTrigger.addEventListener("click", openModal);
    closeBtn?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }
});
