window.TE = window.TE || {};

TE.PAGES = [
  { href: "index.html", label: "Home", id: "home" },
  { href: "destinations.html", label: "Destinations", id: "destinations" },
  { href: "activities.html", label: "Activities", id: "activities" },
  { href: "travel-tips.html", label: "Travel Tips", id: "tips" },
  { href: "contact.html", label: "Contact", id: "contact" }
];

TE.currentPage = function () {
  var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (!file || file === "") file = "index.html";
  var map = {
    "index.html": "home",
    "destinations.html": "destinations",
    "activities.html": "activities",
    "travel-tips.html": "tips",
    "contact.html": "contact"
  };
  return map[file] || "home";
};

TE.renderTeam = function () {
  return TE.TEAM.map(function (m) {
    return '<span class="team-member"><strong>' + m.name + "</strong> (" + m.id + ")</span>";
  }).join('<span class="team-sep" aria-hidden="true">·</span>');
};

TE.renderPassport = function () {
  var p = TE.passportSummary();
  var pct = Math.round((p.points / p.max) * 100);
  return (
    '<aside class="passport" aria-label="Explorer Passport">' +
      '<div class="passport__head">' +
        '<span class="passport__title">Explorer Passport</span>' +
        '<span class="passport__points">' + p.points + " / " + p.max + " pts</span>" +
      "</div>" +
      '<div class="passport__bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + p.max + '" aria-valuenow="' + p.points + '" aria-label="Passport points">' +
        '<span style="width:' + pct + '%"></span>' +
      "</div>" +
      '<ul class="passport__badges">' +
        '<li class="' + (p.personalityDone ? "is-on" : "") + '">Personality</li>' +
        '<li class="' + (p.stamps.length ? "is-on" : "") + '">Stamps ' + p.stamps.length + "/8</li>" +
        '<li class="' + (p.plannerBadge ? "is-on" : "") + '">Planner</li>' +
        '<li class="' + (p.travelReadyBadge ? "is-on" : "") + '">Travel Ready</li>' +
        '<li class="' + (p.explorerMaster ? "is-on" : "") + '">Master</li>' +
      "</ul>" +
      '<button type="button" class="btn btn--ghost btn--sm" id="passport-reset">Reset progress</button>' +
    "</aside>"
  );
};

TE.mountShell = function () {
  var active = TE.currentPage();
  var header = document.getElementById("site-header");
  var footer = document.getElementById("site-footer");
  if (!header || !footer) return;

  var navLinks = TE.PAGES.map(function (p) {
    var cls = p.id === active ? ' class="is-active"' : "";
    return '<a href="' + p.href + '"' + cls + ' aria-current="' + (p.id === active ? "page" : "false") + '">' + p.label + "</a>";
  }).join("");

  header.innerHTML =
    '<div class="header__top">' +
      '<a class="brand" href="index.html">' +
        '<span class="brand__mark" aria-hidden="true"></span>' +
        '<span class="brand__lockup"><span class="brand__eyebrow">Student travel guide</span><span class="brand__text">Travel Explorer</span></span>' +
      "</a>" +
      '<button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">' +
        '<span></span><span></span><span></span>' +
      "</button>" +
      '<nav class="site-nav" id="site-nav" aria-label="Primary">' + navLinks + "</nav>" +
    "</div>" +
    '<div class="header__team" aria-label="Team members">' + TE.renderTeam() + "</div>";

  footer.innerHTML =
    '<div class="footer__grid">' +
      '<div><strong class="footer__brand">Travel Explorer</strong><p class="footer__lede">Student destination guide &amp; trip planner with Explorer Passport progress.</p><p>Costs shown in AED are illustrative estimates only — not live prices or bookings.</p></div>' +
      '<div><h2 class="footer__h">Explore</h2><ul class="footer__links">' +
        TE.PAGES.map(function (p) { return "<li><a href=\"" + p.href + "\">" + p.label + "</a></li>"; }).join("") +
      "</ul></div>" +
      '<div><h2 class="footer__h">Studio notes</h2><p>Photos via Unsplash. Short travel clip via Pexels. Built with plain HTML, CSS &amp; JavaScript for coursework.</p></div>' +
    "</div>" +
    '<p class="footer__copy">© 2026 Travel Explorer · Omar · Mohammed · Hamad</p>';

  var passportSlot = document.getElementById("passport-slot");
  if (passportSlot) {
    passportSlot.innerHTML = TE.renderPassport();
    TE.bindPassportReset();
  }

  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  document.addEventListener("te:passport", function () {
    if (passportSlot) {
      passportSlot.innerHTML = TE.renderPassport();
      TE.bindPassportReset();
    }
  });

  TE.revealOnScroll();
};

TE.bindPassportReset = function () {
  var btn = document.getElementById("passport-reset");
  if (!btn) return;
  btn.addEventListener("click", function () {
    if (confirm("Reset all Explorer Passport progress, favourites, and planner data?")) {
      TE.resetState();
      TE.toast("Passport reset.");
      document.dispatchEvent(new CustomEvent("te:passport", { detail: TE.passportSummary() }));
      location.reload();
    }
  });
};

TE.revealOnScroll = function () {
  var nodes = document.querySelectorAll(".reveal");
  if (!nodes.length || !("IntersectionObserver" in window)) {
    nodes.forEach(function (n) { n.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  nodes.forEach(function (n) { io.observe(n); });
};

TE.escapeHtml = function (str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
};

document.addEventListener("DOMContentLoaded", function () {
  TE.mountShell();
});
