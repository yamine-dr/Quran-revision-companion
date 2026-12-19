import { allChapters, getChaptersShuffled } from './QuranChapters.js';

/* --- DOM ELEMENTS --- */
// start menu
const startMenu = document.querySelector('.start-menu');
const startChapterSelect = document.getElementById('start-surah');
const endChapterSelect = document.getElementById('end-surah');
const startSubmitBtn = document.getElementById('start-submit-btn');
// quiz menu
const quizMenu = document.querySelector('.quiz');
const quizCountEl = document.getElementById('quiz-count');
const quizScoreEl = document.getElementById('quiz-score');
const chapterNameSpan = document.getElementById('surah-name');

const answerInput = document.getElementById('answer-input');
const answerHintContainer = document.getElementById('answer-hint-container');
const answerHint = document.getElementById('answer-hint');

const quizSubmitBtn = document.getElementById('quiz-submit-btn');
const quizNextBtn = document.getElementById('quiz-next-btn');

/* --- GLOBAL VARIABLES --- */
let startChapter, endChapter, quizCurrentChapter;
let quizChaptersShuffled = [];
let quizScore = 0;
let quizCounter = 0;

/* --- FUNCTIONS --- */
/** @param {HTMLElement} element */
function hide(element) { element.classList.add("hidden"); }

/** @param {HTMLElement} element */
function show(element) { element.classList.remove("hidden"); }

function renderScore() { quizScoreEl.textContent = `${quizScore}/${quizChaptersShuffled.length}`; }

function renderNextChapter() {
  if (quizCounter === quizChaptersShuffled.length) {
    // TODO: END OF QUIZ -> SHOW RESULTS
  } else {
    answerInput.value = '';
    answerInput.classList.remove('bg-green', 'bg-red');
    
    hide(answerHintContainer);

    hide(quizNextBtn);
    show(quizSubmitBtn);

    quizCurrentChapter = quizChaptersShuffled[quizCounter];
    quizCounter++;
    // inject quiz count, score, and chapter name in the HTML page
    quizCountEl.textContent = `${quizCounter}/${quizChaptersShuffled.length}`;
    renderScore();
    chapterNameSpan.textContent = quizCurrentChapter.name;
  }
}

function startQuiz() {
  hide(startMenu);
  show(quizMenu);
  renderNextChapter();
}

// initialize start menu
startChapterSelect.innerHTML = endChapterSelect.innerHTML = allChapters.map(({ name, index }) => `
  <option value='${index}'>${index} - ${name}</option>
`).join('\n')

startSubmitBtn.addEventListener('click', () => {
  startChapter = allChapters.find(({ index }) => index === Number(startChapterSelect.value));
  endChapter = allChapters.find(({ index }) => index === Number(endChapterSelect.value));
  if (startChapter.index >= endChapter.index) alert('start surah must be before end surah');
  else { // start quiz
    quizChaptersShuffled = getChaptersShuffled(startChapter, endChapter);
    startQuiz();
  }
})

quizSubmitBtn.addEventListener("click", () => {
  const isRightAnswer = Number(answerInput.value) === quizCurrentChapter.index;
  if (isRightAnswer) {
    answerInput.classList.add('bg-green');
    quizScore++;
    renderScore();
  } else {
    answerInput.classList.add('bg-red');
    
    show(answerHintContainer);
    answerHint.textContent = quizCurrentChapter.index;
  }

  hide(quizSubmitBtn);
  show(quizNextBtn);
});

quizNextBtn.addEventListener("click", () => {
  renderNextChapter();
});