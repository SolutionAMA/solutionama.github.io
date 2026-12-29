(() => {
  const pages = [
    { key: "/", en: "/", ko: "/ko/", enLabel: "Home", koLabel: "홈" },
    { key: "/about/", en: "/about/", ko: "/ko/about/", enLabel: "About", koLabel: "소개" },
    { key: "/design/", en: "/design/", ko: "/ko/design/", enLabel: "Design & Development", koLabel: "설계와 개발" },
    { key: "/projects/", en: "/projects/", ko: "/ko/projects/", enLabel: "Projects", koLabel: "프로젝트" },
    { key: "/resources/", en: "/resources/", ko: "/ko/resources/", enLabel: "Resources", koLabel: "자료실" }
  ];

  const normalize = (path) => {
    let p = path.replace(/index\.html$/, "");
    if (!p.startsWith("/")) p = "/" + p;
    if (p === "/ko" || p === "/ko/") return "/";
    p = p.replace(/^\/ko(?=\/)/, "");
    return p.endsWith("/") ? p : p + "/";
  };

  const currentPath = () => location.pathname.startsWith("/ko/") || location.pathname === "/ko";
  const findPage = (path) => pages.find((p) => p.key === normalize(path)) || pages[0];

  function update() {
    const korean = currentPath();
    const page = findPage(location.pathname);
    document.documentElement.lang = korean ? "ko" : "en";

    document.querySelectorAll(".solutionama-language-switch").forEach((el) => el.remove());
    const header = document.querySelector(".md-header__inner");
    if (header) {
      const nav = document.createElement("nav");
      nav.className = "solutionama-language-switch";
      nav.setAttribute("aria-label", "Language");
      nav.innerHTML =
        '<a href="' + page.en + '" lang="en"' + (!korean ? ' aria-current="page"' : "") + '>English</a>' +
        '<span aria-hidden="true">|</span>' +
        '<a href="' + page.ko + '" lang="ko"' + (korean ? ' aria-current="page"' : "") + '>Korean</a>';
      header.appendChild(nav);
    }

    const primary = document.querySelector(".md-nav--primary");
    if (primary) {
      primary.querySelectorAll(".md-nav__item").forEach((item) => {
        const links = Array.from(item.querySelectorAll(":scope > a.md-nav__link, :scope > nav a.md-nav__link"));
        if (!links.length) return;
        const relevant = links.some((a) => {
          const p = new URL(a.href, location.origin).pathname;
          return korean ? p.startsWith("/ko/") : !p.startsWith("/ko/");
        });
        item.hidden = !relevant;
      });

      primary.querySelectorAll("a.md-nav__link").forEach((a) => {
        const url = new URL(a.href, location.origin);
        const target = pages.find((p) => p.ko === url.pathname || p.en === url.pathname);
        if (!target) return;
        a.href = korean ? target.ko : target.en;
        const label = a.querySelector(".md-ellipsis") || a;
        label.textContent = korean ? target.koLabel : target.enLabel;
      });

      if (korean) {
        primary.querySelectorAll(".md-nav__item").forEach((item) => {
          if (item.querySelector(".md-nav__item")) return;
          const link = item.querySelector(":scope > a.md-nav__link");
          if (link && link.textContent.trim() === "Overview") {
            link.querySelector(".md-ellipsis")?.replaceChildren(document.createTextNode("개요"));
          }
        });
      }
    }

    document.querySelectorAll(".md-footer__inner a, .md-footer-nav a").forEach((a) => {
      const url = new URL(a.href, location.origin);
      const target = pages.find((p) => p.ko === url.pathname || p.en === url.pathname);
      if (target) a.href = korean ? target.ko : target.en;
    });
  }

  if (typeof document$ !== "undefined" && document$?.subscribe) {
    document$.subscribe(update);
  } else {
    document.addEventListener("DOMContentLoaded", update);
  }
})();
