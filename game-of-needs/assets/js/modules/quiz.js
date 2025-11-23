const QUESTIONS_PATH = "../data/questions.json";
const ANSWERS_KEY = "gameOfNeeds_answers";

const progressSlot = document.querySelector("section[aria-live='polite'] > div");
const questionSlot = document.querySelector('section[aria-label="Question area"] > div');

let questions = [];
let filteredQuestions = [];
let currentIndex = 0;
let answers = {};

let progressBar = null;
let progressMeta = null;
let questionContainer = null;
let warningElement = null;
let nextButton = null;
let backButton = null;
let warningTimeout = null;

function loadStoredAnswers() {
  const raw = localStorage.getItem(ANSWERS_KEY);
  if (!raw) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem(ANSWERS_KEY);
    return {};
  }
}

function persistAnswers() {
  localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
}

function getSelectedArea() {
  return (
    localStorage.getItem("gameOfNeeds_selectedArea") ||
    localStorage.getItem("game-of-needs-selected-area") ||
    ""
  );
}

function createProgressBar() {
  if (!progressSlot) {
    return;
  }

  progressSlot.innerHTML = "";
  const meta = document.createElement("p");
  meta.className = "text-muted";
  meta.textContent = "Carregando perguntas...";
  progressMeta = meta;
  progressSlot.appendChild(meta);

  const wrapper = document.createElement("div");
  wrapper.className = "progress mt-sm";
  progressBar = document.createElement("div");
  progressBar.id = "progress-bar";
  progressBar.style.width = "0%";
  progressBar.style.transition = "width 0.4s ease";
  wrapper.appendChild(progressBar);
  progressSlot.appendChild(wrapper);
}

function buildQuestionShell() {
  if (!questionSlot) {
    return;
  }

  questionSlot.innerHTML = "";

  questionContainer = document.createElement("div");
  questionContainer.id = "question-container";
  questionContainer.className = "card-animated";
  questionSlot.appendChild(questionContainer);

  warningElement = document.createElement("p");
  warningElement.className = "text-danger mt-sm";
  warningElement.style.transition = "opacity 0.3s ease";
  warningElement.style.opacity = "0";
  questionSlot.appendChild(warningElement);

  const navigation = document.createElement("div");
  navigation.className = "quiz-navigation mt-sm";

  backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "btn btn-secondary";
  backButton.textContent = "Back";
  backButton.addEventListener("click", handleBack);
  navigation.append(backButton);

  nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "btn btn-primary";
  nextButton.textContent = "Next";
  nextButton.disabled = true;
  nextButton.addEventListener("click", handleNext);
  navigation.append(nextButton);

  questionSlot.appendChild(navigation);
}

function showWarning(message) {
  if (!warningElement) {
    return;
  }

  warningElement.textContent = message;
  warningElement.style.opacity = "1";
  if (warningTimeout) {
    clearTimeout(warningTimeout);
  }

  warningTimeout = setTimeout(() => {
    warningElement.style.opacity = "0";
  }, 1500);
}

function triggerShake() {
  if (!progressSlot) {
    return;
  }

  progressSlot.classList.add("shake");
  setTimeout(() => progressSlot.classList.remove("shake"), 400);
}

function getAnswerValue(question) {
  if (!question) {
    return undefined;
  }

  const entry = answers[question.id];
  if (entry === undefined || entry === null) {
    return undefined;
  }

  if (typeof entry === "object" && "value" in entry) {
    return Number(entry.value);
  }

  return Number(entry);
}

function storeAnswer(question, value) {
  answers[question.id] = {
    questionId: question.id,
    area: question.area,
    need: question.need,
    value: Number(value),
  };
  persistAnswers();
}

function renderOptions(question) {
  const selectedValue = getAnswerValue(question);

  const scaleWrapper = document.createElement("div");
  scaleWrapper.className = "quiz-scale mt-sm";
  scaleWrapper.setAttribute("role", "radiogroup");
  scaleWrapper.setAttribute("aria-label", "Resposta de 0 a 10");

  for (let i = 0; i <= 10; i += 1) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "btn btn-secondary";
    option.dataset.value = String(i);
    option.textContent = String(i);
    option.setAttribute("aria-pressed", "false");

    if (selectedValue === i) {
      option.classList.add("is-selected");
      option.setAttribute("aria-pressed", "true");
    }

    option.addEventListener("click", () => {
      storeAnswer(question, i);
      highlightOption(scaleWrapper, question.id, i);
      updateProgressBar();
      updateNavigation();
    });

    scaleWrapper.appendChild(option);
  }

  return scaleWrapper;
}

function animateQuestionTransition(targetIndex) {
  if (!questionContainer) {
    currentIndex = targetIndex;
    renderQuestion();
    return;
  }

  questionContainer.classList.remove("fade-in");
  questionContainer.classList.add("fade-out");

  setTimeout(() => {
    currentIndex = targetIndex;
    renderQuestion();
    questionContainer.classList.remove("fade-out");
    questionContainer.classList.add("fade-in");

    setTimeout(() => {
      questionContainer?.classList.remove("fade-in");
    }, 400);
  }, 300);
}

function highlightOption(wrapper, questionId, value) {
  wrapper.querySelectorAll("[data-value]").forEach((button) => {
    const matches = button.dataset.value === String(value);
    button.classList.toggle("is-selected", matches);
    button.setAttribute("aria-pressed", matches ? "true" : "false");
  });
}

function updateProgressBar() {
  if (!progressBar || filteredQuestions.length === 0) {
    return;
  }

  const percent = ((currentIndex + 1) / filteredQuestions.length) * 100;
  progressBar.style.width = `${percent}%`;
}

function updateNavigation() {
  const question = filteredQuestions[currentIndex];
  const answered = getAnswerValue(question) !== undefined;
  nextButton.disabled = !answered;
  backButton.disabled = currentIndex === 0;

  if (currentIndex >= filteredQuestions.length - 1) {
    nextButton.textContent = "See Results";
  } else {
    nextButton.textContent = "Next";
  }
}

function renderQuestion() {
  if (!questionContainer || filteredQuestions.length === 0) {
    return;
  }

  const question = filteredQuestions[currentIndex];
  questionContainer.innerHTML = "";

  if (progressMeta) {
    progressMeta.textContent = `Progresso: ${currentIndex + 1} / ${filteredQuestions.length}`;
  }

  const title = document.createElement("p");
  title.className = "text-muted";
  title.textContent = `Pergunta ${currentIndex + 1} de ${filteredQuestions.length}`;
  questionContainer.appendChild(title);

  const text = document.createElement("h3");
  text.textContent = question.text;
  questionContainer.appendChild(text);

  const options = renderOptions(question);
  questionContainer.appendChild(options);

  updateProgressBar();
  updateNavigation();
}

function handleNext() {
  const question = filteredQuestions[currentIndex];
  if (!question) {
    return;
  }

  if (getAnswerValue(question) === undefined) {
    showWarning("Selecione um valor antes de continuar.");
    triggerShake();
    return;
  }

  if (currentIndex >= filteredQuestions.length - 1) {
    window.location.href = "resultado.html";
    return;
  }

  animateQuestionTransition(currentIndex + 1);
}

function handleBack() {
  if (currentIndex === 0) {
    return;
  }

  animateQuestionTransition(currentIndex - 1);
}

async function loadQuestions() {
  const response = await fetch(QUESTIONS_PATH);
  if (!response.ok) {
    throw new Error("Unable to load questions.");
  }

  const payload = await response.json();
  return Array.isArray(payload.questions) ? payload.questions : [];
}

async function startQuiz() {
  if (!progressSlot || !questionSlot) {
    return;
  }

  createProgressBar();
  buildQuestionShell();

  const area = getSelectedArea();
  if (!area) {
    showWarning("Selecione uma área antes de iniciar.");
    return;
  }

  try {
    questions = await loadQuestions();
  } catch (error) {
    console.error("Quiz load failed:", error);
    showWarning("Não foi possível carregar as perguntas.");
    return;
  }

  filteredQuestions = questions.filter((item) => item.area === area);
  if (filteredQuestions.length === 0) {
    showWarning("Nenhuma pergunta disponível para essa área.");
    return;
  }

  answers = loadStoredAnswers();
  currentIndex = 0;
  renderQuestion();
}

const initQuiz = startQuiz;

export { startQuiz, initQuiz };
