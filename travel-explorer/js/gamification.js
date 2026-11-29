window.TE = window.TE || {};

TE.POINTS = {
  personality: 10,
  stamp: 5,
  planner: 20,
  travelReady: 20
};

TE.awardOnce = function (awardKey, points, meta) {
  var awarded = false;
  var state = TE.updateState(function (s) {
    if (s.awards[awardKey]) return;
    s.awards[awardKey] = Object.assign({ at: Date.now(), points: points }, meta || {});
    s.points = (s.points || 0) + points;
    awarded = true;
  });
  if (awarded) {
    TE.checkExplorerMaster();
    TE.notifyAward(awardKey, points);
  }
  return { awarded: awarded, state: TE.loadState() };
};

TE.completePersonality = function (resultKey) {
  TE.updateState(function (s) {
    s.personalityDone = true;
    s.personalityResult = resultKey;
  });
  return TE.awardOnce("personality", TE.POINTS.personality, { result: resultKey });
};

TE.earnStamp = function (destinationId) {
  var state = TE.loadState();
  if (state.stamps.indexOf(destinationId) !== -1) {
    return { awarded: false, state: state, already: true };
  }
  TE.updateState(function (s) {
    if (s.stamps.indexOf(destinationId) === -1) s.stamps.push(destinationId);
  });
  return TE.awardOnce("stamp_" + destinationId, TE.POINTS.stamp, { destinationId: destinationId });
};

TE.tryPlannerBadge = function (plan) {
  var categories = {};
  plan.days.forEach(function (day) {
    day.forEach(function (actId) {
      var act = TE.getActivity(actId);
      if (act) categories[act.category] = true;
    });
  });
  var filledDays = plan.days.filter(function (d) { return d.length > 0; }).length;
  var catCount = Object.keys(categories).length;
  if (filledDays >= 3 && catCount >= 2) {
    TE.updateState(function (s) {
      s.plannerBadge = true;
      s.planner = plan;
    });
    return TE.awardOnce("planner", TE.POINTS.planner, { categories: catCount });
  }
  TE.updateState(function (s) { s.planner = plan; });
  return { awarded: false, state: TE.loadState(), reason: "Need activities on all 3 days across 2+ categories." };
};

TE.tryTravelReady = function (score, total) {
  if (score >= 4) {
    TE.updateState(function (s) { s.travelReadyBadge = true; });
    return TE.awardOnce("travelReady", TE.POINTS.travelReady, { score: score, total: total });
  }
  return { awarded: false, state: TE.loadState(), score: score };
};

TE.checkExplorerMaster = function () {
  var s = TE.loadState();
  var stampsDone = s.stamps.length >= TE.DESTINATIONS.length;
  var all =
    s.personalityDone &&
    stampsDone &&
    s.plannerBadge &&
    s.travelReadyBadge;
  if (all && !s.explorerMaster) {
    TE.updateState(function (st) { st.explorerMaster = true; });
    TE.notifyAward("explorerMaster", 0);
  }
};

TE.maxPoints = function () {
  return TE.POINTS.personality + TE.POINTS.stamp * TE.DESTINATIONS.length + TE.POINTS.planner + TE.POINTS.travelReady;
};

TE.passportSummary = function () {
  var s = TE.loadState();
  return {
    points: s.points || 0,
    max: TE.maxPoints(),
    stamps: s.stamps.slice(),
    personalityDone: !!s.personalityDone,
    personalityResult: s.personalityResult,
    plannerBadge: !!s.plannerBadge,
    travelReadyBadge: !!s.travelReadyBadge,
    explorerMaster: !!s.explorerMaster
  };
};

TE.notifyAward = function (awardKey, points) {
  var labels = {
    personality: "Traveller personality quiz complete (+10)",
    planner: "Adventure Planner badge unlocked (+20)",
    travelReady: "Travel Ready badge unlocked (+20)",
    explorerMaster: "Explorer Master achieved — passport complete!"
  };
  var msg = labels[awardKey];
  if (!msg && awardKey.indexOf("stamp_") === 0) {
    var id = awardKey.replace("stamp_", "");
    var dest = TE.getDestination(id);
    msg = "Stamp earned: " + (dest ? dest.name : id) + " (+" + points + ")";
  }
  if (!msg) msg = "Achievement unlocked" + (points ? " (+" + points + ")" : "");
  TE.toast(msg);
  document.dispatchEvent(new CustomEvent("te:passport", { detail: TE.passportSummary() }));
};

TE.toast = function (message) {
  var el = document.getElementById("te-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "te-toast";
    el.className = "te-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(TE._toastTimer);
  TE._toastTimer = setTimeout(function () {
    el.classList.remove("is-visible");
  }, 3200);
};
