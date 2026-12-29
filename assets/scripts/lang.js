const langSelectMenu = document.getElementById("lang-select");

/**
 * Set 1) `language` in `localStorage`, and 2) the option in the language select menu
 * @param {string} lang the chosen language
 */
function setLanguagePreference(lang) {
  localStorage.setItem('language', lang);
  document.querySelector(`[value="${lang}"]`).selected = true; // select the right lang option in language select menu
}

/**
 * Updates all text in the webpage to the selected language (see [`assets/lang/`](../lang/) for translations)
 * @param {string} lang the chosen language
 */
async function updateContentFromLang(lang) {
  document.documentElement.setAttribute("lang", lang); // set <html> "lang" attribute

  // fetch language translations
  const response = await fetch(`assets/lang/${lang}.json`);
  const langData = response.json();

  // insert translations in the webpage
  document.querySelectorAll('[data-lang]').forEach((element) => {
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
  await updateContentFromLang(lang);
}

// set language on page load ("fr" for French by default)
window.addEventListener('DOMContentLoaded', async () => {
  const preferredLang = localStorage.getItem("language") || "fr";
  await setLanguage(preferredLang);
});

langSelectMenu.addEventListener('change', async (e) => await setLanguage(e.target.value));