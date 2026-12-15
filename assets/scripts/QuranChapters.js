/**
 * @typedef QuranChapter
 * @type {object} a chapter of the Quran ("surah" in Arabic)
 * @property {string} name the chapter name
 * @property {number} index the chapter number in order of the Quran (1-114)
 */

async function fetchAllChapters() {
  const res = await fetch('https://quranapi.pages.dev/api/surah.json');
  return res.json();
}

/**
 * @return {QuranChapter[]} the array with all the Quran chapters
 */
async function getAllChapters() {
  const allChapters = await fetchAllChapters();
  return allChapters.map(({ surahName }, i) => ({
    name: surahName,
    index: i + 1,
  }))
}

const allChapters = await getAllChapters();

function getChaptersShuffled(startChapter, endChapter) {
  let chaptersBetween = allChapters.filter(({ index }) => startChapter.index <= index && index <= endChapter.index);
  let chaptersShuffled = [];

  while (chaptersBetween.length !== 0) {
    const randomIndex = Math.floor(Math.random() * chaptersBetween.length);
    // 1) get random chapter from chaptersBetween, push it to chaptersShuffled
    chaptersShuffled.push(chaptersBetween[randomIndex]);
    // 2) delete that chapter from chaptersBetween
    chaptersBetween.splice(randomIndex, 1);
  }

  return chaptersShuffled;
}

export { allChapters, getChaptersShuffled }