document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("area-selection-form");
  const select = document.getElementById("area-select");
  const AREA_STORAGE_KEY = "game-of-needs-selected-area";

  if (!form || !select) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedArea = select.value;

    if (!selectedArea) {
      return;
    }

    localStorage.setItem(AREA_STORAGE_KEY, selectedArea);
    window.location.href = `needs-quiz.html?area=${encodeURIComponent(selectedArea)}`;
  });
});
