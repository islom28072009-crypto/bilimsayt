const params = new URLSearchParams(location.search);
const subject = window.quizBank[params.get("subject")];
const skillTest = window.skillTestBank[params.get("test")];
const title = document.querySelector("#quiz-page-title");
const description = document.querySelector("#quiz-page-description");
const setup = document.querySelector("#quiz-setup");
const backLink = document.querySelector(".quiz-back-link");
const topic = document.querySelector("#quiz-topic");
const difficulty = document.querySelector("#quiz-difficulty");
const countSelect = document.querySelector("#quiz-count");
const availableLabel = document.querySelector("#quiz-available");
const session = document.querySelector("#quiz-session");
const progress = document.querySelector("#quiz-progress");
const contextText = document.querySelector("#quiz-context");
const questionText = document.querySelector("#quiz-question");
const optionsContainer = document.querySelector("#quiz-options");
const feedback = document.querySelector("#quiz-feedback");
const nextButton = document.querySelector("#quiz-next");
const exitButton = document.querySelector("#quiz-exit");
const result = document.querySelector("#quiz-result");
const difficultyField = document.querySelector("#quiz-difficulty-field");
const countField = document.querySelector("#quiz-count-field");
const topicField = document.querySelector("#quiz-topic-field");
const startButton = setup.querySelector('[type="submit"]');
const timerDisplay = document.querySelector("#quiz-timer");
const memoryPrompt = document.querySelector("#quiz-memory-prompt");

if (skillTest) {
  document.title = `Bilim — ${skillTest.title}`;
  title.textContent = skillTest.title;
  description.textContent = skillTest.description;
  backLink.href = "index.html#foydali-testlar";
  backLink.textContent = "← Foydali testlarga qaytish";
  difficultyField.hidden = true;
  countField.hidden = true;
  topicField.hidden = true;
  availableLabel.textContent = skillTest.notice;
  startButton.textContent = "Boshlash";
} else if (!subject) {
  title.textContent = "Fan topilmadi";
  description.textContent = "Bosh sahifaga qaytib, mavjud fanlardan birini tanlang.";
  setup.hidden = true;
} else {
  document.title = `Bilim — ${subject.title} testi`;
  title.textContent = `${subject.title} testi`;
  description.textContent = `${subject.questions.length} ta savol mavzular va darajalar bo‘yicha ajratilgan.`;
  [...new Set(subject.questions.map((question) => question.topic))].sort((first, second) =>
    first.localeCompare(second, "uz")
  ).forEach((topicName) => {
    const option = document.createElement("option");
    option.value = topicName;
    option.textContent = topicName;
    topic.append(option);
  });
  const requestedTopic = params.get("topic");
  if (requestedTopic && [...topic.options].some((option) => option.value === requestedTopic)) {
    topic.value = requestedTopic;
  }
}

const customQuizSelects = [];

function enhanceQuizSelect(select) {
  const field = select.closest(".quiz-page-field");
  const label = field.querySelector(".quiz-page-field-label");
  const control = document.createElement("div");
  control.className = "quiz-select-control";

  const trigger = document.createElement("button");
  trigger.className = "quiz-select-trigger";
  trigger.type = "button";
  trigger.id = `${select.id}-trigger`;
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");

  const value = document.createElement("span");
  value.className = "quiz-select-value";
  const arrow = document.createElement("span");
  arrow.className = "quiz-select-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "⌄";
  trigger.append(value, arrow);

  const menu = document.createElement("div");
  menu.className = "quiz-select-menu";
  menu.id = `${select.id}-options`;
  menu.setAttribute("role", "listbox");
  menu.setAttribute("aria-labelledby", label.id);
  menu.hidden = true;
  trigger.setAttribute("aria-controls", menu.id);
  select.classList.add("quiz-native-select");
  select.setAttribute("aria-hidden", "true");
  select.tabIndex = -1;
  control.append(trigger, menu);
  field.append(control);

  function closeMenu(restoreFocus = false) {
    menu.hidden = true;
    control.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger.focus();
  }

  function sync() {
    const selectedOption = select.selectedOptions[0];
    value.textContent = selectedOption?.textContent || "Tanlang";
    trigger.setAttribute("aria-label", `${label.textContent}: ${value.textContent}`);
    trigger.disabled = select.disabled || !selectedOption;
    menu.replaceChildren();

    [...select.options].forEach((option, index) => {
      const item = document.createElement("button");
      item.className = "quiz-select-option";
      item.type = "button";
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", String(option.selected));
      item.tabIndex = option.selected ? 0 : -1;
      item.disabled = option.disabled;
      item.textContent = option.textContent;
      item.addEventListener("click", () => {
        select.selectedIndex = index;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        syncQuizSelects();
        closeMenu(true);
      });
      item.addEventListener("keydown", (event) => {
        const availableOptions = [...menu.querySelectorAll(".quiz-select-option:not(:disabled)")];
        const currentIndex = availableOptions.indexOf(item);
        let nextIndex = currentIndex;
        if (event.key === "ArrowDown") nextIndex = Math.min(currentIndex + 1, availableOptions.length - 1);
        else if (event.key === "ArrowUp") nextIndex = Math.max(currentIndex - 1, 0);
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = availableOptions.length - 1;
        else if (event.key === "Escape") {
          event.preventDefault();
          closeMenu(true);
          return;
        } else {
          return;
        }
        event.preventDefault();
        availableOptions[nextIndex]?.focus();
      });
      menu.append(item);
    });
  }

  function openMenu(focusSelected = false) {
    if (trigger.disabled) return;
    sync();
    menu.hidden = false;
    control.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    if (focusSelected) {
      menu.querySelector('[aria-selected="true"]')?.focus();
    } else {
      menu.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
    }
  }

  trigger.addEventListener("click", () => {
    if (menu.hidden) openMenu();
    else closeMenu();
  });
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(true);
    } else if (event.key === "Escape" && !menu.hidden) {
      event.preventDefault();
      closeMenu();
    }
  });
  control.addEventListener("focusout", () => {
    window.setTimeout(() => {
      if (!control.contains(document.activeElement)) closeMenu();
    });
  });

  const customSelect = { control, sync, closeMenu };
  customQuizSelects.push(customSelect);
  sync();
  return customSelect;
}

function syncQuizSelects() {
  customQuizSelects.forEach(({ sync }) => sync());
}

if (subject) {
  [topic, difficulty, countSelect].forEach(enhanceQuizSelect);
  document.addEventListener("pointerdown", (event) => {
    customQuizSelects.forEach(({ control, closeMenu }) => {
      if (!control.contains(event.target)) closeMenu();
    });
  });
}

let questions = [];
let currentIndex = 0;
let score = 0;
let answeredCount = 0;
let answered = false;
let answerReview = [];
let timerInterval = null;
let memoryInterval = null;
let remainingSeconds = 0;
let timerExpired = false;

function getAvailableQuestions() {
  if (skillTest) return skillTest.questions;
  if (!subject) return [];
  return subject.questions.filter((question) =>
    (topic.value === "all" || question.topic === topic.value) &&
    (difficulty.value === "mixed" || question.difficulty === difficulty.value)
  );
}

function updateCountOptions() {
  if (skillTest) return;
  const availableCount = getAvailableQuestions().length;
  const previousCount = Number(countSelect.value) || 10;
  const maxCount = Math.min(35, availableCount);
  countSelect.replaceChildren();
  [5, 10, 15, 20, 25, 30, 35].filter((count) => count <= maxCount).forEach((count) => {
    const option = document.createElement("option");
    option.value = count.toString();
    option.textContent = `${count} ta savol`;
    countSelect.append(option);
  });
  if (!countSelect.options.length && maxCount > 0) {
    const option = document.createElement("option");
    option.value = maxCount.toString();
    option.textContent = `${maxCount} ta savol`;
    countSelect.append(option);
  }
  if (maxCount === 0) {
    countSelect.disabled = true;
    startButton.disabled = true;
    availableLabel.textContent = "Bu mavzu va darajada hozircha savol yo‘q. Boshqa mavzu yoki darajani tanlang.";
    syncQuizSelects();
    return;
  }
  countSelect.disabled = false;
  startButton.disabled = false;
  const countOptions = [...countSelect.options];
  const preferredCount = countOptions
    .filter((option) => Number(option.value) <= Math.min(10, maxCount))
    .pop()?.value || countOptions[0]?.value;
  countSelect.value = countOptions.some((option) => Number(option.value) === previousCount)
    ? previousCount.toString()
    : preferredCount;
  availableLabel.textContent = `${availableCount} ta savol mavjud${topic.value !== "all" ? ` · ${topic.value}` : ""}.`;
  syncQuizSelects();
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const otherIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[otherIndex]] = [shuffled[otherIndex], shuffled[index]];
  }
  return shuffled;
}

function showResult() {
  window.clearInterval(timerInterval);
  window.clearInterval(memoryInterval);
  try {
    window.sessionStorage.setItem("bilim-skip-site-intro-on-return", "1");
  } catch {
    // Keep normal navigation if this browser blocks session storage.
  }
  timerInterval = null;
  memoryInterval = null;
  timerDisplay.hidden = true;
  memoryPrompt.hidden = true;
  optionsContainer.hidden = false;
  session.hidden = true;
  result.hidden = false;
  result.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = score === questions.length && answeredCount === questions.length
    ? "Ajoyib natija!"
    : "Test yakunlandi!";
  const summary = document.createElement("p");
  summary.textContent = `${answeredCount} ta ishlangan savoldan ${score} tasiga to‘g‘ri javob berdingiz.`;
  const percent = answeredCount ? Math.round((score / answeredCount) * 100) : 0;
  const scorePercent = document.createElement("p");
  scorePercent.className = "quiz-score-percent";
  scorePercent.textContent = `Natija: ${percent}%`;
  result.append(heading, summary, scorePercent);

  if (skillTest) {
    const assessment = document.createElement("p");
    assessment.className = "skill-test-result";
    assessment.textContent = `${skillTest.notice} ${timerExpired ? "Vaqt tugadi; natija ishlangan savollar bo‘yicha hisoblandi." : ""}`;
    result.append(assessment);
  }

  if (answerReview.length === 0) {
    const emptyReview = document.createElement("p");
    emptyReview.className = "quiz-review-empty";
    emptyReview.textContent = "Natijalarni ko‘rish uchun kamida bitta savolga javob bering.";
    result.append(emptyReview);
  } else {
    [
      { isCorrect: true, title: "To‘g‘ri javoblar" },
      { isCorrect: false, title: "Xato javoblar" }
    ].forEach(({ isCorrect, title: sectionTitle }) => {
      const entries = answerReview.filter((answer) => answer.isCorrect === isCorrect);
      if (entries.length === 0) return;

      const section = document.createElement("section");
      section.className = `quiz-review-section ${isCorrect ? "is-correct" : "is-incorrect"}`;
      const sectionHeading = document.createElement("h3");
      sectionHeading.textContent = `${sectionTitle} (${entries.length})`;
      const list = document.createElement("ol");
      list.className = "quiz-review-list";

      entries.forEach((answer) => {
        const item = document.createElement("li");
        const question = document.createElement("strong");
        question.className = "quiz-review-question";
        question.textContent = answer.question;
        const selected = document.createElement("span");
        selected.className = "quiz-review-answer";
        selected.textContent = `Sizning javobingiz: ${answer.selectedAnswer}`;
        item.append(question, selected);

        if (!answer.isCorrect) {
          const correctAnswer = document.createElement("span");
          correctAnswer.className = "quiz-review-correct-answer";
          correctAnswer.textContent = `To‘g‘ri javob: ${answer.correctAnswer}`;
          item.append(correctAnswer);
        }
        if (answer.explanation) {
          const explanation = document.createElement("span");
          explanation.className = "quiz-review-explanation";
          explanation.textContent = `Izoh: ${answer.explanation}`;
          item.append(explanation);
        }
        list.append(item);
      });

      section.append(sectionHeading, list);
      result.append(section);
    });
  }

  const retry = document.createElement("button");
  retry.className = "quiz-restart";
  retry.type = "button";
  retry.textContent = "Yana test ishlash";
  retry.addEventListener("click", () => {
    result.hidden = true;
    setup.hidden = false;
    if (subject) updateCountOptions();
  });
  result.append(retry);
}

function renderQuestion() {
  window.clearInterval(memoryInterval);
  memoryInterval = null;
  const question = questions[currentIndex];
  contextText.textContent = skillTest?.context || "";
  contextText.hidden = !skillTest?.context;
  answered = false;
  progress.textContent = `Savol ${currentIndex + 1} / ${questions.length}`;
  questionText.textContent = question.text;
  feedback.textContent = "";
  feedback.className = "quiz-feedback";
  nextButton.disabled = true;
  nextButton.textContent = currentIndex === questions.length - 1 ? "Natijani ko‘rish" : "Keyingi savol →";
  optionsContainer.replaceChildren();
  optionsContainer.hidden = Boolean(question.memorize);
  if (question.memorize) {
    let secondsLeft = 6;
    memoryPrompt.hidden = false;
    memoryPrompt.textContent = `Eslab qoling (${secondsLeft}): ${question.memorize}`;
    memoryInterval = window.setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft === 0) {
        window.clearInterval(memoryInterval);
        memoryInterval = null;
        memoryPrompt.hidden = true;
        optionsContainer.hidden = false;
        optionsContainer.querySelectorAll("button").forEach((button) => {
          button.disabled = false;
        });
        return;
      }
      memoryPrompt.textContent = `Eslab qoling (${secondsLeft}): ${question.memorize}`;
    }, 1000);
  } else {
    memoryPrompt.hidden = true;
  }

  const options = shuffle(question.options);
  options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = option;
    button.disabled = Boolean(question.memorize);
    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const isCorrect = option === question.answer;
      if (isCorrect) score += 1;
      answeredCount += 1;
      answerReview.push({
        question: question.text,
        selectedAnswer: option,
        correctAnswer: question.answer,
        explanation: question.explanation,
        isCorrect
      });
      optionsContainer.querySelectorAll("button").forEach((choice) => {
        choice.disabled = true;
        if (choice.textContent === question.answer) choice.classList.add("correct");
        else if (choice === button) choice.classList.add("incorrect");
      });
      feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-incorrect"}`;
      const explanation = question.explanation ? ` ${question.explanation}` : "";
      feedback.textContent = isCorrect
        ? `To‘g‘ri javob!${explanation}`
        : `Noto‘g‘ri. To‘g‘ri javob: ${question.answer}.${explanation}`;
      nextButton.disabled = false;
    });
    optionsContainer.append(button);
  });
}

difficulty.addEventListener("change", updateCountOptions);
topic.addEventListener("change", updateCountOptions);
function renderTimer() {
  const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, "0");
  const seconds = (remainingSeconds % 60).toString().padStart(2, "0");
  timerDisplay.textContent = `Qolgan vaqt: ${minutes}:${seconds}`;
}

function startTimer() {
  if (!skillTest || !skillTest.timeLimit) return;
  window.clearInterval(timerInterval);
  remainingSeconds = skillTest.timeLimit;
  timerExpired = false;
  renderTimer();
  timerDisplay.hidden = false;
  timerInterval = window.setInterval(() => {
    remainingSeconds -= 1;
    renderTimer();
    if (remainingSeconds <= 0) {
      timerExpired = true;
      showResult();
    }
  }, 1000);
}

setup.addEventListener("submit", (event) => {
  event.preventDefault();
  const available = getAvailableQuestions();
  const requestedCount = skillTest ? available.length : Number(countSelect.value);
  if (!requestedCount || requestedCount > available.length) {
    availableLabel.textContent = "Tanlangan darajada savollar yetarli emas. Boshqa darajani tanlang.";
    return;
  }
  questions = shuffle(available).slice(0, requestedCount);
  currentIndex = 0;
  score = 0;
  answeredCount = 0;
  answerReview = [];
  setup.hidden = true;
  result.hidden = true;
  session.hidden = false;
  if (skillTest) startTimer();
  renderQuestion();
});

nextButton.addEventListener("click", () => {
  if (!answered) return;
  currentIndex += 1;
  if (currentIndex === questions.length) {
    if (subject) window.BilimStats.recordCompletedQuiz(params.get("subject"));
    showResult();
    return;
  }
  renderQuestion();
});

exitButton.addEventListener("click", () => {
  showResult();
});

if (subject) updateCountOptions();
