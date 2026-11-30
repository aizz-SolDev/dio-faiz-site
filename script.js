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

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  // Teks dan foto utama
  document.title = d.name + " — Portofolio";
  $("heroTagline").textContent = d.tagline;
  $("heroText").textContent = d.heroText;
  $("heroPhoto").src = d.photos.hero;
  $("heroPhoto").alt = d.name;
  $("aboutPhoto").src = d.photos.about;
  $("aboutPhoto").alt = d.name;
  $("year").textContent = new Date().getFullYear();

  // Tombol file PDF
  setLink("btnPortfolio", d.files.portfolio);
  setLink("btnPortfolioBottom", d.files.portfolio);
  setLink("btnCvView", d.files.cv);
  setLink("btnCvBottom", d.files.cv);
  setLink("btnCvDownload", d.files.cv);
  setLink("btnCvDownloadBottom", d.files.cv);
  setLink("linkedinLink", d.linkedin);

  // About
  var aboutBox = $("aboutText");
  d.about.forEach(function (paragraph) {
    aboutBox.appendChild(el("p", "", paragraph));
  });

  var skillList = $("skillList");
  d.skills.forEach(function (skill) {
    skillList.appendChild(el("li", "", skill));
  });

  // Portofolio
  var projectList = $("projectList");
  d.projects.forEach(function (project) {
    var card = el("article", "card");
    card.appendChild(el("h3", "", project.title));
    card.appendChild(el("p", "", project.description));
    project.tags.forEach(function (tag) {
      card.appendChild(el("span", "tag", tag));
    });
    if (project.link) {
      var a = el("a", "card-link", "Lihat proyek ↗");
      a.href = project.link;
      a.target = "_blank";
      a.rel = "noopener";
      card.appendChild(a);
    }
    projectList.appendChild(card);
  });

  // Timeline CV
  function renderTimeline(container, items) {
    items.forEach(function (item) {
      var entry = el("div", "entry");
      entry.appendChild(el("h4", "", item.role));
      entry.appendChild(el("div", "meta", item.place + " · " + item.period));
      if (item.detail) entry.appendChild(el("p", "", item.detail));
      container.appendChild(entry);
    });
  }
  renderTimeline($("educationList"), d.education);
  renderTimeline($("experienceList"), d.experience);

  // Sertifikat
  var certList = $("certList");
  if (!d.certificates.length) {
    $("certificates").setAttribute("hidden", "");
  }
  d.certificates.forEach(function (cert) {
    var card = el("article", "card");
    card.appendChild(el("h3", "", cert.title));
    card.appendChild(el("p", "", cert.issuer + " · " + cert.year));
    if (cert.link) {
      var a = el("a", "card-link", "Lihat sertifikat ↗");
      a.href = cert.link;
      a.target = "_blank";
      a.rel = "noopener";
      card.appendChild(a);
    }
    certList.appendChild(card);
  });
})();
