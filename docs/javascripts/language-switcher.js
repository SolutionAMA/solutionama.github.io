(() => {
  const pages = [
    { key: "/", en: "/", ko: "/ko/" },
    { key: "/about/", en: "/about/", ko: "/ko/about/" },
    { key: "/design/", en: "/design/", ko: "/ko/design/" },
    { key: "/projects/", en: "/projects/", ko: "/ko/projects/" },
    { key: "/resources/", en: "/resources/", ko: "/ko/resources/" }
  ];
  const normalize = (path) => {
    let p = path.replace(/index\.html$/, "");
    if (!p.startsWith("/")) p = "/" + p;
    if (p === "/ko" || p === "/ko/") return "/";
    p = p.replace(/^\/ko(?=\/)/, "");
    return p.endsWith("/") ? p : p + "/";
  };
  function update() {
    const korean = /^\/ko(?:\/|$)/.test(location.pathname);
    const page = pages.find((p) => p.key === normalize(location.pathname)) || pages[0];
    document.documentElement.lang = korean ? "ko" : "en";
    document.querySelectorAll(".solutionama-language-switch").forEach((el) => el.remove());
    const header = document.querySelector(".md-header__inner");
    if (!header) return;
    const nav = document.createElement("nav");
    nav.className = "solutionama-language-switch";
    nav.setAttribute("aria-label", "Language");
    nav.innerHTML =
      '<a href="' + page.en + '" lang="en"' + (!korean ? ' aria-current="page"' : "") + '>English</a>' +
      '<span aria-hidden="true">|</span>' +
      '<a href="' + page.ko + '" lang="ko"' + (korean ? ' aria-current="page"' : "") + '>Korean</a>';
    header.appendChild(nav);
  }
  if (typeof document$ !== "undefined" && document$?.subscribe) document$.subscribe(update);
  else document.addEventListener("DOMContentLoaded", update);
})();
