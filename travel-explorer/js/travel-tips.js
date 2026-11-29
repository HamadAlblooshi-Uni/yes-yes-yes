(function () {
  var PACK_KEY = "travelExplorer_packing_v1";

  function loadPacking() {
    try {
      return JSON.parse(localStorage.getItem(PACK_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function savePacking(data) {
    localStorage.setItem(PACK_KEY, JSON.stringify(data));
  }

  function fillDest() {
    var sel = document.getElementById("budget-dest");
    TE.DESTINATIONS.forEach(function (d) {
      var o = document.createElement("option");
      o.value = d.id;
      o.textContent = d.name;
      sel.appendChild(o);
    });
    var prefs = TE.loadState().budgetPrefs;
    if (prefs) {
      if (prefs.destinationId) sel.value = prefs.destinationId;
      document.getElementById("budget-days").value = prefs.days || 5;
      document.getElementById("budget-travellers").value = prefs.travellers || 1;
      document.getElementById("budget-style").value = prefs.style || "mid";
    }
  }

  function calcBudget() {
    var dest = TE.getDestination(document.getElementById("budget-dest").value);
    var days = Math.max(1, Number(document.getElementById("budget-days").value) || 1);
    var travellers = Math.max(1, Number(document.getElementById("budget-travellers").value) || 1);
    var style = document.getElementById("budget-style").value;
    var mult = style === "budget" ? 0.75 : style === "luxury" ? 1.4 : 1;
    var daily = Math.round(dest.dailyCostAED * mult);
    var total = daily * days * travellers;
    TE.updateState(function (s) {
      s.budgetPrefs = { destinationId: dest.id, days: days, travellers: travellers, style: style };
    });
    var box = document.getElementById("budget-result");
    box.hidden = false;
    document.getElementById("budget-total").textContent = "AED " + total.toLocaleString("en-AE");
    document.getElementById("budget-breakdown").textContent =
      "~AED " + daily + " per person / day × " + days + " days × " + travellers +
      " traveller(s) in " + dest.name + ". Illustrative estimate only.";
  }

  function renderPacking() {
    var type = document.getElementById("packing-type").value;
    var items = TE.PACKING[type] || [];
    var saved = loadPacking();
    var checked = saved[type] || {};
    var root = document.getElementById("packing-list");
    root.innerHTML =
      '<div><h3 style="font-family:var(--font-display);font-size:1rem;margin:0">' + type.charAt(0).toUpperCase() + type.slice(1) + " kit</h3>" +
      "<ul style=\"list-style:none;padding:0;margin:0.5rem 0 0\">" +
      items.map(function (item, i) {
        var id = "pack-" + type + "-" + i;
        var on = !!checked[item];
        return (
          '<li style="margin:0.35rem 0"><label for="' + id + '" style="font-weight:500;display:flex;gap:0.5rem;align-items:center">' +
            '<input type="checkbox" id="' + id + '" data-item="' + TE.escapeHtml(item) + '"' + (on ? " checked" : "") + " />" +
            TE.escapeHtml(item) +
          "</label></li>"
        );
      }).join("") +
      "</ul></div>";
    root.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var data = loadPacking();
        data[type] = data[type] || {};
        data[type][cb.getAttribute("data-item")] = cb.checked;
        savePacking(data);
      });
    });
  }

  function renderTravelQuiz() {
    var root = document.getElementById("travel-quiz");
    var state = TE.loadState();
    if (state.travelReadyBadge) {
      root.innerHTML = '<p><strong>Travel Ready badge unlocked.</strong> You scored at least 4/5 previously. Reset passport to retake for practice (points stay one-time).</p>';
      return;
    }

    var picks = new Array(TE.TRAVEL_QUIZ.length).fill(null);
    root.innerHTML = TE.TRAVEL_QUIZ.map(function (q, qi) {
      return (
        '<fieldset style="border:1px solid var(--line);border-radius:12px;padding:0.85rem 1rem;margin:0 0 0.75rem">' +
          "<legend style=\"font-weight:700;padding:0 0.35rem\">Q" + (qi + 1) + ". " + TE.escapeHtml(q.q) + "</legend>" +
          q.options.map(function (opt, oi) {
            var id = "tq-" + qi + "-" + oi;
            return (
              '<label for="' + id + '" style="display:flex;gap:0.5rem;align-items:flex-start;font-weight:500;margin:0.35rem 0">' +
                '<input type="radio" name="tq-' + qi + '" id="' + id + '" value="' + oi + '" />' +
                '<span>' + TE.escapeHtml(opt) + "</span>" +
              "</label>"
            );
          }).join("") +
        "</fieldset>"
      );
    }).join("") +
      '<button type="button" class="btn btn--primary" id="tq-submit">Submit quiz</button>' +
      '<p id="tq-result" class="estimate-note" style="margin-top:0.75rem" role="status"></p>';

    root.querySelectorAll("input[type=radio]").forEach(function (r) {
      r.addEventListener("change", function () {
        var qi = Number(r.name.replace("tq-", ""));
        picks[qi] = Number(r.value);
      });
    });

    document.getElementById("tq-submit").addEventListener("click", function () {
      if (picks.some(function (p) { return p === null; })) {
        document.getElementById("tq-result").textContent = "Answer every question before submitting.";
        return;
      }
      var score = 0;
      TE.TRAVEL_QUIZ.forEach(function (q, i) {
        if (picks[i] === q.answer) score += 1;
      });
      var result = TE.tryTravelReady(score, TE.TRAVEL_QUIZ.length);
      var msg = "You scored " + score + "/" + TE.TRAVEL_QUIZ.length + ".";
      if (result.awarded) msg += " Travel Ready badge unlocked (+20)!";
      else if (score < 4) msg += " Need at least 4/5 for the badge — review and try again.";
      document.getElementById("tq-result").textContent = msg;
      if (result.awarded) {
        setTimeout(function () { renderTravelQuiz(); }, 1200);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    fillDest();
    document.getElementById("budget-calc").addEventListener("click", calcBudget);
    document.getElementById("packing-type").addEventListener("change", renderPacking);
    renderPacking();
    renderTravelQuiz();
  });
})();
