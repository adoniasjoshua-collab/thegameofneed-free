(() => {
  const STORAGE_KEY = "premium_report_data";
  const NEED_CONFIG = [
    { id: "certainty", title: "Segurança / Certeza", param: "certainty" },
    { id: "variety", title: "Estímulo / Variedade", param: "variety" },
    { id: "significance", title: "Importância / Significado", param: "significance" },
    { id: "connection", title: "Amor & Conexão", param: "connection", altParam: "love" },
    { id: "growth", title: "Crescimento", param: "growth" },
    { id: "contribution", title: "Contribuição", param: "contribution" },
  ];
  const ACTION_LABELS = {
    tony: "Tony Robbins",
    paulo: "Paulo Vieira",
    wendel: "Wendel Carvalho",
    claudio: "Pr. Cláudio Duarte",
    transformacao: "Transformação Prática",
  };
  const ACTION_ORDER = ["tony", "paulo", "wendel", "claudio", "transformacao"];
  const TITLE_MATCHERS = {
    seguranca: "certainty",
    certeza: "certainty",
    estimulo: "variety",
    variedade: "variety",
    importancia: "significance",
    significado: "significance",
    amor: "connection",
    conexao: "connection",
    relacionamento: "connection",
    crescimento: "growth",
    contribuicao: "contribution",
  };
  const SEVERITY_COPY = {
    critico: {
      diagStatus: "está em estado crítico",
      consequenceLead: "Se continuar desse jeito,",
    },
    moderado: {
      diagStatus: "precisa de reforço imediato",
      consequenceLead: "Se mantiver essa oscilação,",
    },
    saudavel: {
      diagStatus: "está saudável e pronto para o próximo nível",
      consequenceLead: "Se relaxar demais,",
    },
  };

  const safeJSON = (raw) => {
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (error) {
      return null;
    }
  };

  window.generatePremiumReport = function generatePremiumReport() {
    const payload = collectFromResultsPage();
    if (!payload) {
      window.location.href = "report-premium.html";
      return;
    }
    persistPayload(payload);
    const search = buildQueryFromPayload(payload);
    const target = search ? `report-premium.html?${search}` : "report-premium.html";
    window.location.href = target;
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("premium-report")) return;
    initPremiumReport();
  });

  async function initPremiumReport() {
    const payload = resolvePayload();
    if (!payload) {
      console.warn("Nenhum dado encontrado para gerar o relatório premium.");
      return;
    }
    persistPayload(payload);

    let feedbackData;
    try {
      const response = await fetch("../data/feedbacks.json");
      if (!response.ok) throw new Error("Falha ao carregar feedbacks.json");
      feedbackData = await response.json();
    } catch (error) {
      console.error("Erro ao carregar o motor de feedback:", error);
      return;
    }

    renderReport(payload, feedbackData);
    setupPdfDownload();
  }

  function setupPdfDownload() {
    const button = document.getElementById("pr-download-pdf");
    if (!button) return;
    button.addEventListener("click", () => {
      const section = document.getElementById("premium-report");
      if (!section) return;
      const opts = {
        margin: [8, 8, 12, 8],
        filename: "relatorio-premium.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 1.6, useCORS: true, letterRendering: true, scrollY: 0 },
        jsPDF: { unit: "pt", format: "a4", orientation: "p" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      };
      html2pdf().set(opts).from(section).save();
    });
  }

  function resolvePayload() {
    const queryPayload = normalizePayload(parseQueryPayload());
    if (queryPayload) return queryPayload;
    const storedPayload = normalizePayload(loadStoredPayload());
    return storedPayload;
  }

  function parseQueryPayload() {
    const params = new URLSearchParams(window.location.search);
    if (![...params.keys()].length) return null;
    const payload = {
      name: params.get("name") || "",
      city: params.get("city") || "",
      email: params.get("email") || "",
      area: params.get("area") || "",
      summary: params.get("summary") || "",
      conclusion: params.get("conclusion") || "",
      createdAt: new Date().toISOString(),
      scores: {},
    };

    NEED_CONFIG.forEach((need) => {
      const raw =
        params.get(need.param) ??
        (need.altParam ? params.get(need.altParam) : null);
      if (raw !== null && raw !== "") {
        const parsed = Number(raw);
        if (!Number.isNaN(parsed)) payload.scores[need.id] = parsed;
      }
    });

    if (
      !payload.area &&
      !Object.values(payload.scores).some((value) => typeof value === "number")
    ) {
      return null;
    }

    return payload;
  }

  function loadStoredPayload() {
    const sessionData = readStorage(sessionStorage, STORAGE_KEY);
    if (sessionData) return sessionData;
    return readStorage(localStorage, STORAGE_KEY);
  }

  function readStorage(storage, key) {
    if (!storage) return null;
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function normalizePayload(data) {
    if (!data) return null;
    const normalized = {
      name: data.name || "",
      city: data.city || "",
      email: data.email || data.mail || "",
      area: data.area || data.areaKey || "",
      summary: data.summary || "",
      conclusion: data.conclusion || "",
      createdAt: data.createdAt || new Date().toISOString(),
      scores: {},
      cards: [],
    };

    if (data.scores) {
      Object.entries(data.scores).forEach(([key, value]) => {
        const parsed = Number(value);
        if (!Number.isNaN(parsed)) normalized.scores[key] = parsed;
      });
    }

    if (Array.isArray(data.cards) && data.cards.length) {
      normalized.cards = data.cards.map((card, index) => {
        const guessedId = card.id || guessNeedId(card.title, index);
        if (guessedId && !(guessedId in normalized.scores)) {
          const parsed = Number(card.score);
          if (!Number.isNaN(parsed)) normalized.scores[guessedId] = parsed;
        }
        return {
          id: guessedId,
          title: card.title,
          score: card.score,
          content: card.content,
        };
      });
    }

    return normalized;
  }

  function guessNeedId(title = "", index = 0) {
    const normalized = title
      ? title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      : "";
    for (const token of Object.keys(TITLE_MATCHERS)) {
      if (normalized.includes(token)) return TITLE_MATCHERS[token];
    }
    return NEED_CONFIG[index]?.id || null;
  }

  function collectFromResultsPage() {
    if (typeof window === "undefined" || !window.needsResultsData) return null;
    const scores = {};
    let hasScore = false;
    NEED_CONFIG.forEach((need) => {
      const value = Number(window.needsResultsData[need.id]);
      if (Number.isFinite(value)) {
        scores[need.id] = value;
        hasScore = true;
      }
    });
    if (!hasScore) return null;

    const user = safeJSON(localStorage.getItem("currentUser")) || {};
    const params = new URLSearchParams(window.location.search);
    const area =
      params.get("area") ||
      localStorage.getItem("game-of-needs-selected-area") ||
      "";
    const summaryMap = window.needsSummaryData || {};
    const cards = NEED_CONFIG.map((need) => ({
      id: need.id,
      title: need.title,
      score: formatScore(scores[need.id]),
      content: summaryMap[need.id] || "",
    }));

    return {
      name: user.name || "",
      city: user.city || "",
      email: user.email || user.mail || "",
      area,
      scores,
      summary: buildInlineSummary(scores, user.email || user.mail || ""),
      createdAt: new Date().toISOString(),
      cards,
    };
  }

  function buildInlineSummary(scores, email) {
    const values = NEED_CONFIG.map((need) => scores[need.id]).filter((n) =>
      Number.isFinite(n)
    );
    const average =
      values.length > 0 ? values.reduce((acc, cur) => acc + cur, 0) / values.length : 0;
    const forte = findExtrema(scores, "max");
    const desafio = findExtrema(scores, "min");
    const parts = [`Média geral: ${formatScore(average)}`];
    if (forte?.title) parts.push(`Ponto forte: ${forte.title}`);
    if (desafio?.title) parts.push(`Maior desafio: ${desafio.title}`);
    if (email) parts.push(`Contato: ${email}`);
    return parts.join(" | ");
  }

  function buildQueryFromPayload(payload) {
    const params = new URLSearchParams();
    if (payload.area) params.set("area", payload.area);
    if (payload.name) params.set("name", payload.name);
    if (payload.city) params.set("city", payload.city);
    if (payload.email) params.set("email", payload.email);
    if (payload.summary) params.set("summary", payload.summary);
    if (payload.conclusion) params.set("conclusion", payload.conclusion);
    NEED_CONFIG.forEach((need) => {
      const value = payload.scores[need.id];
      if (Number.isFinite(value)) params.set(need.param, String(value));
    });
    return params.toString();
  }

  function persistPayload(payload) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      console.warn("Não foi possível salvar na sessionStorage.");
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      console.warn("Não foi possível salvar na localStorage.");
    }
  }

  function renderReport(payload, feedbackData) {
    const scores = buildScoreMap(payload.scores);
    const values = NEED_CONFIG.map((need) => scores[need.id]).filter((n) => Number.isFinite(n));
    const average =
      values.length > 0 ? values.reduce((acc, cur) => acc + cur, 0) / values.length : 0;
    const formattedAverage = formatScore(average);
    const forte = findExtrema(scores, "max");
    const desafio = findExtrema(scores, "min");

    const areaKey = resolveAreaKey(payload.area, feedbackData.areas);
    const areaData = feedbackData.areas[areaKey] || null;
    const areaName = areaData?.nome || payload.area || "Área avaliada";

    setText("pr-name", payload.name || "Não informado");
    setText("pr-city", payload.city || "Não informado");
    setText("pr-area", areaName);
    setText("pr-email", payload.email || "Não informado");
    const dateStr = payload.createdAt ? new Date(payload.createdAt) : new Date();
    setText("pr-date", dateStr.toLocaleDateString("pt-BR"));

    const summaryParts = [`Média geral: ${formattedAverage}`];
    if (forte?.title) summaryParts.push(`Ponto forte: ${forte.title}`);
    if (desafio?.title) summaryParts.push(`Maior desafio: ${desafio.title}`);
    if (payload.email) summaryParts.push(`Contato: ${payload.email}`);
    setText("pr-summary", payload.summary || summaryParts.join(" | "));

    const defaultConclusion = [
      "Você já provou que consegue avançar.",
      forte?.title ? `Use ${forte.title} como motor diário.` : "Use seus pontos fortes como combustível.",
      desafio?.title
        ? `Cuide de ${desafio.title} com uma ação simples por dia.`
        : "Escolha um desafio e avance um passo por vez.",
      "Construa microvitórias: agir traz clareza e poder.",
      "O futuro recompensa quem age agora.",
    ].join(" ");
    setText("pr-conclusion", payload.conclusion || defaultConclusion);

    fillScoresTable(scores);
    fillNeedCards({
      scores,
      areaName,
      areaData,
      actionBank: feedbackData.actions || {},
      average,
    });
  }

  function fillScoresTable(scores) {
    const tbody = document.getElementById("pr-scores-body");
    if (!tbody) return;
    tbody.innerHTML = "";
    NEED_CONFIG.forEach((need) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${need.title}</td><td>${formatScore(scores[need.id])}</td>`;
      tbody.appendChild(tr);
    });
  }

  function fillNeedCards({ scores, areaName, areaData, actionBank, average }) {
    NEED_CONFIG.forEach((need) => {
      const card = document.getElementById(`need-${need.id}`);
      if (!card) return;

      const scoreValue = formatScore(scores[need.id]);
      const scoreSlot = card.querySelector(".need-score-value");
      if (scoreSlot) scoreSlot.textContent = scoreValue;

      const diagnosisSlot = card.querySelector(".need-diagnosis");
      const consequenceSlot = card.querySelector(".need-consequence");

      const needCopy = areaData?.needs?.[need.id];
      if (!needCopy) {
        if (diagnosisSlot) {
          diagnosisSlot.classList.add("placeholder");
          diagnosisSlot.textContent = "Conteúdo não disponível para esta área.";
        }
        if (consequenceSlot) {
          consequenceSlot.classList.add("placeholder");
          consequenceSlot.textContent = "Sem consequências cadastradas.";
        }
      } else {
        const diffText = buildRelativeText(scores[need.id], average);
        const severity = getScoreBand(scores[need.id] || 0);
        const copy = SEVERITY_COPY[severity];
        const diagnosis = `Na área de ${areaName}, ${need.title} ${copy.diagStatus}. ${needCopy.pain} A nota ${scoreValue} está ${diffText}.`;
        const consequence = `${copy.consequenceLead} ${needCopy.risk}.`;

        if (diagnosisSlot) {
          diagnosisSlot.classList.remove("placeholder");
          diagnosisSlot.textContent = diagnosis;
        }
        if (consequenceSlot) {
          consequenceSlot.classList.remove("placeholder");
          consequenceSlot.textContent = consequence;
        }
      }

      const actionList = card.querySelector(".need-action-list");
      if (!actionList) return;
      actionList.innerHTML = "";
      const actions = actionBank[need.id];
      if (!actions) {
        const li = document.createElement("li");
        li.classList.add("placeholder");
        li.textContent = "Ações não cadastradas para esta necessidade.";
        actionList.appendChild(li);
        return;
      }

      ACTION_ORDER.forEach((key) => {
        const template = actions[key];
        if (!template) return;
        const li = document.createElement("li");
        li.innerHTML = `<strong>${ACTION_LABELS[key]}:</strong> ${formatTemplate(
          template,
          areaName,
          need.title
        )}`;
        actionList.appendChild(li);
      });

      if (!actionList.children.length) {
        const li = document.createElement("li");
        li.classList.add("placeholder");
        li.textContent = "Ações não cadastradas para esta necessidade.";
        actionList.appendChild(li);
      }
    });
  }

  function buildScoreMap(rawScores = {}) {
    const map = {};
    NEED_CONFIG.forEach((need) => {
      const value = Number(rawScores[need.id]);
      map[need.id] = Number.isFinite(value) ? value : 0;
    });
    return map;
  }

  function findExtrema(scores, type) {
    const entries = NEED_CONFIG.map((need) => ({
      id: need.id,
      title: need.title,
      value: Number(scores[need.id]),
    }));
    const valid = entries.filter((item) => Number.isFinite(item.value));
    if (!valid.length) return null;
    return valid.reduce((selected, current) => {
      if (!selected) return current;
      return type === "max"
        ? current.value > selected.value
          ? current
          : selected
        : current.value < selected.value
        ? current
        : selected;
    }, null);
  }

  function resolveAreaKey(rawArea = "", areas = {}) {
    const normalized = rawArea.trim().toLowerCase();
    if (normalized && areas[normalized]) return normalized;
    const found = Object.keys(areas).find((key) => {
      const name = areas[key].nome || "";
      return name.trim().toLowerCase() === normalized;
    });
    return found || normalized || Object.keys(areas)[0];
  }

  function getScoreBand(score) {
    if (!Number.isFinite(score)) return "critico";
    if (score <= 3.9) return "critico";
    if (score <= 6.9) return "moderado";
    return "saudavel";
  }

  function buildRelativeText(score, average) {
    if (!Number.isFinite(score) || !Number.isFinite(average)) {
      return "sem comparação disponível";
    }
    const diff = Number((score - average).toFixed(1));
    if (Math.abs(diff) < 0.1) {
      return `igual à média geral (${formatScore(average)})`;
    }
    return `${Math.abs(diff).toFixed(1)} ponto(s) ${
      diff > 0 ? "acima" : "abaixo"
    } da média geral (${formatScore(average)})`;
  }

  function formatTemplate(template = "", areaName = "", needTitle = "") {
    return template
      .replace(/{{area}}/g, areaName)
      .replace(/{{need}}/g, needTitle);
  }

  function formatScore(value) {
    return Number.isFinite(value) ? value.toFixed(1).replace(".", ",") : "0,0";
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove("placeholder");
      el.textContent = value;
    }
  }
})();
