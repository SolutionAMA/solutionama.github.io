(function () {
  "use strict";
  const language = "en";
  const pages = [
    { key: "/", en: "/en/", ko: "/ko/" },
    { key: "/about/", en: "/en/about/", ko: "/ko/about/" },
    { key: "/design/", en: "/en/design/", ko: "/ko/design/" },
    { key: "/projects/", en: "/en/projects/", ko: "/ko/projects/" },
    { key: "/resources/", en: "/en/resources/", ko: "/ko/resources/" }
  ];
  function currentKey(path) {
    const clean = path.replace(/^\/(en|ko)(?=\/|$)/, "").replace(/index\.html$/, "");
    if (!clean || clean === "/") return "/";
    return clean.endsWith("/") ? clean : clean + "/";
  }
  function render() {
    const key = currentKey(window.location.pathname);
    const page = pages.find(item => item.key === key) || pages[0];
    const header = document.querySelector(".md-header__inner");
    if (header && !header.querySelector(".solutionama-language-switch")) {
      const nav = document.createElement("nav");
      nav.className = "solutionama-language-switch";
      nav.setAttribute("aria-label", "Language");
      nav.innerHTML = '<a href="' + page.en + '" lang="en" aria-current="page">English</a><span aria-hidden="true">|</span><a href="' + page.ko + '" lang="ko">Korean</a>';
      header.appendChild(nav);
    }
    document.documentElement.lang = language;
    const marker = new URLSearchParams(window.location.search).get("language-fallback");
    if (marker !== "ko") return;
    const keyName = "solutionama-language-notice-dismissed";
    if (sessionStorage.getItem(keyName) === "1") return;
    if (document.querySelector(".solutionama-language-notice")) return;
    const notice = document.createElement("div");
    notice.className = "solutionama-language-notice";
    notice.setAttribute("role", "status");
    notice.innerHTML = '<span class="solutionama-language-notice__text">This page is available in Korean.</span><button class="solutionama-language-notice__close" type="button" aria-label="Dismiss notice">×</button>';
    const headerEl = document.querySelector(".md-header");
    if (headerEl) headerEl.insertAdjacentElement("afterend", notice);
    notice.querySelector("button").addEventListener("click", function () {
      sessionStorage.setItem(keyName, "1");
      notice.remove();
    });
  }
  // Keep the landing page and documentation theme in sync across the same origin.
  function syncSharedTheme() {
    const themeKey = "solutionama-theme";
    const savedTheme = localStorage.getItem(themeKey);
    const desiredScheme = savedTheme === "dark" ? "slate" : "default";
    const paletteInput = document.querySelector('input[data-md-color-scheme="' + desiredScheme + '"]');
    if (paletteInput && !paletteInput.checked) {
      paletteInput.checked = true;
      paletteInput.dispatchEvent(new Event("change", { bubbles: true }));
    }
    document.querySelectorAll("input[data-md-color-scheme]").forEach(function (input) {
      input.addEventListener("change", function () {
        if (input.checked) localStorage.setItem(themeKey, input.dataset.mdColorScheme === "slate" ? "dark" : "light");
      });
    });
  }
  syncSharedTheme();
  if (typeof document$ !== "undefined" && document$ && document$.subscribe) document$.subscribe(render);
  else document.addEventListener("DOMContentLoaded", render);
})();
