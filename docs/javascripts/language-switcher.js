(() => {
  function update() {
    const currentPath = window.location.pathname;
    const korean = /^\/ko(?:\/|$)/.test(currentPath);
    const languagePrefix = korean ? "/ko" : "/en";
    const pagePath = currentPath.replace(/^\/(?:en|ko)(?=\/|$)/, "") || "/";
    const enPath = "/en" + (pagePath.startsWith("/") ? pagePath : "/" + pagePath);
    const koPath = "/ko" + (pagePath.startsWith("/") ? pagePath : "/" + pagePath);

    document.documentElement.lang = korean ? "ko" : "en";
    document.querySelectorAll(".solutionama-language-switch").forEach((el) => el.remove());

    const header = document.querySelector(".md-header__inner");
    if (!header) return;

    const nav = document.createElement("nav");
    nav.className = "solutionama-language-switch";
    nav.setAttribute("aria-label", "Language");
    nav.innerHTML =
      '<a href="' + enPath + '" lang="en"' + (!korean ? ' aria-current="page"' : "") + '>English</a>' +
      '<span aria-hidden="true">|</span>' +
      '<a href="' + koPath + '" lang="ko"' + (korean ? ' aria-current="page"' : "") + '>Korean</a>';
    header.appendChild(nav);
  }

  if (typeof document$ !== "undefined" && document$?.subscribe) {
    document$.subscribe(update);
  } else {
    document.addEventListener("DOMContentLoaded", update);
  }
})();