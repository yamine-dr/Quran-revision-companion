const langSelectMenu = document.getElementById("lang-select");

/**
 * Set 1) `language` in `localStorage`, and 2) the option in the language select menu
 * @param {string} lang the chosen language
 */
function setLanguagePreference(lang) {
  localStorage.setItem('language', lang);
  document.querySelector(`[value="${lang}"]`).selected = true; // select the right lang option in language select menu
}

/** fetches language translations from [`assets/lang/`](../lang/)
 * @param {string} lang the chosen language
 */
async function fetchLanguageTranslations(lang) {
  const response = await fetch(`assets/lang/${lang}.json`);
  return response.json();
}

/**
 * Updates all text in the webpage to the selected language (see [`assets/lang/`](../lang/) for translations)
 * @param {string} lang the chosen language
 * @param {string} langData the language translation data
 */
function updateContentFromLang(lang, langData) {
  document.documentElement.setAttribute("lang", lang); // set <html> "lang" attribute
  document.querySelectorAll('[data-lang]').forEach((element) => { // insert translations in the webpage
    const key = element.getAttribute('data-lang');
    element.innerHTML = langData[key];
  });
}

/**
 * sets the webpage to the selected language (see [`assets/lang/`](../lang/) for translations)
 * @param {string} lang the chosen language
 */
async function setLanguage(lang) {
  setLanguagePreference(lang);
  const langData = await fetchLanguageTranslations(lang);
  updateContentFromLang(lang, langData);
}

// set language on page load ("fr" by default for French)
window.addEventListener('DOMContentLoaded', () => {
  const preferredLang = localStorage.getItem("language") || "fr";
  setLanguage(preferredLang);
});

langSelectMenu.addEventListener('change', (e) => setLanguage(e.target.value));