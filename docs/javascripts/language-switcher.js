(() => {
  const pages = {
    "/": { en: "/", ko: "/ko/", enLabel: "Home", koLabel: "홈" },
    "/about/": { en: "/about/", ko: "/ko/about/", enLabel: "About", koLabel: "소개" },
    "/design/": { en: "/design/", ko: "/ko/design/", enLabel: "Design & Development", koLabel: "설계와 개발" },
    "/projects/": { en: "/projects/", ko: "/ko/projects/", enLabel: "Projects", koLabel: "프로젝트" },
    "/resources/": { en: "/resources/", ko: "/ko/resources/", enLabel: "Resources", koLabel: "자료실" }
  };

  const normalize = (path) => {
    if (path === "/" || path === "/ko/") return "/";
    const clean = path.replace(/^\/ko/, "");
    return clean.endsWith("/") ? clean : clean + "/";
  };

  function applyLanguageSwitch() {
    const isKorean = location.pathname === "/ko" || location.pathname.startsWith("/ko/");
    const currentKey = normalize(location.pathname);
    const current = pages[currentKey] || pages["/"];
    const englishUrl = current.en;
    const koreanUrl = current.ko;

    document.documentElement.lang = isKorean ? "ko" : "en";

    document.querySelectorAll(".solutionama-language-switch").forEach((node) => node.remove());
    const header = document.querySelector(".md-header__inner");
    if (header) {
      const switcher = document.createElement("nav");
      switcher.className = "solutionama-language-switch";
      switcher.setAttribute("aria-label", "Language");
      switcher.innerHTML =
        '<a href="' + englishUrl + '" lang="en"' + (isKorean ? "" : ' aria-current="page"') + '>English</a>' +
        '<span aria-hidden="true">|</span>' +
        '<a href="' + koreanUrl + '" lang="ko"' + (isKorean ? ' aria-current="page"' : "") + '>Korean</a>';
      header.appendChild(switcher);
    }

    if (isKorean) {
      document.querySelectorAll(".md-nav--primary a.md-nav__link, .md-footer-nav a.md-footer-nav__link").forEach((anchor) => {
        try {
          const key = normalize(new URL(anchor.href, location.origin).pathname);
          const page = pages[key];
          if (!page) return;
          anchor.href = page.ko;
          const label = anchor.querySelector(".md-ellipsis") || anchor;
          const originalText = label.textContent.trim();
          const text = originalText === "Overview" ? "개요" : page.koLabel;
          if (label) label.textContent = text;
        } catch (_) {}
      });
      document.querySelectorAll(".md-nav__title").forEach((title) => {
        if (title.textContent.trim() === "SolutionAMA") return;
        const key = normalize(location.pathname);
        if (key === "/") title.textContent = "홈";
      });
    }
  }

  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(applyLanguageSwitch);
  } else {
    document.addEventListener("DOMContentLoaded", applyLanguageSwitch);
  }
})();
