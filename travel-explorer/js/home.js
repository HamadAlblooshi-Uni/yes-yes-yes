(function () {
  function fillSelect(el, items, labelFn) {
    items.forEach(function (item) {
      var opt = document.createElement("option");
      if (typeof item === "string") {
        opt.value = item;
        opt.textContent = labelFn ? labelFn(item) : item;
      } else {
        opt.value = item.value;
        opt.textContent = item.label;
      }
      el.appendChild(opt);
    });
  }

  function tileHtml(d, showLink) {
    var href = showLink ? "destinations.html#" + d.id : "destinations.html#" + d.id;
    return (
      '<a class="dest-tile" href="' + href + '">' +
        '<img src="' + d.image + '" alt="' + TE.escapeHtml(d.name + ", " + d.country) + '" loading="lazy" width="600" height="800" />' +
        '<span class="dest-tile__veil" aria-hidden="true"></span>' +
        '<span class="dest-tile__body">' +
          '<h3 class="dest-tile__name">' + TE.escapeHtml(d.name) + "</h3>" +
          '<p class="dest-tile__meta">' + TE.escapeHtml(d.country) + " · ~AED " + d.dailyCostAED + "/day</p>" +
        "</span>" +
      "</a>"
    );
  }

  function renderFinder() {
    var region = document.getElementById("filter-region").value;
    var budget = document.getElementById("filter-budget").value;
    var style = document.getElementById("filter-style").value;
    var list = TE.DESTINATIONS.filter(function (d) {
      if (region && d.region !== region) return false;
      if (budget && d.budget !== budget) return false;
      if (style && d.styles.indexOf(style) === -1) return false;
      return true;
    });
    var box = document.getElementById("finder-results");
    if (!list.length) {
      box.innerHTML = '<p class="empty-state">No destinations match those filters. Try widening your search.</p>';
      return;
    }
    box.innerHTML = list.map(function (d) { return tileHtml(d, true); }).join("");
  }

  function renderFeatured() {
    var picks = TE.DESTINATIONS.slice(0, 4);
    document.getElementById("featured-grid").innerHTML = picks.map(function (d) {
      return tileHtml(d, true);
    }).join("");
  }

  function renderPersonalityQuiz() {
    var root = document.getElementById("personality-quiz");
    var state = TE.loadState();
    if (state.personalityDone) {
      var res = TE.PERSONALITY_RESULTS[state.personalityResult] || TE.PERSONALITY_RESULTS.culture;
      root.innerHTML =
        '<p><strong>You are a ' + TE.escapeHtml(res.title) + ".</strong> " + TE.escapeHtml(res.tip) + "</p>" +
        '<p class="estimate-note">Quiz already completed (+10 pts). Reset passport to retake.</p>' +
        '<div class="btn-row"><a class="btn btn--secondary" href="destinations.html">See matching destinations</a></div>';
      return;
    }

    var answers = [];
    var step = 0;

    function paint() {
      if (step >= TE.PERSONALITY_QUIZ.length) {
        var tallies = {};
        answers.forEach(function (s) { tallies[s] = (tallies[s] || 0) + 1; });
        var winner = Object.keys(tallies).sort(function (a, b) { return tallies[b] - tallies[a]; })[0] || "culture";
        TE.completePersonality(winner);
        var res = TE.PERSONALITY_RESULTS[winner];
        root.innerHTML =
          '<p><strong>You are a ' + TE.escapeHtml(res.title) + ".</strong> " + TE.escapeHtml(res.tip) + "</p>" +
          '<div class="btn-row"><a class="btn btn--primary" href="destinations.html">Explore destinations</a></div>';
        return;
      }
      var q = TE.PERSONALITY_QUIZ[step];
      root.innerHTML =
        '<p class="estimate-note">Question ' + (step + 1) + " of " + TE.PERSONALITY_QUIZ.length + "</p>" +
        "<h3 style=\"margin:0.35rem 0 0.75rem;font-family:var(--font-display)\">" + TE.escapeHtml(q.q) + "</h3>" +
        q.options.map(function (opt, i) {
          return '<button type="button" class="quiz-option" data-i="' + i + '">' + TE.escapeHtml(opt.text) + "</button>";
        }).join("");
      root.querySelectorAll(".quiz-option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var i = Number(btn.getAttribute("data-i"));
          answers.push(q.options[i].style);
          step += 1;
          paint();
        });
      });
    }
    paint();
  }

  document.addEventListener("DOMContentLoaded", function () {
    fillSelect(document.getElementById("filter-region"), TE.REGIONS);
    ["filter-region", "filter-budget", "filter-style"].forEach(function (id) {
      document.getElementById(id).addEventListener("change", renderFinder);
    });
    renderFinder();
    renderFeatured();
    renderPersonalityQuiz();
  });
})();
