(function () {
  "use strict";

  var d = window.SITE_DATA;
  if (!d) {
    console.error("data.js belum dimuat.");
    return;
  }

  var PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";

  function $(id) { return document.getElementById(id); }

  var viewer = $("viewer");
  var pages = $("viewerPages");

  function loadPdfJs(callback) {
    if (window.pdfjsLib) return callback();
    var s = document.createElement("script");
    s.src = PDFJS + "pdf.min.js";
    s.onload = function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
      callback();
    };
    s.onerror = function () { pages.textContent = "Dokumen gagal dimuat."; };
    document.head.appendChild(s);
  }

  function renderPage(pdf, n, width) {
    return pdf.getPage(n).then(function (page) {
      var dpr = window.devicePixelRatio || 1;
      var base = page.getViewport({ scale: 1 });
      var vp = page.getViewport({ scale: (width / base.width) * dpr });
      var canvas = document.createElement("canvas");
      canvas.width = vp.width;
      canvas.height = vp.height;
      canvas.style.width = (vp.width / dpr) + "px";
      pages.appendChild(canvas);
      return page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
    });
  }

  function showPdf(href) {
    pages.textContent = "Memuat dokumen...";
    loadPdfJs(function () {
      window.pdfjsLib.getDocument(href).promise.then(function (pdf) {
        pages.textContent = "";
        var width = pages.clientWidth - 32;
        var chain = Promise.resolve();
        for (var n = 1; n <= pdf.numPages; n++) {
          (function (num) {
            chain = chain.then(function () { return renderPage(pdf, num, width); });
          })(n);
        }
        return chain;
      }).catch(function () {
        pages.textContent = "Dokumen tidak bisa ditampilkan.";
      });
    });
  }

  function openViewer(title, href) {
    $("viewerTitle").textContent = title;
    $("viewerDownload").href = href;
    viewer.hidden = false;
    document.body.classList.add("locked");
    showPdf(href);
  }

  function closeViewer() {
    viewer.hidden = true;
    pages.textContent = "";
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
