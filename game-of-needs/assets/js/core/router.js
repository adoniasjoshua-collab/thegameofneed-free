const AREA_KEY = "game-of-needs-selected-area";
const ANSWERS_KEY = "game-of-needs-answers";

function loadAnswers() {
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

function ensureRootRedirect() {
  const currentPath = window.location.pathname;
  if (
    currentPath.endsWith("/") ||
    currentPath.endsWith("game-of-needs") ||
    currentPath.endsWith("game-of-needs/")
  ) {
    window.location.href = "./pages/index.html";
    return true;
  }

  const path = window.location.pathname.toLowerCase();
  const normalized = path.endsWith("/") ? path.slice(0, -1) : path;

  if (
    normalized.includes("index.html") ||
    normalized.includes("diagnostico.html") ||
    normalized.includes("resultado.html")
  ) {
    return false;
  }

  if (
    normalized === "" ||
    normalized === "/" ||
    normalized.endsWith("/pages")
  ) {
    return redirectTo("index.html");
  }

  if (!normalized.includes("pages") && !normalized.includes(".")) {
    return redirectTo("index.html");
  }

  return false;
}

function buildPagePath(fileName) {
  const rawPath = window.location.pathname;
  const normalizedPath = rawPath.endsWith("/")
    ? rawPath.slice(0, -1)
    : rawPath;
  const segments = normalizedPath.split("/").filter(Boolean);
  const pagesIndex = segments.indexOf("pages");
  let baseSegments = [];

  if (pagesIndex >= 0) {
    baseSegments = segments.slice(0, pagesIndex);
  } else {
    const lastSegment = segments[segments.length - 1] || "";
    const hasFile = lastSegment.includes(".");
    baseSegments = hasFile ? segments.slice(0, -1) : segments;
  }

  const prefix = baseSegments.length ? `/${baseSegments.join("/")}` : "";
  const candidate = `${prefix}/pages/${fileName}`;
  return candidate.replace(/\/{2,}/g, "/");
}

function redirectTo(fileName) {
  const target = buildPagePath(fileName);
  if (window.location.pathname === target) {
    return false;
  }

  window.location.replace(target);
  return true;
}

function ensureAreaSelection() {
  if (Boolean(localStorage.getItem(AREA_KEY))) {
    return true;
  }

  return redirectTo("index.html");
}

function ensureAnswersForResult() {
  const answers = loadAnswers();
  const hasEntries = Object.keys(answers).length > 0;
  if (hasEntries) {
    return true;
  }

  return redirectTo("diagnostico.html");
}

export {
  ensureRootRedirect,
  ensureAreaSelection,
  ensureAnswersForResult,
};
