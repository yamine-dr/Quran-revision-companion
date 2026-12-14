import { allSurahs, getRandomSurah } from './surahs.js';

/* --- DOM ELEMENTS --- */
// start menu
const startingSurahSelect = document.getElementById('starting-surah');
const endingSurahSelect = document.getElementById('ending-surah');
const startSubmitBtn = document.getElementById('start-submit-btn');
// quiz
const surahNameSpan = document.getElementById('surah-name');
const answerInput = document.getElementById('answer-input');
const quizSubmitBtn = document.getElementById('quiz-submit-btn');
const quizNextBtn = document.getElementById('quiz-next-btn');

/* --- VARIABLES --- */
let startingSurah, endingSurah;

/* --- FUNCTIONS --- */
function resetState() {
  quizSubmitBtn.style.display = "block";
  quizNextBtn.style.display = "none";
  
  answerInput.value = "";
  answerInput.style.backgroundColor = "#fff";
}

function handleAnswerSubmit(surahIndex) {
  quizSubmitBtn.style.display = "none";
  quizNextBtn.style.display = "block";

  const isRightAnswer = Number(answerInput.value) === surahIndex;
  answerInput.style.backgroundColor = isRightAnswer ? "green" : "red";
}

function startQuiz() {
  resetState();

  const randomSurah = getRandomSurah(allSurahs);
  // inject surah name in the HTML page
  surahNameSpan.textContent = randomSurah.name;
  // submit-btn event listener get auto-removed after it runs once
  quizSubmitBtn.addEventListener("click", () => handleAnswerSubmit(randomSurah.index), { once: true });
}

// initialize start menu
startingSurahSelect.innerHTML = endingSurahSelect.innerHTML = allSurahs.map(({ name, index }) => `
  <option value='${index}'>${index} - ${name}</option>
`).join('\n')

startSubmitBtn.addEventListener('click', () => {
  startingSurah = allSurahs.find(({ index }) => index === Number(startingSurahSelect.value));
  endingSurah = allSurahs.find(({ index }) => index === Number(endingSurahSelect.value));
  console.log(startingSurah, endingSurah);
})

quizNextBtn.addEventListener("click", () => {
  startQuiz();
});

// startQuiz();