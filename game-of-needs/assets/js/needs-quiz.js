const QUESTIONS_PATH = "../data/areas-questions.json";
const AREA_STORAGE_KEY = "game-of-needs-selected-area";

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  const areaParam = urlParams.get("area");

  if (!areaParam) {
    document.body.innerHTML =
      "<main class=\"quiz-container card\"><p>Área não especificada. Volte e escolha uma opção.</p></main>";
    return;
  }

  localStorage.setItem(AREA_STORAGE_KEY, areaParam);

  const questionTextEl = document.getElementById("question-text");
  const optionsContainerEl = document.getElementById("options-container");
  const progressEl = document.getElementById("progress");
  const nextBtn = document.getElementById("next-btn");
  const areaLabelEl = document.getElementById("quiz-area-label");
  const progressBarEl = document.getElementById("quiz-progress-bar");

  if (!questionTextEl || !optionsContainerEl || !progressEl || !nextBtn || !progressBarEl) {
    return;
  }

  const areaKeyMap = {
    "vida-espiritual": "vida_espiritual_proposito",
    casamento: "casamento_relacionamento",
    "vida-espiritual-do-casal": "vida_espiritual_do_casal",
    sexualidade: "sexualidade",
    familia: "familia",
    financas: "financas",
    trabalho: "trabalho",
    "saude-emocional": "saude-emocional",
    "habitos-vicios": "habitos-vicios",
    produtividade: "produtividade",
    autoestima: "autoestima",
    "vida-social": "vida-social",
    "projetos-sonhos": "projetos-sonhos",
    contribuicao: "contribuicao",
  };

  const needAliases = {
    seguranca: "seguranca",
    variedade: "variedade",
    estimulo: "variedade",
    significado: "significado",
    importancia: "significado",
    conexao: "conexao",
    relacionamento: "conexao",
    crescimento: "crescimento",
    contribuicao: "contribuicao",
    servico: "contribuicao",
  };

  const needsScores = Object.fromEntries(
    Array.from(new Set(Object.values(needAliases))).map((key) => [key, []])
  );

  let quizQuestions = [];
  let currentQuestionIndex = 0;
  let selectedScore = null;

  function normalizeNeedKey(label = "") {
    const ascii = label
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    for (const alias in needAliases) {
      if (ascii.includes(alias)) {
        return needAliases[alias];
      }
    }

    return null;
  }

  async function loadQuestions() {
    try {
      const response = await fetch(QUESTIONS_PATH);
      if (!response.ok) {
        throw new Error("Falha ao acessar o banco de perguntas.");
      }

      const allAreas = await response.json();
      const areaKey = areaKeyMap[areaParam] || areaParam;
      const areaData = allAreas[areaKey];

      if (!areaData || !Array.isArray(areaData.perguntas)) {
        throw new Error(`Perguntas para "${areaParam}" não encontradas.`);
      }

      quizQuestions = areaData.perguntas;
      if (areaLabelEl) {
        areaLabelEl.textContent = `Avaliando a Área: ${areaData.area_nome}`;
      }

      displayQuestion();
    } catch (error) {
      console.error(error);
      questionTextEl.textContent =
        "Não foi possível carregar as perguntas. Tente novamente.";
    }
  }

  function displayQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
      finishQuiz();
      return;
    }

    updateProgress();

    const question = quizQuestions[currentQuestionIndex];
    questionTextEl.textContent = question.pergunta;
    optionsContainerEl.innerHTML = "";
    selectedScore = null;
    nextBtn.disabled = true;

    const answerOptions = [
      { label: question.opcoes.destrutiva, score: 2 },
      { label: question.opcoes.neutra, score: 5 },
      { label: question.opcoes.construtiva, score: 10 },
    ];

    answerOptions.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-btn";
      button.textContent = option.label;
      button.dataset.score = String(option.score);

      button.addEventListener("click", () => {
        optionsContainerEl
          .querySelectorAll(".option-btn")
          .forEach((btn) => btn.classList.remove("selected"));
        button.classList.add("selected");
        selectedScore = option.score;
        nextBtn.disabled = false;
      });

      optionsContainerEl.appendChild(button);
    });
  }

  function handleNextQuestion() {
    if (selectedScore === null) {
      return;
    }

    const currentQuestion = quizQuestions[currentQuestionIndex];
    const normalizedNeed = normalizeNeedKey(currentQuestion.necessidade);
    if (normalizedNeed && needsScores[normalizedNeed]) {
      needsScores[normalizedNeed].push(selectedScore);
    }

    currentQuestionIndex += 1;
    displayQuestion();
  }

  function updateProgress() {
    const total = quizQuestions.length || 1;
    const progressPercent = ((currentQuestionIndex + 1) / total) * 100;
    progressEl.textContent = `Pergunta ${currentQuestionIndex + 1} de ${total}`;
    progressBarEl.style.width = `${progressPercent}%`;
  }

  function calculateAverage(scores = []) {
    if (!scores.length) {
      return 0;
    }
    const total = scores.reduce((sum, value) => sum + value, 0);
    return Number((total / scores.length).toFixed(1));
  }

  function finishQuiz() {
    const averages = {
      seguranca: calculateAverage(needsScores.seguranca),
      variedade: calculateAverage(needsScores.variedade),
      significado: calculateAverage(needsScores.significado),
      conexao: calculateAverage(needsScores.conexao),
      crescimento: calculateAverage(needsScores.crescimento),
      contribuicao: calculateAverage(needsScores.contribuicao),
    };

    const queryParams = new URLSearchParams({
      area: areaParam,
      certainty: averages.seguranca,
      variety: averages.variedade,
      significance: averages.significado,
      connection: averages.conexao,
      growth: averages.crescimento,
      contribution: averages.contribuicao,
    });

    window.location.href = `needs-results.html?${queryParams.toString()}`;
  }

  nextBtn.addEventListener("click", handleNextQuestion);
  loadQuestions();
});
