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

// results menu
const resultsMenu = document.querySelector('.results');
const finalScoreSpan = document.getElementById('final-score');
const resultsMistakesContainer = document.getElementById('results-mistakes-container');
const resultsMistakesList = document.getElementById('results-mistakes-list');
const restartBtn = document.getElementById('restart-btn');

/* --- GLOBAL VARIABLES --- */
let startChapter, endChapter, quizCurrentChapter;
let quizChaptersShuffled = [];
let quizScore = 0;
let quizCounter = 0;
let chapterWrongAnswers = [];

/* --- FUNCTIONS --- */
/** @param {HTMLElement} element */
function hide(element) { element.classList.add("hidden"); }

/** @param {HTMLElement} element */
function show(element) { element.classList.remove("hidden"); }

/** @param {HTMLElement} element */
function renderScore(element) { element.textContent = `${quizScore}/${quizChaptersShuffled.length}`; }

function handleAnswerSubmit() {
  const isRightAnswer = Number(answerInput.value) === quizCurrentChapter.index;
  if (isRightAnswer) {
    answerInput.classList.add('bg-green');
    quizScore++;
    renderScore(quizScoreEl);
  } else {
    answerInput.classList.add('bg-red');
    
    show(answerHintContainer);
    answerHint.textContent = quizCurrentChapter.index;

    chapterWrongAnswers.push(quizCurrentChapter);
  }

  hide(quizSubmitBtn);
  show(quizNextBtn);
}

function renderEndScreen() {
  hide(startMenu);
  hide(quizMenu);
  show(resultsMenu);

  renderScore(finalScoreSpan);

  if (chapterWrongAnswers.length !== 0) {
    show(resultsMistakesContainer);
    resultsMistakesList.innerHTML = chapterWrongAnswers
      .sort((chapterA, chapterB) => chapterA.index - chapterB.index)
      .map(({ name, index }) => `<li>${name} &rarr; ${index}</li>`)
      .join('\n');
  }
}

function renderNextChapter() {
  if (quizCounter === quizChaptersShuffled.length) {
    renderEndScreen();
  } else {
    answerInput.value = '';
    answerInput.classList.remove('bg-green', 'bg-red');
    
    hide(answerHintContainer);

    hide(quizNextBtn);
    show(quizSubmitBtn);

    quizCurrentChapter = quizChaptersShuffled[quizCounter];
    quizCounter++;
    // render quiz count, score, and chapter name in the HTML page
    quizCountEl.textContent = `${quizCounter}/${quizChaptersShuffled.length}`;
    renderScore(quizScoreEl);
    chapterNameSpan.textContent = quizCurrentChapter.name;
  }
}

function startQuiz() {
  hide(startMenu);
  show(quizMenu);
  renderNextChapter();
}

// initialize start menu
const chaptersOptionsHTML = allChapters.map(({ name, index }) => `<option value='${index}'>${index} - ${name}</option>`).join('\n');
startChapterSelect.innerHTML = endChapterSelect.innerHTML = chaptersOptionsHTML;

/* --- BUTTONS CLICK EVENT LISTENERS --- */
startSubmitBtn.addEventListener('click', () => {
  startChapter = allChapters.find(({ index }) => index === Number(startChapterSelect.value));
  endChapter = allChapters.find(({ index }) => index === Number(endChapterSelect.value));
  if (startChapter.index >= endChapter.index) alert('start surah must be before end surah'); // TODO: translate alert
  else { // start quiz
    quizChaptersShuffled = getChaptersShuffled(startChapter, endChapter);
    startQuiz();
  }
})

answerInput.addEventListener("keydown", (e) => { // if pressing enter, click the button that is not hidden
  if (e.code === "Enter") [quizSubmitBtn, quizNextBtn].find((btn) => !btn.classList.contains("hidden")).click();
});

quizSubmitBtn.addEventListener("click", () => handleAnswerSubmit());

quizNextBtn.addEventListener("click", () => renderNextChapter());

restartBtn.addEventListener("click", () => location.reload());