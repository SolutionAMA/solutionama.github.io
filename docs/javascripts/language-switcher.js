(() => {
  function update() {
    const currentPath = window.location.pathname;
    const korean = /^\/ko(?:\/|$)/.test(currentPath);
    const pagePath = currentPath.replace(/^\/(?:en|ko)(?=\/|$)/, "") || "/";
    const enPath = "/en" + pagePath;
    const koPath = "/ko" + pagePath;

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

  // Render immediately on the initial page load. document$ is a Subject,
  // so subscribing alone does not replay the current page.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", update, { once: true });
  } else {
    update();
  }

  // Re-render after MkDocs Material instant navigation.
  if (typeof document$ !== "undefined" && document$?.subscribe) {
    document$.subscribe(update);
  }
})();