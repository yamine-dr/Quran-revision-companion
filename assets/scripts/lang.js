const langSelectEl = document.getElementById("lang-select");

function setLanguagePreference(lang) {
  localStorage.setItem('language', lang);
  document.querySelector(`[value="${lang}"]`).selected = true; // select the right lang option
}

async function fetchLanguageData(lang) {
  const response = await fetch(`assets/lang/${lang}.json`);
  return response.json();
}

function updateContentFromLang(lang, langData) {
  document.documentElement.setAttribute("lang", lang); // set <html> "lang" attribute
  document.querySelectorAll('[data-lang]').forEach((element) => {
    const key = element.getAttribute('data-lang');
    element.innerHTML = langData[key];
  });
}
async function changeLanguage(lang) {
  setLanguagePreference(lang);
  const langData = await fetchLanguageData(lang);
  updateContentFromLang(lang, langData);
}

// set language on page load ("fr" by default)
window.addEventListener('DOMContentLoaded', () => {
  const preferredLang = localStorage.getItem("language") || "fr";
  changeLanguage(preferredLang);
});

// listen to language change
langSelectEl.addEventListener('change', (e) => changeLanguage(e.target.value))