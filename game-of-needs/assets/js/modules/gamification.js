const STORAGE_KEY = "game-of-needs-gamification";
const BADGE_KEY = "game-of-needs-badges";
const POINTS_KEY = "game-of-needs-gamification-points";

const levelThresholds = [0, 25, 55, 90, 130, 180];
const badges = [
  { id: "first-answer", title: "First Answer", criteria: (state) => state.totalAnswers >= 1 },
  { id: "consistent-path", title: "Consistent Path", criteria: (state) => state.consecutiveConsistency >= 3 },
  { id: "speed-runner", title: "Speed Runner", criteria: (state) => state.sessionSeconds < 300 },
  { id: "balanced-mind", title: "Balanced Mind", criteria: (state) => state.balanceScore >= 80 },
];

const animationHooks = [];

function readStorage(key) {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadState() {
  return readStorage(STORAGE_KEY) || {
    points: 0,
    totalAnswers: 0,
    consecutiveConsistency: 0,
    sessionSeconds: 0,
    balanceScore: 0,
  };
}

function persistState(state) {
  writeStorage(STORAGE_KEY, state);
  writeStorage(POINTS_KEY, state.points);
}

function awardBadge(id) {
  const earned = readStorage(BADGE_KEY) || [];
  if (earned.includes(id)) {
    return false;
  }
  earned.push(id);
  writeStorage(BADGE_KEY, earned);
  return true;
}

function triggerAnimations() {
  animationHooks.forEach((fn) => fn());
}

function getLevel(points) {
  let level = 1;
  for (let i = levelThresholds.length - 1; i >= 0; i -= 1) {
    if (points >= levelThresholds[i]) {
      level = i + 1;
      break;
    }
  }
  return level;
}

function mutateState({ answersConsistency, balance, completedQuestion }) {
  const state = loadState();
  state.points += completedQuestion ? 5 : 0;
  state.totalAnswers += completedQuestion ? 1 : 0;
  state.consecutiveConsistency = answersConsistency ? state.consecutiveConsistency + 1 : 0;
  state.balanceScore = Math.max(state.balanceScore, balance);
  persistState(state);

  const newlyAwarded = [];
  badges.forEach((badge) => {
    if (badge.criteria(state) && awardBadge(badge.id)) {
      newlyAwarded.push(badge);
    }
  });

  triggerAnimations();
  return {
    state,
    level: getLevel(state.points),
    badges: readStorage(BADGE_KEY) || [],
    newlyAwarded,
  };
}

function subscribeToAnimations(handler) {
  if (typeof handler === "function") {
    animationHooks.push(handler);
  }
}

function getBadges() {
  return readStorage(BADGE_KEY) || [];
}

function resetGamification() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(BADGE_KEY);
  localStorage.removeItem(POINTS_KEY);
}

export {
  mutateState,
  subscribeToAnimations,
  getLevel,
  getBadges,
  resetGamification,
};
