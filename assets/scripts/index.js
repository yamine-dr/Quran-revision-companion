import { getAllSurahs, getRandomSurah } from './surahs.js';

const surahs = await getAllSurahs();

// DOM elements
const startingSurahSelect = document.getElementById('starting-surah');
const surahNameSpan = document.getElementById('surah-name');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const nextBtn = document.getElementById('next-btn');

// initialize start menu
startingSurahSelect.innerHTML = surahs.map(({ name, index }) => `
  <option value='${index}'>${index} - ${name}</option>
`).join('\n')

function resetState() {
  submitBtn.style.display = "block";
  nextBtn.style.display = "none";
  
  answerInput.value = "";
  answerInput.style.backgroundColor = "#fff";
}

function handleAnswerSubmit(surahIndex) {
  submitBtn.style.display = "none";
  nextBtn.style.display = "block";

  const isRightAnswer = Number(answerInput.value) === surahIndex;
  answerInput.style.backgroundColor = isRightAnswer ? "green" : "red";
}

function startQuiz() {
  resetState();

  const randomSurah = getRandomSurah(surahs);
  // inject surah name in the HTML page
  surahNameSpan.textContent = randomSurah.name;
  // submit-btn event listener get auto-removed after it runs once
  submitBtn.addEventListener("click", () => handleAnswerSubmit(randomSurah.index), { once: true });
}

nextBtn.addEventListener("click", () => {
  startQuiz();
});

startQuiz();