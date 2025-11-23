const AREAS_URL = new URL("../../data/areas.json", import.meta.url);
const ANSWERS_KEY = "game-of-needs-answers";
const AREA_KEY = "game-of-needs-selected-area";

const PDF_MARGIN = 40;

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    return null;
  }
}

async function resolveAreaName() {
  const areaId = localStorage.getItem(AREA_KEY);
  if (!areaId) {
    return "General Profile";
  }

  const areas = await fetchJson(AREAS_URL);
  const match = (areas || []).find((area) => area.id === areaId);
  return match?.title || areaId;
}

function buildActionPlan(perNeed = []) {
  if (!perNeed.length) {
    return [
      "Day 1: Reflect on your top need score and identify a quick win.",
      "Day 2: Schedule 15 minutes to gather feedback aligned with your dominant need.",
      "Day 3: Share one insight with a peer to deepen understanding.",
      "Day 4: Introduce a micro habit that nurtures your least dominant need.",
      "Day 5: Revisit the diagnostic prompts to see how your energy shifted.",
      "Day 6: Celebrate consistent behavior with a small reward.",
      "Day 7: Plan how to keep your needs-driven focus for the week ahead.",
    ];
  }

  const [top, bottom] = [perNeed[0], perNeed[perNeed.length - 1]];
  return [
    `Day 1: Review why ${top.name} scored highest and log a winning moment.`,
    `Day 2: Reconnect with a ritual that energizes ${top.name}.`,
    `Day 3: Share your insight about ${top.name} with someone who motivates you.`,
    `Day 4: Pick a micro habit that supports ${bottom.name}.`,
    `Day 5: Evaluate how attention to ${bottom.name} shifts your balance.`,
    `Day 6: Reward yourself for consistency (gamification points: ${localStorage.getItem(
      "game-of-needs-gamification-points"
    ) || 0}).`,
    "Day 7: Commit to reviewing your needs chart next week to stay aligned.",
  ];
}

async function captureCanvas(selector) {
  const element =
    typeof selector === "string"
      ? document.querySelector(selector)
      : selector;

  if (!element || typeof html2canvas === "undefined") {
    return null;
  }

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: "#fff",
      scale: 2,
      useCORS: true,
    });
    return canvas.toDataURL("image/png");
  } catch (error) {
    console.warn("PDF capture failed", error);
    return null;
  }
}

function addSectionTitle(pdf, title, y) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.setTextColor(31, 121, 255);
  pdf.text(title, PDF_MARGIN, y);
}

function addParagraph(pdf, text, y) {
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  pdf.setTextColor(30, 30, 30);
  const split = pdf.splitTextToSize(text, pdf.internal.pageSize.getWidth() - PDF_MARGIN * 2);
  pdf.text(split, PDF_MARGIN, y);
  return y + split.length * 14;
}

function ensureSpace(pdf, cursor, required) {
  const pageHeight = pdf.internal.pageSize.getHeight();
  if (cursor + required > pageHeight - PDF_MARGIN) {
    pdf.addPage();
    return PDF_MARGIN;
  }

  return cursor;
}

function renderActionPlan(pdf, planItems, startY) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(25, 25, 25);
  pdf.text("7-day action plan", PDF_MARGIN, startY);
  let cursor = startY + 18;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  planItems.forEach((item, index) => {
    cursor = ensureSpace(pdf, cursor, 16);
    pdf.text(`${index + 1}. ${item}`, PDF_MARGIN + 8, cursor);
    cursor += 10;
  });

  return cursor;
}

async function generatePDF(results = {}) {
  if (typeof jsPDF === "undefined") {
    throw new Error("jsPDF is not available");
  }

  const pdf = new jsPDF({
    format: "a4",
    unit: "pt",
    orientation: "portrait",
  });

  let cursorY = PDF_MARGIN;

  const areaName = await resolveAreaName();
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(22);
  pdf.setTextColor(15, 23, 42);
  pdf.text("Game of Needs – Diagnostic Summary", PDF_MARGIN, cursorY);
  cursorY += 28;

  pdf.setFontSize(12);
  pdf.setTextColor(90, 90, 90);
  pdf.text(`Área Escolhida: ${areaName}`, PDF_MARGIN, cursorY);
  cursorY += 22;

  cursorY = addParagraph(
    pdf,
    results.summary ||
      "Insights and scores from the six human needs diagnostic are summarized below for quick reference.",
    cursorY
  );

  cursorY = ensureSpace(pdf, cursorY, 200);
  const radarImage = await captureCanvas(
    'section[aria-label="Results overview"] canvas[aria-label*="Radar"]'
  );
  const barImage = await captureCanvas(
    'section[aria-label="Results overview"] canvas[aria-label*="Bar"]'
  );

  const chartWidth =
    (pdf.internal.pageSize.getWidth() - PDF_MARGIN * 2 - 16) / 2;
  const chartHeight = chartWidth * 1.1;
  const chartTop = cursorY;

  if (radarImage) {
    pdf.addImage(radarImage, "PNG", PDF_MARGIN, chartTop, chartWidth, chartHeight);
  }

  if (barImage) {
    const secondX = PDF_MARGIN + chartWidth + 16;
    pdf.addImage(barImage, "PNG", secondX, chartTop, chartWidth, chartHeight);
  }

  cursorY = chartTop + chartHeight + 16;

  cursorY = ensureSpace(pdf, cursorY, 60);
  const actionPlan = buildActionPlan(results.perNeed);
  cursorY = renderActionPlan(pdf, actionPlan, cursorY);

  pdf.setProperties({
    title: "Game of Needs Summary",
    subject: "Diagnostic results and action plan",
  });

  return pdf;
}

export { generatePDF };
