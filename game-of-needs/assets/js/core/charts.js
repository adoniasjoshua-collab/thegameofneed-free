import Chart from "https://cdn.jsdelivr.net/npm/chart.js@4.3.2/dist/chart.umd.min.js";

const RESULTS_KEY = "gameOfNeeds_results";
const AREAS_URL = new URL("../../data/areas.json", import.meta.url);
const NEEDS_ORDER = [
  "certeza",
  "variedade",
  "significado",
  "conexao",
  "crescimento",
  "contribuicao",
];

let radarChart = null;
let barChart = null;

function redirectToDiagnostic() {
  window.location.href = "diagnostico.html";
}

function getStoredResults() {
  const raw = localStorage.getItem(RESULTS_KEY);
  if (!raw) {
    redirectToDiagnostic();
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    redirectToDiagnostic();
    return null;
  }
}

async function fetchAreaColor(areaCode) {
  try {
    const response = await fetch(AREAS_URL);
    if (!response.ok) {
      return "#1f79ff";
    }

    const payload = await response.json();
    const found =
      Array.isArray(payload?.areas) &&
      payload.areas.find((area) => area.code === areaCode);
    return found?.color || "#1f79ff";
  } catch {
    return "#1f79ff";
  }
}

function buildValues(results) {
  return NEEDS_ORDER.map((need) => {
    const rawVal =
      (results.scores && results.scores[need]) ||
      results[need] ||
      0;
    const parsed = Number(rawVal);
    return Number.isFinite(parsed) ? parsed : 0;
  });
}

function hexToRGBA(hex, alpha = 1) {
  const sanitized = hex.replace("#", "");
  const bigint = parseInt(sanitized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function shadeColor(hex, amount) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, ((bigint >> 16) & 255) + amount));
  const g = Math.max(0, Math.min(255, ((bigint >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (bigint & 255) + amount));
  return `rgb(${r}, ${g}, ${b})`;
}

function destroyChart(instance) {
  if (instance && typeof instance.destroy === "function") {
    instance.destroy();
  }
}

async function renderRadarChart() {
  const canvas = document.querySelector("#radarChart");
  if (!canvas || typeof Chart === "undefined") {
    return null;
  }

  const results = getStoredResults();
  if (!results) {
    return null;
  }

  const areaCode =
    results.area || localStorage.getItem("game-of-needs-selected-area") || "";
  const accentColor = await fetchAreaColor(areaCode);
  const labels = NEEDS_ORDER.map(
    (need) => need[0].toUpperCase() + need.slice(1)
  );
  const values = buildValues(results);

  destroyChart(radarChart);
  radarChart = new Chart(canvas.getContext("2d"), {
    type: "radar",
    data: {
      labels,
      datasets: [
        {
          label: "Pontuação",
          data: values,
          backgroundColor: hexToRGBA(accentColor, 0.2),
          borderColor: accentColor,
          borderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: "#fff",
          pointBorderColor: accentColor,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          beginAtZero: true,
          suggestedMax: 10,
          grid: {
            color: "rgba(15, 23, 42, 0.2)",
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });

  return radarChart;
}

async function renderBarChart() {
  const canvas = document.querySelector("#barChart");
  if (!canvas || typeof Chart === "undefined") {
    return null;
  }

  const results = getStoredResults();
  if (!results) {
    return null;
  }

  const areaCode =
    results.area || localStorage.getItem("game-of-needs-selected-area") || "";
  const accentColor = await fetchAreaColor(areaCode);
  const labels = NEEDS_ORDER.map(
    (need) => need[0].toUpperCase() + need.slice(1)
  );
  const values = buildValues(results);

  destroyChart(barChart);
  barChart = new Chart(canvas.getContext("2d"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Comparativo",
          data: values,
          backgroundColor: accentColor,
          borderColor: shadeColor(accentColor, -40),
          borderWidth: 1.5,
          borderRadius: 8,
          hoverBackgroundColor: shadeColor(accentColor, -60),
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: {
            display: false,
          },
        },
        y: {
          beginAtZero: true,
          suggestedMax: 10,
          ticks: {
            stepSize: 1,
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });

  return barChart;
}

export { renderRadarChart, renderBarChart };
