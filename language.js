// Both translations use the same section IDs, so a shared link can keep its place.
const languageLink = document.querySelector(".language-switch");

function syncSection() {
  languageLink.hash = window.location.hash;
}

syncSection();
window.addEventListener("hashchange", syncSection);
