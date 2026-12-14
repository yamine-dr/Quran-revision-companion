/**
 * @typedef Surah
 * @type {object}
 * @property {string} name the surah name
 * @property {number} index the surah number in order of the Mushaf (1-114)
 */

async function fetchAllSurahs() {
  const res = await fetch('https://quranapi.pages.dev/api/surah.json');
  return res.json();
}

/**
 * @return {Surah[]} the array with all the surahs
 */
async function getAllSurahs() {
  const surahs = await fetchAllSurahs();
  return surahs.map(({ surahName }, i) => ({
    name: surahName,
    index: i + 1,
  }))
}

/**
 * @param {Surah[]} surahsArray the array from which to choose
 * @return {Surah} a random surah from the array
 */
function getRandomSurah(surahsArray) {
  const randomIndex = Math.floor(Math.random() * surahsArray.length);
  return surahsArray[randomIndex];
}

const allSurahs = await getAllSurahs();

export { allSurahs, getRandomSurah }