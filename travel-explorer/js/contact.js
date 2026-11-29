(function () {
  function emailOk(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function showError(id, msg) {
    var el = document.getElementById(id);
    if (!el) return;
    if (msg) {
      el.hidden = false;
      el.textContent = msg;
    } else {
      el.hidden = true;
      el.textContent = "";
    }
  }

  function renderJourney() {
    var p = TE.passportSummary();
    var s = TE.loadState();
    var favs = s.favourites.map(function (id) {
      var d = TE.getDestination(id);
      return d ? d.name : id;
    });
    var stamps = p.stamps.map(function (id) {
      var d = TE.getDestination(id);
      return d ? d.name : id;
    });
    var planDest = s.planner && s.planner.destinationId ? TE.getDestination(s.planner.destinationId) : null;
    var personality = p.personalityResult && TE.PERSONALITY_RESULTS[p.personalityResult]
      ? TE.PERSONALITY_RESULTS[p.personalityResult].title
      : "Not taken yet";

    document.getElementById("journey-summary").innerHTML =
      '<ul style="margin:0;padding-left:1.1rem;color:var(--muted)">' +
        "<li><strong>Points:</strong> " + p.points + " / " + p.max + "</li>" +
        "<li><strong>Personality:</strong> " + TE.escapeHtml(personality) + "</li>" +
        "<li><strong>Stamps:</strong> " + (stamps.length ? TE.escapeHtml(stamps.join(", ")) : "None yet") + "</li>" +
        "<li><strong>Favourites:</strong> " + (favs.length ? TE.escapeHtml(favs.join(", ")) : "None yet") + "</li>" +
        "<li><strong>Planner:</strong> " + (p.plannerBadge ? "Badge earned" : "In progress") +
          (planDest ? " (" + TE.escapeHtml(planDest.name) + ")" : "") + "</li>" +
        "<li><strong>Travel Ready:</strong> " + (p.travelReadyBadge ? "Badge earned" : "Not yet") + "</li>" +
        "<li><strong>Explorer Master:</strong> " + (p.explorerMaster ? "Yes!" : "Keep exploring") + "</li>" +
      "</ul>" +
      '<p class="estimate-note" style="margin-top:0.85rem">Tip: finish stamps, planner, personality, and travel quiz for Explorer Master.</p>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var interest = document.getElementById("c-interest");
    TE.DESTINATIONS.forEach(function (d) {
      var o = document.createElement("option");
      o.value = d.id;
      o.textContent = d.name;
      interest.appendChild(o);
    });
    renderJourney();
    document.addEventListener("te:passport", renderJourney);

    document.getElementById("contact-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("c-name").value.trim();
      var email = document.getElementById("c-email").value.trim();
      var message = document.getElementById("c-message").value.trim();
      var ok = true;

      if (name.length < 2) {
        showError("err-name", "Please enter your full name (2+ characters).");
        ok = false;
      } else showError("err-name", "");

      if (!emailOk(email)) {
        showError("err-email", "Enter a valid email address.");
        ok = false;
      } else showError("err-email", "");

      if (message.length < 10) {
        showError("err-message", "Message must be at least 10 characters.");
        ok = false;
      } else showError("err-message", "");

      if (!ok) {
        TE.toast("Please fix the highlighted fields.");
        return;
      }

      document.getElementById("form-success").classList.add("is-visible");
      TE.toast("Demo enquiry validated — nothing was sent.");
      e.target.reset();
    });
  });
})();
