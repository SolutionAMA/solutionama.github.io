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
  const contentKeys = [
    "/content-operations/", "/content-operations/00-platform-vision-and-operating-principles/",
    "/content-operations/01-project-overview/", "/content-operations/02-design-principles/",
    "/content-operations/03-system-architecture/", "/content-operations/04-content-structure/",
    "/content-operations/05-multi-site-presentation/", "/content-operations/06-github-integration/",
    "/content-operations/07-development-roadmap/", "/content-operations/08-motivational-themes-and-practical-content/", "/design/solutionama-base/common/", "/content-studio/",
    "/content-studio/00-platform-vision-and-operating-principles/", "/content-studio/01-project-overview/",
    "/content-studio/02-design-principles/", "/content-studio/03-system-architecture/",
    "/content-studio/04-content-structure/", "/content-studio/05-multi-site-presentation/",
    "/content-studio/06-github-integration/", "/content-studio/07-development-roadmap/"
  ];
  function currentKey(path) {
    const clean = path.replace(/^\/(en|ko)(?=\/|$)/, "").replace(/index\.html$/, "");
    if (!clean || clean === "/") return "/";
    return clean.endsWith("/") ? clean : clean + "/";
  }
  function render() {
    const key = currentKey(window.location.pathname);
    const page = pages.find(item => item.key === key) || (contentKeys.includes(key) ? { en: "/en" + key, ko: "/ko" + key } : pages[0]);
    const header = document.querySelector(".md-header__inner");
    if (header) {
      let nav = header.querySelector(".solutionama-language-switch");
      if (!nav) {
        nav = document.createElement("nav");
        nav.className = "solutionama-language-switch";
        nav.setAttribute("aria-label", "Language");
        header.appendChild(nav);
      }
      nav.innerHTML = '<a href="' + page.en + '" lang="en"' + (language === "en" ? ' aria-current="page"' : "") + '>English</a><span aria-hidden="true">|</span><a href="' + page.ko + '" lang="ko"' + (language === "ko" ? ' aria-current="page"' : "") + '>Korean</a>';
    }
    const pairedKeys = new Set(["/","/about/","/design/","/projects/","/resources/","/design/solutionama-base/common/","/content-operations/","/content-operations/00-platform-vision-and-operating-principles/","/content-operations/01-project-overview/","/content-operations/02-design-principles/","/content-operations/03-system-architecture/","/content-operations/04-content-structure/","/content-operations/05-multi-site-presentation/","/content-operations/06-github-integration/","/content-operations/07-development-roadmap/","/content-operations/08-motivational-themes-and-practical-content/", ...contentKeys.filter(item => item.startsWith("/content-studio/"))]);
    const content = document.querySelector(".md-content__inner");
    if (content) {
      const key = currentKey(window.location.pathname);
      let nav = content.querySelector(".solutionama-document-language-switch");
      if (pairedKeys.has(key)) {
        if (!nav) {
          const heading = content.querySelector("h1");
          if (heading) {
            nav = document.createElement("nav");
            nav.className = "solutionama-document-language-switch";
            nav.setAttribute("aria-label", "Document language");
            heading.insertAdjacentElement("afterend", nav);
          }
        }
        if (nav) {
          nav.innerHTML =
            '<a href="/en' + key + '" lang="en"' + (language === "en" ? ' aria-current="page"' : "") + '>English</a>' +
            '<a href="/ko' + key + '" lang="ko"' + (language === "ko" ? ' aria-current="page"' : "") + '>Korean</a>';
        }
      } else if (nav) {
        nav.remove();
      }
    }

    const footer = document.querySelector(".md-footer-meta__inner");
    if (footer && !footer.querySelector(".solutionama-family-sites")) {
      const nav = document.createElement("nav");
      nav.className = "solutionama-family-sites";
      nav.setAttribute("aria-label", "Family Sites");
      const select = document.createElement("select");
      select.setAttribute("aria-label", "Family Sites");
      select.innerHTML =
        '<option value="">Family Sites</option>' +
        '<option value="https://kjvama.com/">KJVAMA</option>' +
        '<option value="https://opshubama.com/">OPSHUBAMA</option>' +
        '<option value="https://workhubama.com/">WORKHUBAMA</option>' +
        '<option value="https://eng4kor.com/">ENG4KOR</option>';
      select.addEventListener("change", function () {
        if (!select.value) return;
        window.open(select.value, "_blank", "noopener,noreferrer");
        select.value = "";
      });
      nav.appendChild(select);
      footer.appendChild(nav);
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
    const desiredScheme = localStorage.getItem(themeKey) === "dark" ? "slate" : "default";
    const inputs = document.querySelectorAll('input[name="__palette"][data-md-color-scheme]');
    inputs.forEach(function (input) {
      if (input.dataset.solutionamaThemeBound === "1") return;
      input.dataset.solutionamaThemeBound = "1";
      input.addEventListener("change", function () {
        if (input.checked) localStorage.setItem(themeKey, input.dataset.mdColorScheme === "slate" ? "dark" : "light");
      });
    });
    const desiredInput = document.querySelector('input[name="__palette"][data-md-color-scheme="' + desiredScheme + '"]');
    if (desiredInput && !desiredInput.checked) desiredInput.click();
  }
  if (typeof document$ !== "undefined" && document$ && document$.subscribe) {
    document$.subscribe(function () {
      syncSharedTheme();
      render();
    });
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      syncSharedTheme();
      render();
    });
  }
})();
