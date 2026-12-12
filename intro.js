const siteIntro = document.querySelector("#site-intro");
const skipIntroStorageKey = "bilim-skip-site-intro-on-return";
let shouldSkipIntro = false;

try {
  shouldSkipIntro = window.sessionStorage.getItem(skipIntroStorageKey) === "1";
  if (shouldSkipIntro) window.sessionStorage.removeItem(skipIntroStorageKey);
} catch {
  // Keep the entry animation if this browser blocks session storage.
}

window.bilimIntroComplete = !siteIntro || shouldSkipIntro;

if (shouldSkipIntro) siteIntro?.remove();

function finishSiteIntro() {
  if (window.bilimIntroComplete) return;
  window.bilimIntroComplete = true;
  siteIntro?.remove();
  document.querySelector(".app-shell")?.classList.add("is-entered");
  window.dispatchEvent(new Event("bilim-intro-complete"));
}

if (siteIntro && !shouldSkipIntro) {
  siteIntro.addEventListener("animationend", (event) => {
    if (event.target === siteIntro && event.animationName.startsWith("site-intro-")) {
      finishSiteIntro();
    }
  });
  // Keep a fallback in case the browser skips the CSS animation event.
  window.setTimeout(finishSiteIntro, 1700);
}

window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  try {
    window.sessionStorage.removeItem(skipIntroStorageKey);
  } catch {
    // The restored page is already visible without replaying the intro.
  }
});
