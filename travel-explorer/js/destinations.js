(function () {
  var lastFocus = null;

  function isFav(id) {
    return TE.loadState().favourites.indexOf(id) !== -1;
  }

  function toggleFav(id) {
    TE.updateState(function (s) {
      var i = s.favourites.indexOf(id);
      if (i === -1) s.favourites.push(id);
      else s.favourites.splice(i, 1);
    });
  }

  function hasStamp(id) {
    return TE.loadState().stamps.indexOf(id) !== -1;
  }

  function fillRegions() {
    var sel = document.getElementById("dest-region");
    TE.REGIONS.forEach(function (r) {
      var o = document.createElement("option");
      o.value = r;
      o.textContent = r;
      sel.appendChild(o);
    });
  }

  function filtered() {
    var q = (document.getElementById("dest-search").value || "").trim().toLowerCase();
    var region = document.getElementById("dest-region").value;
    var budget = document.getElementById("dest-budget").value;
    var style = document.getElementById("dest-style").value;
    var favOnly = document.getElementById("dest-fav-only").value === "fav";
    return TE.DESTINATIONS.filter(function (d) {
      if (favOnly && !isFav(d.id)) return false;
      if (region && d.region !== region) return false;
      if (budget && d.budget !== budget) return false;
      if (style && d.styles.indexOf(style) === -1) return false;
      if (q) {
        var hay = (d.name + " " + d.country + " " + d.tagline).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderGrid() {
    var list = filtered();
    var grid = document.getElementById("dest-grid");
    if (!list.length) {
      grid.innerHTML = '<p class="empty-state">No destinations match. Clear a filter or search term.</p>';
      return;
    }
    grid.innerHTML = list.map(function (d) {
      var stamped = hasStamp(d.id) ? '<span class="chip">Stamp earned</span>' : "";
      return (
        '<article class="dest-tile" style="cursor:pointer" data-open="' + d.id + '" tabindex="0" role="button" aria-label="Open ' + TE.escapeHtml(d.name) + ' details">' +
          '<button type="button" class="dest-tile__fav' + (isFav(d.id) ? " is-on" : "") + '" data-fav="' + d.id + '" aria-label="' + (isFav(d.id) ? "Remove from" : "Add to") + ' favourites" aria-pressed="' + (isFav(d.id) ? "true" : "false") + '">♥</button>' +
          '<img src="' + d.image + '" alt="' + TE.escapeHtml(d.name + " in " + d.country) + '" loading="lazy" width="600" height="800" />' +
          '<span class="dest-tile__veil" aria-hidden="true"></span>' +
          '<span class="dest-tile__body">' +
            '<h2 class="dest-tile__name">' + TE.escapeHtml(d.name) + "</h2>" +
            '<p class="dest-tile__meta">' + TE.escapeHtml(d.country) + " · " + TE.escapeHtml(d.region) + " · ~AED " + d.dailyCostAED + "/day</p>" +
            '<div class="chip-row" style="margin-top:0.45rem">' +
              d.styles.map(function (s) { return '<span class="chip">' + s + "</span>"; }).join("") +
              stamped +
            "</div>" +
          "</span>" +
        "</article>"
      );
    }).join("");

    grid.querySelectorAll("[data-fav]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleFav(btn.getAttribute("data-fav"));
        renderGrid();
      });
    });
    grid.querySelectorAll("[data-open]").forEach(function (card) {
      function open() { openModal(card.getAttribute("data-open")); }
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-fav]")) return;
        open();
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(id) {
    var d = TE.getDestination(id);
    if (!d) return;
    lastFocus = document.activeElement;
    var modal = document.getElementById("dest-modal");
    var body = document.getElementById("modal-body");
    var stamped = hasStamp(d.id);
    body.innerHTML =
      '<div class="detail-hero">' +
        '<img src="' + d.image + '" alt="' + TE.escapeHtml(d.name) + '" />' +
        "<div>" +
          '<p class="chip-row">' + d.styles.map(function (s) { return '<span class="chip">' + s + "</span>"; }).join("") + "</p>" +
          '<h2 id="modal-title" style="font-family:var(--font-display);margin:0.5rem 0 0.25rem">' + TE.escapeHtml(d.name) + "</h2>" +
          "<p style=\"margin:0;color:var(--muted)\">" + TE.escapeHtml(d.country) + " · " + TE.escapeHtml(d.region) + "</p>" +
          "<p>" + TE.escapeHtml(d.blurb) + "</p>" +
          "<p><strong>~AED " + d.dailyCostAED + "</strong> / day · Best: " + TE.escapeHtml(d.bestMonths) + "</p>" +
          '<p class="estimate-note">Illustrative estimate only.</p>' +
        "</div>" +
      "</div>" +
      "<h3 style=\"font-family:var(--font-display);margin:1rem 0 0.4rem\">Highlights</h3>" +
      "<ul>" + d.highlights.map(function (h) { return "<li>" + TE.escapeHtml(h) + "</li>"; }).join("") + "</ul>" +
      '<div id="trivia-box" style="margin-top:1rem">' +
        (stamped
          ? '<p class="chip">Passport stamp already earned for ' + TE.escapeHtml(d.name) + ".</p>"
          : '<h3 style="font-family:var(--font-display);margin:0 0 0.5rem">Earn a stamp (+5)</h3>' +
            "<p>" + TE.escapeHtml(d.trivia.q) + "</p>" +
            d.trivia.options.map(function (opt, i) {
              return '<button type="button" class="quiz-option" data-ans="' + i + '">' + TE.escapeHtml(opt) + "</button>";
            }).join("") +
            '<p class="field-error" id="trivia-feedback" hidden></p>') +
      "</div>" +
      '<div class="btn-row" style="margin-top:1rem">' +
        '<a class="btn btn--secondary" href="activities.html?dest=' + d.id + '">Plan activities</a>' +
        '<button type="button" class="btn btn--outline" data-close="1">Close</button>' +
      "</div>";

    modal.hidden = false;
    modal.removeAttribute("hidden");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();

    body.querySelectorAll("[data-ans]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pick = Number(btn.getAttribute("data-ans"));
        var feedback = document.getElementById("trivia-feedback");
        body.querySelectorAll("[data-ans]").forEach(function (b) {
          b.disabled = true;
          var idx = Number(b.getAttribute("data-ans"));
          if (idx === d.trivia.answer) b.classList.add("is-correct");
          if (idx === pick && pick !== d.trivia.answer) b.classList.add("is-wrong");
        });
        if (pick === d.trivia.answer) {
          TE.earnStamp(d.id);
          if (feedback) {
            feedback.hidden = false;
            feedback.style.color = "#145c36";
            feedback.textContent = "Correct! Stamp added to your passport.";
          }
          renderGrid();
        } else if (feedback) {
          feedback.hidden = false;
          feedback.textContent = "Not quite — try another destination or reopen after reset.";
        }
      });
    });
  }

  function closeModal() {
    var modal = document.getElementById("dest-modal");
    modal.classList.remove("is-open");
    modal.hidden = true;
    modal.setAttribute("hidden", "hidden");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("DOMContentLoaded", function () {
    fillRegions();
    ["dest-search", "dest-region", "dest-budget", "dest-style", "dest-fav-only"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", renderGrid);
      document.getElementById(id).addEventListener("change", renderGrid);
    });
    renderGrid();

    var modal = document.getElementById("dest-modal");
    modal.addEventListener("click", function (e) {
      if (e.target.getAttribute("data-close")) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });

    var hash = (location.hash || "").replace("#", "");
    if (hash && TE.getDestination(hash)) {
      openModal(hash);
    }
  });
})();
