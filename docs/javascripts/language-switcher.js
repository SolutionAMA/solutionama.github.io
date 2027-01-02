(() => {
  const render = () => {
    const path = window.location.pathname;
    const isKorean = /^\/ko(?:\/|$)/.test(path);
    const page = path.replace(/^\/(?:en|ko)(?=\/|$)/, "") || "/";
    const enHref = "/en" + page;
    const koHref = "/ko" + page;

    document.documentElement.lang = isKorean ? "ko" : "en";

    let header = document.querySelector(".md-header__inner");
    if (!header) header = document.querySelector(".md-header");
    if (!header) return false;

    let nav = header.querySelector(".solutionama-language-switch");
    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "solutionama-language-switch";
      nav.setAttribute("aria-label", "Language");
      header.appendChild(nav);
    }

    nav.innerHTML =
      '<a href="' + enHref + '" lang="en"' + (!isKorean ? ' aria-current="page"' : "") + '>English</a>' +
      '<span aria-hidden="true">|</span>' +
      '<a href="' + koHref + '" lang="ko"' + (isKorean ? ' aria-current="page"' : "") + '>Korean</a>';
    return true;
  };

  const start = () => {
    if (!render()) {
      const observer = new MutationObserver(() => {
        if (render()) observer.disconnect();
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }

  if (typeof document$ !== "undefined" && document$?.subscribe) {
    document$.subscribe(() => render());
  }
})();