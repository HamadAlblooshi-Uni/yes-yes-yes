window.TE = window.TE || {};

TE.STORAGE_KEY = "travelExplorer_v1";

TE.defaultState = function () {
  return {
    favourites: [],
    stamps: [],
    personalityDone: false,
    personalityResult: null,
    plannerBadge: false,
    travelReadyBadge: false,
    explorerMaster: false,
    points: 0,
    awards: {},
    planner: { destinationId: null, days: [[], [], []] },
    budgetPrefs: { destinationId: null, days: 5, travellers: 1, style: "mid" }
  };
};

TE.loadState = function () {
  try {
    var raw = localStorage.getItem(TE.STORAGE_KEY);
    if (!raw) return TE.defaultState();
    var parsed = JSON.parse(raw);
    var base = TE.defaultState();
    Object.keys(base).forEach(function (k) {
      if (parsed[k] !== undefined) base[k] = parsed[k];
    });
    return base;
  } catch (e) {
    return TE.defaultState();
  }
};

TE.saveState = function (state) {
  localStorage.setItem(TE.STORAGE_KEY, JSON.stringify(state));
};

TE.updateState = function (mutator) {
  var state = TE.loadState();
  mutator(state);
  TE.saveState(state);
  return state;
};

TE.resetState = function () {
  localStorage.removeItem(TE.STORAGE_KEY);
  return TE.defaultState();
};
