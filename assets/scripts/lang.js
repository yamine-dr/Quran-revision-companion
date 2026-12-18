// set language preference
function setLanguagePreference(lang) {
  localStorage.setItem('language', lang);
}

// fetch language data
async function fetchLanguageData(lang) {
  const response = await fetch(`assets/lang/${lang}.json`);
  return response.json();
}

// update content based on selected language
function updateContent(lang, langData) {
  document.documentElement.setAttribute("lang", lang); // set <html> "lang" attribute
  document.querySelectorAll('[data-lang]').forEach(element => {
    const key = element.getAttribute('data-lang');
    element.innerHTML = langData[key];
  });
}

// change language
async function changeLanguage(lang) {
  setLanguagePreference(lang);
  const langData = await fetchLanguageData(lang);
  updateContent(lang, langData);
}

// set language on page load
window.addEventListener('DOMContentLoaded', async () => {
  const preferredLang = localStorage.getItem("language") || "fr";
  changeLanguage(preferredLang);
});