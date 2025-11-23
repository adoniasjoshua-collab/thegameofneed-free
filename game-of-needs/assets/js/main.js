import { loadAreas } from "./modules/areas.js";
import { initQuiz } from "./modules/quiz.js";
import {
  mutateState,
  subscribeToAnimations,
  getBadges,
} from "./modules/gamification.js";
import { initFeedback, getResults } from "./modules/feedback.js";
import * as charts from "./core/charts.js";
import { generatePDF } from "./core/pdf-generator.js";
import {
  ensureRootRedirect,
  ensureAreaSelection,
  ensureAnswersForResult,
} from "./core/router.js";

const DEFAULT_BADGE_CLASS = "badge-awarded";

function handleQuizCompletion(event) {
  const detail = event?.detail || {};
  const { gamificationPoints = 0 } = detail;

  const gamify = mutateState({
    answersConsistency: true,
    balance: Math.min(100, gamificationPoints),
    completedQuestion: true,
  });

  if (gamify.badges.length) {
    document.documentElement?.classList.add(DEFAULT_BADGE_CLASS);
    setTimeout(() => {
      document.documentElement?.classList.remove(DEFAULT_BADGE_CLASS);
    }, 750);
  }
}

function registerGamificationAnimation() {
  subscribeToAnimations(() => {
    document.body?.classList.add("gamify-pulse");
    setTimeout(() => document.body?.classList.remove("gamify-pulse"), 600);
  });
}

async function bootstrapIndex() {
  try {
    await loadAreas();
  } catch (error) {
    console.error("Unable to initialize areas page:", error);
  }
}

async function bootstrapDiagnostico() {
  try {
    registerGamificationAnimation();
    await initQuiz();
    document.addEventListener("quizCompleted", handleQuizCompletion);
  } catch (error) {
    console.error("Quiz initialization failed:", error);
  }
}

async function bootstrapResultado() {
  exposeChartHelpers();
  try {
    const results = await initFeedback();
    bindPDFTrigger(results);
    displayBadgeCount();
  } catch (error) {
    console.error("Resultado page initialization failed:", error);
  }
}

function bindPDFTrigger(results) {
  const trigger = document.querySelector("[data-js-pdf]");
  if (!trigger) {
    return;
  }

  trigger.addEventListener("click", async () => {
    trigger.disabled = true;
    try {
      const resolved = results || getResults();
      const pdf = await generatePDF(resolved);
      pdf.save("Game-of-Needs-Summary.pdf");
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      trigger.disabled = false;
    }
  });
}

function displayBadgeCount() {
  const badgeDisplay = document.querySelector("[data-js-badge-count]");
  if (!badgeDisplay) {
    return;
  }

  const badges = getBadges();
  badgeDisplay.textContent = String(badges.length);
}

function exposeChartHelpers() {
  if (typeof window !== "undefined") {
    window.GameCharts = charts;
  }
}

async function bootstrap() {
  const path = window.location.pathname.toLowerCase();

  if (ensureRootRedirect()) {
    return;
  }

  if (path.includes("index.html")) {
    await bootstrapIndex();
    return;
  }

  if (path.includes("diagnostico.html")) {
    if (!ensureAreaSelection()) {
      return;
    }

    await bootstrapDiagnostico();
    return;
  }

  if (path.includes("resultado.html")) {
    if (!ensureAreaSelection()) {
      return;
    }

    if (!ensureAnswersForResult()) {
      return;
    }

    await bootstrapResultado();
    return;
  }

  ensureRootRedirect();
}

window.addEventListener("DOMContentLoaded", bootstrap);
