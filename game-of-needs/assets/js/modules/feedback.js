import { renderRadarChart, renderBarChart } from "../core/charts.js";

const QUESTIONS_URL = new URL("../../data/questions.json", import.meta.url);
const AREAS_URL = new URL("../../data/areas.json", import.meta.url);
const ANSWERS_STORAGE_KEY = "game-of-needs-answers";
const GAMIFICATION_KEY = "game-of-needs-gamification-points";

const overviewSlot = document.querySelector(
  'section[aria-label="Results overview"] > div'
);
const recommendationsSlot = document.querySelector(
  'section[aria-label="Recommendations"] > div'
);

let latestResults = null;

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Unable to load ${url}`);
  }

  return response.json();
}

function loadStoredAnswers() {
  const raw = localStorage.getItem(ANSWERS_STORAGE_KEY);
  if (!raw) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    console.warn("Invalid stored answers; clearing cache", error);
    localStorage.removeItem(ANSWERS_STORAGE_KEY);
    return {};
  }
}

function determineAreaIds(question) {
  const ids = new Set();

  if (question.areaId) {
    ids.add(question.areaId);
  }

  if (Array.isArray(question.areaIds)) {
    question.areaIds.forEach((value) => ids.add(value));
  }

  if (Array.isArray(question.targets)) {
    question.targets.forEach((value) => ids.add(value));
  }

  if (Array.isArray(question.needs)) {
    question.needs.forEach((value) => ids.add(value));
  }

  if (ids.size === 0) {
    ids.add("general");
  }

  return Array.from(ids);
}

function resolveOptionScore(question, answerValue) {
  if (!answerValue) {
    return 0;
  }

  const numeric = Number(answerValue);
  if (Number.isFinite(numeric)) {
    return numeric;
  }

  const normalizedKey = String(answerValue);
  const scoringSources = [
    question.weights,
    question.scoreMap,
    question.values,
    question.points,
  ];

  for (const source of scoringSources) {
    if (source && typeof source === "object" && normalizedKey in source) {
      const candidate = Number(source[normalizedKey]);
      if (Number.isFinite(candidate)) {
        return candidate;
      }
    }
  }

  if (Array.isArray(question.options) || Array.isArray(question.choices)) {
    const collection = question.options || question.choices;
    const matched = collection.find((entry) => {
      const value =
        typeof entry === "string"
          ? entry
          : entry.value || entry.id || entry.key || entry.label;
      return String(value) === normalizedKey;
    });

    if (matched) {
      const candidate =
        Number(matched.score) ||
        Number(matched.weight) ||
        Number(matched.points);
      if (Number.isFinite(candidate)) {
        return candidate;
      }
    }
  }

  return 1;
}

function computeScores(questions, answers, areasLookup) {
  const scoreMap = new Map();
  let totalAnswered = 0;

  questions.forEach((question) => {
    const answerValue = answers[question.id];
    if (!answerValue) {
      return;
    }

    const score = resolveOptionScore(question, answerValue) * (question.weight || 1);
    const areaIds = determineAreaIds(question);

    areaIds.forEach((areaId) => {
      const existing = scoreMap.get(areaId) || {
        id: areaId,
        name: areasLookup.get(areaId)?.title || areaId,
        total: 0,
        count: 0,
      };

      existing.total += score;
      existing.count += 1;
      scoreMap.set(areaId, existing);
    });

    totalAnswered += 1;
  });

  const entries = Array.from(scoreMap.values()).map((entry) => {
    const average = entry.count ? entry.total / entry.count : 0;
    const normalized = Math.min(10, Math.max(0, average));
    return {
      ...entry,
      average,
      normalized,
      intensity: Math.round((normalized / 10) * 100),
    };
  });

  return {
    entries: entries.sort((a, b) => b.normalized - a.normalized),
    totalAnswered,
  };
}

function summarizeFeedback(scoreEntries) {
  if (!scoreEntries || scoreEntries.length === 0) {
    return "No answers are available yet; finish the diagnostic to unlock personalized feedback.";
  }

  const [top, ...rest] = scoreEntries;
  const bottom = scoreEntries[scoreEntries.length - 1];
  const gamification = Number(localStorage.getItem(GAMIFICATION_KEY)) || 0;

  let message = `Your strongest need is ${top.name} (${top.normalized.toFixed(
    1
  )}/10).`;
  if (bottom && bottom.id !== top.id) {
    message += ` Consider leveling up ${bottom.name} to bring more balance.`;
  }

  if (gamification > 0) {
    message += ` Consistency earned ${gamification} extra motivation points.`;
  }

  return message;
}

function renderCharts(scoreEntries) {
  if (!overviewSlot || scoreEntries.length === 0) {
    return {};
  }

  const labels = scoreEntries.map((entry) => entry.name);
  const radarValues = scoreEntries.map((entry) => entry.normalized);
  const barValues = scoreEntries.map((entry) => entry.intensity);

  const wrapper = document.createElement("div");
  wrapper.className = "result-charts grid grid-two mt-sm";

  const radarWrapper = document.createElement("div");
  const radarTitle = document.createElement("h3");
  radarTitle.textContent = "Need balance";
  radarWrapper.appendChild(radarTitle);

  const radarCanvas = document.createElement("canvas");
  radarCanvas.setAttribute("aria-label", "Radar chart of needs");
  radarCanvas.height = 360;
  radarWrapper.appendChild(radarCanvas);

  const barWrapper = document.createElement("div");
  const barTitle = document.createElement("h3");
  barTitle.textContent = "Intensity comparison";
  barWrapper.appendChild(barTitle);

  const barCanvas = document.createElement("canvas");
  barCanvas.setAttribute("aria-label", "Bar chart of needs");
  barCanvas.height = 360;
  barWrapper.appendChild(barCanvas);

  wrapper.append(radarWrapper, barWrapper);
  overviewSlot.appendChild(wrapper);

  renderRadarChart(radarCanvas, labels, radarValues);
  renderBarChart(barCanvas, labels, barValues);

  return {
    radar: { labels, values: radarValues },
    bar: { labels, values: barValues },
  };
}

function renderRecommendations(scoreEntries) {
  if (!recommendationsSlot) {
    return;
  }

  recommendationsSlot.innerHTML = "";

  const list = document.createElement("ol");
  list.className = "result-recommendations";

  scoreEntries.forEach((entry) => {
    const item = document.createElement("li");
    const descriptor =
      entry.normalized >= 7
        ? "Strength"
        : entry.normalized <= 4
        ? "Opportunity"
        : "Balanced focus";

    item.textContent = `${entry.name}: ${descriptor} (${entry.normalized.toFixed(
      1
    )}/10).`;
    list.appendChild(item);
  });

  recommendationsSlot.appendChild(list);
}

async function initFeedback() {
  if (!overviewSlot) {
    return null;
  }

  overviewSlot.innerHTML = "";
  if (recommendationsSlot) {
    recommendationsSlot.innerHTML = "";
  }

  const storedAnswers = loadStoredAnswers();
  if (Object.keys(storedAnswers).length === 0) {
    const notice = document.createElement("p");
    notice.textContent =
      "Answer the diagnostic to generate a personalized feedback session.";
    overviewSlot.appendChild(notice);
    latestResults = null;
    return null;
  }

  try {
    const [questions, areas] = await Promise.all([
      fetchJson(QUESTIONS_URL),
      fetchJson(AREAS_URL),
    ]);

    const areaLookup = new Map();
    (areas || []).forEach((area) => {
      if (area.id) {
        areaLookup.set(area.id, area);
      }
    });

    const { entries } = computeScores(questions || [], storedAnswers, areaLookup);
    const summary = summarizeFeedback(entries);

    const summaryTitle = document.createElement("h2");
    summaryTitle.textContent = "Snapshot";

    const summaryText = document.createElement("p");
    summaryText.textContent = summary;

    overviewSlot.append(summaryTitle, summaryText);
    const charts = renderCharts(entries);
    renderRecommendations(entries);

    latestResults = {
      summary,
      perNeed: entries,
      charts,
    };

    return latestResults;
  } catch (error) {
    console.error("Feedback initialization failed", error);
    const alert = document.createElement("p");
    alert.textContent = "Feedback is unavailable right now. Please try again later.";
    overviewSlot.appendChild(alert);
    latestResults = null;
    return null;
  }
}

function getResults() {
  return latestResults;
}

export { initFeedback, getResults };
