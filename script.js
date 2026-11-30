(function () {
  "use strict";

  var d = window.SITE_DATA;
  if (!d) {
    console.error("data.js belum dimuat.");
    return;
  }

  function $(id) { return document.getElementById(id); }

  var viewer = $("viewer");
  var frame = $("viewerFrame");

  function openViewer(title, href) {
    $("viewerTitle").textContent = title;
    frame.data = href;
    $("viewerDownload").href = href;
    $("viewerOpen").href = href;
    viewer.hidden = false;
    document.body.classList.add("locked");
  }

  function closeViewer() {
    viewer.hidden = true;
    frame.data = "";
    document.body.classList.remove("locked");
  }

  document.title = d.name + " — Portofolio";
  $("heroPhoto").src = d.photos.hero;
  $("heroPhoto").alt = d.name;

  $("openPortfolio").addEventListener("click", function () {
    openViewer("Portofolio", d.files.portfolio);
  });
  $("openCv").addEventListener("click", function () {
    openViewer("Curriculum Vitae", d.files.cv);
  });
  $("viewerClose").addEventListener("click", closeViewer);
  viewer.addEventListener("click", function (e) {
    if (e.target === viewer) closeViewer();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !viewer.hidden) closeViewer();
  });
})();
