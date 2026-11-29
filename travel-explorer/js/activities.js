(function () {
  var plan = { destinationId: null, days: [[], [], []] };

  function loadPlan() {
    var s = TE.loadState();
    if (s.planner && s.planner.days) {
      plan = {
        destinationId: s.planner.destinationId || null,
        days: s.planner.days.map(function (d) { return d.slice(); })
      };
      while (plan.days.length < 3) plan.days.push([]);
    }
  }

  function fillDestinations() {
    var sel = document.getElementById("plan-destination");
    sel.innerHTML = "";
    TE.DESTINATIONS.forEach(function (d) {
      var o = document.createElement("option");
      o.value = d.id;
      o.textContent = d.name + " (" + d.country + ")";
      sel.appendChild(o);
    });
    var params = new URLSearchParams(location.search);
    var fromUrl = params.get("dest");
    if (fromUrl && TE.getDestination(fromUrl)) plan.destinationId = fromUrl;
    if (!plan.destinationId) plan.destinationId = TE.DESTINATIONS[0].id;
    sel.value = plan.destinationId;
  }

  function renderDays() {
    var root = document.getElementById("planner-days");
    root.innerHTML = plan.days.map(function (day, di) {
      var items = day.map(function (actId, ai) {
        var act = TE.getActivity(actId);
        if (!act) return "";
        return (
          '<div class="plan-item">' +
            "<span>" + TE.escapeHtml(act.name) +
            '<br><span class="activity-row__meta">' + act.category + " · ~AED " + act.costAED + "</span></span>" +
            '<button type="button" data-remove="' + di + "-" + ai + '" aria-label="Remove ' + TE.escapeHtml(act.name) + '">×</button>' +
          "</div>"
        );
      }).join("") || '<p class="estimate-note">No activities yet.</p>';
      return '<div class="day-col"><h3>Day ' + (di + 1) + "</h3>" + items + "</div>";
    }).join("");

    root.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var parts = btn.getAttribute("data-remove").split("-");
        var di = Number(parts[0]);
        var ai = Number(parts[1]);
        plan.days[di].splice(ai, 1);
        renderDays();
        updateStatus();
      });
    });
  }

  function renderActivities() {
    var destId = document.getElementById("plan-destination").value;
    var cat = document.getElementById("plan-category").value;
    plan.destinationId = destId;
    var list = TE.activitiesFor(destId).filter(function (a) {
      return !cat || a.category === cat;
    });
    var box = document.getElementById("activity-list");
    if (!list.length) {
      box.innerHTML = '<p class="empty-state">No activities for this filter.</p>';
      return;
    }
    box.innerHTML = list.map(function (a) {
      return (
        '<div class="activity-row">' +
          "<div><strong>" + TE.escapeHtml(a.name) + "</strong>" +
          '<div class="activity-row__meta">' + a.category + " · " + a.durationHrs + "h · ~AED " + a.costAED + "</div></div>" +
          '<button type="button" class="btn btn--sm btn--secondary" data-add="' + a.id + '">Add</button>' +
        "</div>"
      );
    }).join("");
    box.querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var day = Number(document.getElementById("plan-day-target").value);
        plan.days[day].push(btn.getAttribute("data-add"));
        renderDays();
        updateStatus();
      });
    });
  }

  function updateStatus() {
    var cats = {};
    var filled = 0;
    plan.days.forEach(function (day) {
      if (day.length) filled += 1;
      day.forEach(function (id) {
        var a = TE.getActivity(id);
        if (a) cats[a.category] = true;
      });
    });
    var catCount = Object.keys(cats).length;
    var el = document.getElementById("plan-status");
    var ready = filled >= 3 && catCount >= 2;
    el.textContent = ready
      ? "Ready for the Adventure Planner badge: 3 days filled across " + catCount + " categories."
      : "Progress: " + filled + "/3 days filled, " + catCount + "/2+ categories. Costs are illustrative AED estimates.";
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadPlan();
    fillDestinations();
    renderDays();
    renderActivities();
    updateStatus();

    document.getElementById("plan-destination").addEventListener("change", function () {
      plan.destinationId = this.value;
      plan.days = [[], [], []];
      renderDays();
      renderActivities();
      updateStatus();
    });
    document.getElementById("plan-category").addEventListener("change", renderActivities);

    document.getElementById("plan-save").addEventListener("click", function () {
      var result = TE.tryPlannerBadge({
        destinationId: plan.destinationId,
        days: plan.days.map(function (d) { return d.slice(); })
      });
      if (result.awarded) {
        updateStatus();
      } else if (result.reason) {
        TE.toast(result.reason);
      } else {
        TE.toast("Plan saved. Badge already earned or requirements unmet.");
      }
      updateStatus();
    });

    document.getElementById("plan-clear").addEventListener("click", function () {
      if (!confirm("Clear the current 3-day plan?")) return;
      plan.days = [[], [], []];
      TE.updateState(function (s) {
        s.planner = { destinationId: plan.destinationId, days: [[], [], []] };
      });
      renderDays();
      updateStatus();
    });
  });
})();
