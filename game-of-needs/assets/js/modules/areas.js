const AREAS_DATA_PATH = "../data/areas.json";
const STORAGE_KEY = "game-of-needs-selected-area";

const container = document.querySelector("#areas-container");
const startButton = document.querySelector("#start-diagnosis");

let selectedAreaId = null;
const areaCards = new Map();

async function fetchAreas() {
  const response = await fetch(AREAS_DATA_PATH);
  if (!response.ok) {
    throw new Error("Unable to load area data");
  }

  const payload = await response.json();
  return Array.isArray(payload.areas) ? payload.areas : payload;
}

function createAreaCard(area) {
  const areaId = area.code || area.id;
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card-animated area-card";
  card.setAttribute("aria-pressed", "false");
  card.dataset.areaId = areaId;

  const title = document.createElement("h3");
  title.textContent = area.name || `Area ${areaId}`;

  const description = document.createElement("p");
  description.textContent = area.description || area.phrase || "";

  card.append(title, description);
  card.addEventListener("click", () => selectArea(areaId));
  areaCards.set(areaId, card);
  return card;
}

function clearSelection() {
  areaCards.forEach((card) => {
    card.classList.remove("is-selected");
    card.setAttribute("aria-pressed", "false");
  });
  selectedAreaId = null;
}

function persistSelection() {
  if (selectedAreaId) {
    localStorage.setItem(STORAGE_KEY, selectedAreaId);
  }
}

function updateStartButtonState() {
  if (!startButton) {
    return;
  }

  startButton.disabled = !selectedAreaId;
}

function selectArea(areaId) {
  if (!areaCards.has(areaId)) {
    return;
  }

  if (selectedAreaId === areaId) {
    return;
  }

  clearSelection();
  const selectedCard = areaCards.get(areaId);
  selectedCard.classList.add("is-selected");
  selectedCard.setAttribute("aria-pressed", "true");

  selectedAreaId = areaId;
  persistSelection();
  updateStartButtonState();
}

function hydrateSelection() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && areaCards.has(stored)) {
    selectArea(stored);
  } else {
    updateStartButtonState();
  }
}

export async function loadAreas() {
  if (!container) {
    return;
  }

  try {
    const areas = await fetchAreas();
    container.innerHTML = "";
    areas.forEach((area) => {
      const card = createAreaCard(area);
      container.appendChild(card);
    });

    hydrateSelection();
  } catch (error) {
    console.error("Failed to render area cards:", error);
  }
}

export { selectArea };
