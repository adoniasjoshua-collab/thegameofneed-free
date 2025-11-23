const FALLBACK_TEXT = "Informação não disponível — revise suas respostas.";

const NEED_KEY_MAP = {
  certainty: "Segurança / Certeza",
  seguranca: "Segurança / Certeza",
  variety: "Estímulo / Variedade",
  variedade: "Estímulo / Variedade",
  significance: "Importância / Significado",
  significado: "Importância / Significado",
  connection: "Amor & Conexão",
  conexao: "Amor & Conexão",
  love: "Amor & Conexão",
  growth: "Crescimento",
  crescimento: "Crescimento",
  contribution: "Contribuição",
  contribuicao: "Contribuição",
};

const RADAR_ORDER = [
  { key: "certainty", fallback: "seguranca" },
  { key: "variety", fallback: "variedade" },
  { key: "significance", fallback: "significado" },
  { key: "connection", fallback: "conexao" },
  { key: "growth", fallback: "crescimento" },
  { key: "contribution", fallback: "contribuicao" },
];

let radarInstance = null;

const cleanText = (value) =>
  (value || FALLBACK_TEXT)
    .toString()
    .normalize("NFC")
    .replace(/[^\x00-\x7F\u00A0-\u024F]/g, "")
    .trim() || FALLBACK_TEXT;

const safeJSON = (raw) => {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
};

const setText = (id, value) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = cleanText(value);
};

const fillList = (id, items) => {
  const el = document.getElementById(id);
  if (!el) return;
  const list = Array.isArray(items) && items.length ? items : [FALLBACK_TEXT];
  el.innerHTML = "";
  list.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = cleanText(item);
    el.appendChild(li);
  });
};

const fillPlan = (plan) => {
  const content = plan || {};
  setText("plano-tony", content.tony_robbins || FALLBACK_TEXT);
  setText("plano-paulo", content.paulo_vieira || FALLBACK_TEXT);
  setText("plano-wendel", content.wendel_carvalho || FALLBACK_TEXT);
  setText("plano-claudio", content.claudio_duarte || FALLBACK_TEXT);
  setText(
    "plano-transformacao",
    content.transformacao_pratica || FALLBACK_TEXT,
  );
};

const updateRadarChart = (scores) => {
  const canvas = document.getElementById("needsRadar");
  if (!canvas || typeof Chart === "undefined") return;

  const data = RADAR_ORDER.map(({ key, fallback }) =>
    Number(scores?.[key] ?? scores?.[fallback] ?? 0),
  );

  const dataset = {
    labels: [
      "Segurança",
      "Estímulo",
      "Importância",
      "Amor & Conexão",
      "Crescimento",
      "Contribuição",
    ],
    data,
  };

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (radarInstance) radarInstance.destroy();

  radarInstance = new Chart(ctx, {
    type: "radar",
    data: {
      labels: dataset.labels,
      datasets: [
        {
          label: "Pontuação por necessidade",
          data: dataset.data,
          backgroundColor: "rgba(108, 92, 231, 0.2)",
          borderColor: "rgba(108, 92, 231, 1)",
          borderWidth: 2,
          pointBackgroundColor: "#6c5ce7",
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
};

const extractScores = (json) => {
  if (json?.scores) return json.scores;
  if (json?.notas) return json.notas;

  const stored = safeJSON(localStorage.getItem("notasNecessidades"));
  if (stored) return stored;
  if (window.needsResultsData) return window.needsResultsData;

  const fallbackScores = {};
  RADAR_ORDER.forEach(({ key }) => {
    fallbackScores[key] = 0;
  });
  return fallbackScores;
};

const preencherCardsResultado = (json) => {
  fillList("lista-comportamentos", json.comportamentos_observados);
  fillList("lista-riscos", json.riscos_da_area);
  fillList("lista-fugas", json.fugas_tipicas);
  fillPlan(json.plano_acao_10X);
};

const preencherCardsPDF = (json) => {
  fillList("pdf-comportamentos", json.comportamentos_observados);
  fillList("pdf-riscos", json.riscos_da_area);
  fillList("pdf-fugas", json.fugas_tipicas);
  const plano = json.plano_acao_10X || {};
  setText("pdf-tony", plano.tony_robbins || FALLBACK_TEXT);
  setText("pdf-paulo", plano.paulo_vieira || FALLBACK_TEXT);
  setText("pdf-wendel", plano.wendel_carvalho || FALLBACK_TEXT);
  setText("pdf-claudio", plano.claudio_duarte || FALLBACK_TEXT);
  setText(
    "pdf-transformacao",
    plano.transformacao_pratica || FALLBACK_TEXT,
  );
};

const carregarResultados = (json) => {
  if (!json) return;
  const user = safeJSON(localStorage.getItem("currentUser")) || {};
  const nome = user.name || FALLBACK_TEXT;
  const cidade = user.city || FALLBACK_TEXT;

  setText("user-name", nome);
  setText("user-city", cidade);
  setText("area-evaluated", json.area || FALLBACK_TEXT);
  setText("pr-whatsapp", "+55 94 99299-3138");
  setText("main-title", `Resultado da Avaliação - ${cleanText(json.area)}`);
  setText("diagnostico-profundo", json.diagnostico_profundo || FALLBACK_TEXT);
  setText("frase-final", json.frase_final || FALLBACK_TEXT);

  preencherCardsResultado(json);

  const scores = extractScores(json);
  window.needsResultsData = scores;
  updateRadarChart(scores);
};

const carregarParaPDF = (json) => {
  if (!json) return;
  const user = safeJSON(localStorage.getItem("currentUser")) || {};
  const nome = user.name || FALLBACK_TEXT;
  const cidade = user.city || FALLBACK_TEXT;
  const dataStr = new Date().toLocaleDateString("pt-BR");

  setText("pdf-name", nome);
  setText("pdf-city", cidade);
  setText("pdf-area", json.area || FALLBACK_TEXT);
  setText("pr-whatsapp", "+55 94 99299-3138");
  setText("pdf-date", dataStr);
  setText("pdf-diagnostico", json.diagnostico_profundo || FALLBACK_TEXT);
  setText("pdf-frase-final", json.frase_final || FALLBACK_TEXT);

  preencherCardsPDF(json);
};

const getResultadoFinal = () => {
  const raw = localStorage.getItem("resultadoFinal");
  if (!raw) return;
  const json = safeJSON(raw);
  if (!json) return;
  carregarResultados(json);
  carregarParaPDF(json);
};

const gerarPDF = () => {
  window.print();
};

document.addEventListener("DOMContentLoaded", () => {
  getResultadoFinal();
});
