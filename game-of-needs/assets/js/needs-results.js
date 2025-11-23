document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(location.search);
  const areaParam =
    params.get("area") || localStorage.getItem("game-of-needs-selected-area") || "";

  const certainty = Number(params.get("certainty") || 0);
  const variety = Number(params.get("variety") || 0);
  const significance = Number(params.get("significance") || 0);
  const connection = Number(params.get("connection") || 0);
  const growth = Number(params.get("growth") || 0);
  const contribution = Number(params.get("contribution") || 0);

  const areaTranslations = {
    "vida-espiritual": "Vida Espiritual & Propósito Pessoal",
    casamento: "Casamento / Relacionamento Amoroso",
    "vida-espiritual-do-casal": "Vida Espiritual do Casal",
    sexualidade: "Conexão, Intimidade & Sexualidade (Casais)",
    familia: "Família & Convivência Doméstica",
    financas: "Finanças & Segurança Material",
    trabalho: "Trabalho, Carreira & Negócios",
    "saude-emocional": "Saúde Emocional & Mentalidade",
    "habitos-vicios": "Hábitos, Telas & Vícios Modernos",
    produtividade: "Produtividade, Disciplina & Rotina",
    autoestima: "Autoestima, Identidade & Significado Pessoal",
    "vida-social": "Vida Social & Amizades",
    "projetos-sonhos": "Projetos Pessoais & Sonhos",
    contribuicao: "Contribuição, Impacto & Serviço ao Próximo",
  };

  const NEED_LABELS = {
    certainty: "Segurança / Certeza",
    variety: "Estímulo / Variedade",
    significance: "Importância / Significado",
    connection: "Amor & Conexão",
    growth: "Crescimento",
    contribution: "Contribuição",
  };

  try {
    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (user && user.name) {
      document.getElementById("user-greeting").textContent = `Parabéns, ${user.name}!`;
      document.getElementById("user-name").textContent = user.name;
      document.getElementById("user-city").textContent = user.city || "...";
    }
  } catch (error) {
    console.warn("Não foi possível carregar os dados do usuário.", error);
  }

  const titleEl = document.getElementById("main-title");
  const areaEvalEl = document.getElementById("area-evaluated");
  const dateEl = document.getElementById("evaluation-date");

  let feedbackMotor = { areas: {}, actions: {} };
  try {
    const response = await fetch("../data/feedbacks.json");
    if (!response.ok) {
      throw new Error("Falha ao carregar o motor de feedback.");
    }
    feedbackMotor = await response.json();
  } catch (error) {
    console.error("Erro ao carregar feedbacks.json:", error);
  }

  const activeAreaFeedback = feedbackMotor.areas?.[areaParam];
  const translatedArea =
    activeAreaFeedback?.nome || areaTranslations[areaParam] || areaParam || "Área não informada";

  if (titleEl) titleEl.textContent = `Resultado da Avaliação - ${translatedArea}`;
  if (areaEvalEl) areaEvalEl.textContent = translatedArea;
  if (dateEl) dateEl.textContent = new Date().toLocaleDateString("pt-BR");

  const getScoreColor = (score) => {
    if (score <= 3.9) return "#e57373";
    if (score <= 6.9) return "#ffb74d";
    return "#a5d6a7";
  };

  const scoreDisplays = [
    { id: "certainty-score", value: certainty },
    { id: "variety-score", value: variety },
    { id: "significance-score", value: significance },
    { id: "connection-score", value: connection },
    { id: "growth-score", value: growth },
    { id: "contribution-score", value: contribution },
  ];

  scoreDisplays.forEach(({ id, value }) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = value.toFixed(1);
    }
  });

  const scoreSlots = [
    { id: "certainty", score: certainty },
    { id: "variety", score: variety },
    { id: "significance", score: significance },
    { id: "connection", score: connection },
    { id: "growth", score: growth },
    { id: "contribution", score: contribution },
  ];

  const summaryTexts = {};

  const averageScore =
    scoreSlots.reduce((sum, current) => sum + current.score, 0) / scoreSlots.length || 0;

  window.needsResultsData = {
    certainty,
    variety,
    significance,
    connection,
    growth,
    contribution,
    average: Number(averageScore.toFixed(1)),
  };

  const severityCopy = {
    critico: {
      diagStatus: "está em estado crítico",
      consequenceLead: "O preço será alto:",
      escapesLead: "Fugas destrutivas mais prováveis:",
    },
    moderado: {
      diagStatus: "oscila e pede reforço imediato",
      consequenceLead: "Se continuar nessa oscilação,",
      escapesLead: "Fugas prováveis neste nível:",
    },
    saudavel: {
      diagStatus: "está saudável e pronto para o próximo nível",
      consequenceLead: "Se relaxar demais,",
      escapesLead: "Cuidado com estas acomodações:",
    },
  };

  const actionBank = feedbackMotor.actions || {};

  const getScoreBand = (score) => {
    if (score <= 3.9) return "critico";
    if (score <= 6.9) return "moderado";
    return "saudavel";
  };

  const formatTemplate = (template = "", needLabel = "") =>
    template.replace(/{{area}}/g, translatedArea).replace(/{{need}}/g, needLabel);

  const normalizeLabel = (text = "") => {
    if (typeof text !== "string") return "";
    const base = text.trim().toLowerCase();
    const normalized = base.normalize ? base.normalize("NFD") : base;
    return normalized.replace(/[\u0300-\u036f]/g, "");
  };

  const stripTemplateLabel = (text = "", label = "") => {
    const trimmed = text.trim();
    if (!trimmed) return "";
    const colonIndex = trimmed.indexOf(":");
    if (colonIndex === -1) return trimmed;
    const leading = trimmed.slice(0, colonIndex);
    return normalizeLabel(leading) === normalizeLabel(label)
      ? trimmed.slice(colonIndex + 1).trim()
      : trimmed;
  };

  const buildFeedbackBlock = (needKey, scoreValue) => {
    const needLabel = NEED_LABELS[needKey] || needKey;
    const needData = activeAreaFeedback?.needs?.[needKey];
    const actionsSet = actionBank[needKey];

    if (!needData || !actionsSet) {
      return "<p>Conteúdo de feedback indisponível para esta combinação.</p>";
    }

    const severity = getScoreBand(scoreValue);
    const severityText = severityCopy[severity];
    const relativeDiff = Number((scoreValue - averageScore).toFixed(1));
    const relativeText =
      Math.abs(relativeDiff) < 0.1
        ? `igual à média geral (${averageScore.toFixed(1)})`
        : `${Math.abs(relativeDiff).toFixed(1)} ponto(s) ${
            relativeDiff > 0 ? "acima" : "abaixo"
          } da média geral (${averageScore.toFixed(1)})`;

    const diagnostico = `Na área de ${translatedArea}, ${needLabel} ${severityText.diagStatus}. ${
      needData.pain
    }. A nota ${scoreValue.toFixed(1)} está ${relativeText}.`;

    const consequencia = `${severityText.consequenceLead} ${needData.risk}.`;
    summaryTexts[needKey] = `${diagnostico} ${consequencia}`;

    const severityIndex = severity === "critico" ? 0 : severity === "moderado" ? 1 : 2;
    const escapeOption = needData.escapes?.[severityIndex] || needData.escapes?.[0] || "";
    const escapeItems = escapeOption
      .split(/[;]+/)
      .map((item) => item.trim())
      .filter(Boolean)
      .map((text) => `<li>${text}</li>`) 
      .join("") || "<li>Sem rotas destrutivas cadastradas.</li>";

    const actionSteps = [
      ["tony", "Tony Robbins"],
      ["paulo", "Paulo Vieira"],
      ["wendel", "Wendel Carvalho"],
      ["claudio", "Pr. Cláudio Duarte"],
      ["transformacao", "Transformação Prática"],
    ]
      .map(([key, label]) => {
        const template = actionsSet[key];
        if (!template) return "";
        const formatted = formatTemplate(template, needLabel);
        return `<li><strong>${label}:</strong> ${stripTemplateLabel(formatted, label)}</li>`;
      })
      .filter(Boolean)
      .join("");

    const finalPhrase = actionsSet.fraseFinal
      ? formatTemplate(actionsSet.fraseFinal, needLabel)
      : "";

    const challengeItems = (actionsSet.challenges || [])
      .map((text) => `<li>${formatTemplate(text, needLabel)}</li>`)
      .join("");

    return `
      <div class="feedback-section">
        <h4>Diagnóstico Específico da Área</h4>
        <p>${diagnostico}</p>
      </div>
      <div class="feedback-section">
        <h4>Consequências Reais se Continuar Assim</h4>
        <p>${consequencia}</p>
      </div>
      <div class="feedback-section">
        <h4>Fugas Destrutivas Mais Prováveis</h4>
        <ul>${escapeItems}</ul>
      </div>
      <div class="feedback-section">
        <h4>Plano de Ação 10X</h4>
        <ol>${actionSteps}</ol>
      </div>
      ${
        challengeItems
          ? `<div class="feedback-section">
              <h4>Desafios Transformacionais</h4>
              <ul>${challengeItems}</ul>
            </div>`
          : ""
      }
      <p class="final-phrase">${finalPhrase}</p>
    `;
  };

  scoreSlots.forEach((slot) => {
    const feedbackEl = document.getElementById(`${slot.id}-feedback`);
    const badgeEl = document.getElementById(`${slot.id}-badge`);
    if (feedbackEl) {
      feedbackEl.innerHTML = buildFeedbackBlock(slot.id, slot.score);
    }
    if (badgeEl) {
      badgeEl.style.backgroundColor = getScoreColor(slot.score);
    }
  });

  const summaryPlaceholders = Array.from(
    document.querySelectorAll(".summary-placeholder")
  );
  summaryPlaceholders.forEach((placeholder, index) => {
    const slot = scoreSlots[index];
    if (!slot) return;
    const summary = summaryTexts[slot.id];
    if (summary) {
      placeholder.classList.remove("placeholder");
      placeholder.textContent = summary;
      const card = placeholder.closest(".need-card");
      if (card) {
        card.dataset.summary = summary;
        card.dataset.needId = slot.id;
      }
    }
  });
  window.needsSummaryData = summaryTexts;

  function renderNeedsRadarChart() {
    const canvas = document.getElementById("needsRadar");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const labels = [
      "Segurança",
      "Estímulo",
      "Importância",
      "Amor & Relacionamento",
      "Crescimento",
      "Contribuição",
    ];

    const dataPoints = [
      window.needsResultsData.certainty,
      window.needsResultsData.variety,
      window.needsResultsData.significance,
      window.needsResultsData.connection,
      window.needsResultsData.growth,
      window.needsResultsData.contribution,
    ];

    new Chart(ctx, {
      type: "radar",
      data: {
        labels,
        datasets: [
          {
            label: "Pontuação Média por Necessidade",
            data: dataPoints,
            backgroundColor: "rgba(108, 92, 231, 0.2)",
            borderColor: "rgba(108, 92, 231, 1)",
            borderWidth: 2,
            pointBackgroundColor: dataPoints.map(getScoreColor),
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            suggestedMin: 0,
            suggestedMax: 10,
          },
        },
      },
    });
  }

  renderNeedsRadarChart();

  document
    .getElementById("download-pdf-btn")
    ?.addEventListener("click", () => window.generateSixNeedsPDF());
});
