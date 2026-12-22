// Hot Spots progress is kept in this browser only.
export const SAVE_KEY = "bt-mission-foundry.hot-spots";
export const VIEWS = Object.freeze(["choose", "setup", "play"]);
const SAVE_VERSION = 1;
const PLAY_PANELS = ["objectives", "brief", "rules"];
const ALLOWED_VALUES = {
  scale: [1, 2, 3],
  opforRoll: [1, 2, 3, 4, 5, 6],
  mode: ["attacker", "defender", "both"]
};

function isRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function serializeGame(state, ui) {
  return JSON.stringify({ version: SAVE_VERSION, state, ui });
}

// Returns only the saved entries that still have the expected shape, or null
// when there is nothing usable to restore.
export function parseSavedGame(text, defaults) {
  let saved;
  try {
    saved = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(saved) || saved.version !== SAVE_VERSION || !isRecord(saved.state)) return null;
  const state = {};
  for (const [key, initial] of Object.entries(defaults)) {
    const value = saved.state[key];
    const valid = ALLOWED_VALUES[key] ? ALLOWED_VALUES[key].includes(value)
      : initial === null || isRecord(initial) ? isRecord(value)
      : typeof value === typeof initial;
    if (valid) state[key] = value;
  }
  const ui = {};
  if (VIEWS.includes(saved.ui?.view)) ui.view = saved.ui.view;
  if (PLAY_PANELS.includes(saved.ui?.panel)) ui.panel = saved.ui.panel;
  return { state, ui };
}
