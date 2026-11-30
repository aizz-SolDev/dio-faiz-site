(function () {
  "use strict";

  var d = window.SITE_DATA;
  if (!d) {
    console.error("data.js belum dimuat.");
    return;
  }

  function $(id) { return document.getElementById(id); }

  function setLink(id, href) {
    var el = $(id);
    if (!el) return;
    if (href) {
      el.setAttribute("href", href);
    } else {
      el.setAttribute("hidden", "");
    }
  }

  document.title = d.name + " — Portofolio";
  $("heroTagline").textContent = d.tagline;
  $("heroText").textContent = d.heroText;
  $("heroPhoto").src = d.photos.hero;
  $("heroPhoto").alt = d.name;

  setLink("btnPortfolio", d.files.portfolio);
  setLink("btnCvView", d.files.cv);
})();
