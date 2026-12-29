(() => {
  const pages = [
    { key: "/", en: "/", ko: "/ko/", enLabel: "Home", koLabel: "홈" },
    { key: "/about/", en: "/about/", ko: "/ko/about/", enLabel: "About", koLabel: "소개" },
    { key: "/design/", en: "/design/", ko: "/ko/design/", enLabel: "Design & Development", koLabel: "설계와 개발" },
    { key: "/projects/", en: "/projects/", ko: "/ko/projects/", enLabel: "Projects", koLabel: "프로젝트" },
    { key: "/resources/", en: "/resources/", ko: "/ko/resources/", enLabel: "Resources", koLabel: "자료실" }
  ];
  const isKorean = () => /^\/ko(?:\/|$)/.test(location.pathname);
  const normalize = (path) => {
    let p = path.replace(/index\.html$/, "");
    if (!p.startsWith("/")) p = "/" + p;
    if (p === "/ko" || p === "/ko/") return "/";
    p = p.replace(/^\/ko(?=\/)/, "");
    return p.endsWith("/") ? p : p + "/";
  };
  function update() {
    const korean = isKorean();
    const current = pages.find((p) => p.key === normalize(location.pathname)) || pages[0];
    document.documentElement.lang = korean ? "ko" : "en";
    document.querySelectorAll(".solutionama-language-switch").forEach((el) => el.remove());
    const header = document.querySelector(".md-header__inner");
    if (header) {
      const nav = document.createElement("nav");
      nav.className = "solutionama-language-switch";
      nav.setAttribute("aria-label", "Language");
      nav.innerHTML =
        '<a href="' + current.en + '" lang="en"' + (!korean ? ' aria-current="page"' : "") + '>English</a>' +
        '<span aria-hidden="true">|</span>' +
        '<a href="' + current.ko + '" lang="ko"' + (korean ? ' aria-current="page"' : "") + '>Korean</a>';
      header.appendChild(nav);
    }
    const primary = document.querySelector(".md-nav--primary > .md-nav__list");
    if (primary) {
      Array.from(primary.children).forEach((item) => {
        const anchors = Array.from(item.querySelectorAll("a.md-nav__link"));
        const hasKoreanLink = anchors.some((a) => {
          try { return new URL(a.href, location.origin).pathname.startsWith("/ko/"); }
          catch (_) { return false; }
        });
        item.hidden = korean ? !hasKoreanLink : hasKoreanLink;
      });
    }
    document.querySelectorAll(".md-footer__inner a, .md-footer-nav a").forEach((a) => {
      try {
        const path = new URL(a.href, location.origin).pathname;
        if (path.startsWith("/ko/") !== korean) {
          const item = a.closest(".md-footer__link");
          if (item) item.hidden = true;
          else a.hidden = true;
        }
      } catch (_) {}
    });
  }
  if (typeof document$ !== "undefined" && document$?.subscribe) document$.subscribe(update);
  else document.addEventListener("DOMContentLoaded", update);
})();
