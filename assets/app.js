/* Fil de famille : moteur du site. Lit window.FAMILLE (famille.js) et construit toutes les sections.
   Aucun contenu de famille ici : ce fichier est identique pour tous les clients. */
(function () {
  "use strict";
  var F = window.FAMILLE;
  if (!F) { document.body.innerHTML = "<p class='load-error'>Fichier famille.js introuvable.</p>"; return; }
  document.documentElement.classList.add("js");

  /* ---------- Outils ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var byId = {}; F.personnes.forEach(function (p) { byId[p.id] = p; });
  var photoById = {}; F.photos.forEach(function (p) { photoById[p.id] = p; });
  var archiveById = {}; (F.archives || []).forEach(function (a) { archiveById[a.id] = a; });
  var TYPES = { lettre: "Lettre", carte: "Carte postale", document: "Document", recette: "Recette", objet: "Objet" };
  var full = function (p) { return p.prenom + " " + p.nom; };
  var initials = function (p) { return (p.prenom[0] + p.nom[0]).toUpperCase(); };
  var years = function (p) { return p.deces ? p.naissance + " – " + p.deces : "née en " .replace("née", p.genre === "h" ? "né" : "née") + p.naissance; };
  var shortYears = function (p) { return p.deces ? p.naissance + " – " + p.deces : "° " + p.naissance; };
  var medal = function (p, cls) { return '<span class="medal' + (p.deces ? "" : " alive") + (cls ? " " + cls : "") + '" aria-hidden="true">' + esc(initials(p)) + "</span>"; };
  var demo = F.demo && F.demo.actif;

  /* ---------- En-tête, accueil, citation ---------- */
  document.title = F.titre;
  $("#brand").textContent = F.titre;
  $("#heroTitre").textContent = F.titre;
  $("#heroSous").textContent = F.sousTitre;
  $("#heroPeriode").textContent = F.periode;
  $("#heroLegende").textContent = F.legendeAccueil || "";
  var heroImg = $("#heroImg");
  heroImg.style.backgroundImage = "url('" + F.photoAccueil + "')";
  heroImg.setAttribute("aria-label", F.legendeAccueil || F.titre);
  var gens = F.generations.length;
  var first = Math.min.apply(null, F.personnes.map(function (p) { return p.naissance; }));
  var span = new Date().getFullYear() - first;
  $("#heroStats").innerHTML =
    "<div><dt>" + gens + "</dt><dd>générations</dd></div>" +
    "<div><dt>" + F.personnes.length + "</dt><dd>membres de la famille</dd></div>" +
    "<div><dt>" + span + "</dt><dd>ans d'histoire</dd></div>";
  if (F.citationAccueil) {
    $("#citation").innerHTML = "« " + esc(F.citationAccueil.texte) + " »<cite>" + esc(F.citationAccueil.auteur) + "</cite>";
  }
  if (demo) { $("#ribbon").hidden = false; $("#fildefamille").hidden = false; }
  else { document.querySelectorAll(".demo-note, .demo-only").forEach(function (n) { n.remove(); }); }

  /* ---------- Chapitres ---------- */
  $("#chapitres").innerHTML = F.chapitres.map(function (c) {
    var ph = photoById[c.photo];
    return '<article class="chapter reveal">' +
      (ph ? '<figure class="chapter-photo mounted"><button class="bare" data-photo="' + esc(ph.id) + '" aria-label="Agrandir la photo : ' + esc(ph.titre) + '"><img src="' + esc(ph.fichier) + '" alt="' + esc(ph.titre) + '" loading="lazy"></button><figcaption>' + esc(ph.titre) + ", " + esc(ph.annee) + "</figcaption></figure>" : "") +
      '<div class="chapter-text"><p class="chapter-period">' + esc(c.periode) + "</p><h3>" + esc(c.titre) + "</h3>" +
      c.texte.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      (c.citation ? '<p class="pull">' + esc(c.citation) + "</p>" : "") + "</div></article>";
  }).join("");

  /* ---------- Arbre ---------- */
  var tree = $("#tree");
  var svg = $("#treeLines");
  tree.insertAdjacentHTML("beforeend", F.generations.map(function (g, gi) {
    return '<div class="gen" data-gen="' + gi + '"><span class="gen-label">' + esc(g.titre) + "</span>" +
      g.groupes.map(function (grp) {
        return '<div class="unit' + (grp.length > 1 ? " couple" : "") + '" data-members="' + esc(grp.join(" ")) + '">' +
          grp.map(function (id) {
            var p = byId[id];
            return '<button class="pcard" data-person="' + esc(id) + '">' + medal(p) +
              "<b>" + esc(p.prenom) + "</b><small>" + esc(shortYears(p)) + "</small></button>";
          }).join("") + "</div>";
      }).join("") + "</div>";
  }).join(""));

  function unitOf(id) { return $$(".unit", tree).filter(function (u) { return u.dataset.members.split(" ").indexOf(id) > -1; })[0]; }
  function drawTree() {
    var box = tree.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    var paths = [];
    F.unions.forEach(function (u) {
      var unit = unitOf(u.partenaires[0]);
      if (!unit || !u.enfants.length) return;
      var ub = unit.getBoundingClientRect();
      var px = ub.left + ub.width / 2 - box.left, py = ub.bottom - box.top;
      u.enfants.forEach(function (cid) {
        var c = $('.pcard[data-person="' + cid + '"]', tree);
        if (!c) return;
        var cb = c.getBoundingClientRect();
        var cx = cb.left + cb.width / 2 - box.left, cy = cb.top - box.top;
        var mid = py + (cy - py) / 2;
        paths.push('<path d="M' + px + " " + py + " V" + mid + " H" + cx + " V" + cy + '" fill="none" stroke="#b08a4a" stroke-width="1.5" stroke-linejoin="round"/>');
      });
    });
    svg.innerHTML = paths.join("");
  }
  if (window.ResizeObserver) new ResizeObserver(drawTree).observe(tree); else window.addEventListener("resize", drawTree);
  drawTree();
  /* Sur téléphone, on centre l'arbre au départ */
  var ts = $("#treeScroll");
  requestAnimationFrame(function () { ts.scrollLeft = (ts.scrollWidth - ts.clientWidth) / 2; });

  /* ---------- Fiche individuelle ---------- */
  var sheet = $("#sheet"), lastFocus = null;
  function relatives(id) {
    var parents = [], partners = [], children = [], siblings = [];
    F.unions.forEach(function (u) {
      if (u.enfants.indexOf(id) > -1) { parents = parents.concat(u.partenaires); siblings = siblings.concat(u.enfants.filter(function (x) { return x !== id; })); }
      if (u.partenaires.indexOf(id) > -1) { partners = partners.concat(u.partenaires.filter(function (x) { return x !== id; })); children = children.concat(u.enfants); }
    });
    return { parents: parents, partners: partners, children: children, siblings: siblings };
  }
  function kinRow(label, ids) {
    if (!ids.length) return "";
    return '<h3 class="sheet-sub">' + label + '</h3><div class="kin">' + ids.map(function (k) {
      return '<button data-person="' + esc(k) + '">' + esc(full(byId[k])) + "</button>";
    }).join("") + "</div>";
  }
  function openPerson(id) {
    var p = byId[id]; if (!p) return;
    var r = relatives(id);
    var name = full(p) + (p.nomNaissance ? " <small class='nee'>née " + esc(p.nomNaissance) + "</small>" : "");
    var arch = (F.archives || []).filter(function (x) { return (x.personnes || []).indexOf(id) > -1; });
    var html = '<div class="sheet-head">' + medal(p) + '<div><h2 id="sheetName">' + name + '</h2><p class="born">' + esc(years(p)) + "</p></div></div>" +
      '<dl class="facts"><dt>Métier</dt><dd>' + esc(p.metier) + "</dd><dt>A vécu à</dt><dd>" + esc(p.lieux) + "</dd></dl>" +
      '<h3 class="sheet-sub">Sa vie' + (demo && p.bio.length > 1 ? ' <span class="tag">Biographie détaillée · Héritage</span>' : "") + "</h3>" +
      p.bio.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
    if (arch.length) html += '<h3 class="sheet-sub">Dans les archives</h3><div class="kin">' + arch.map(function (x) {
      return '<button data-archive="' + esc(x.id) + '">' + esc(TYPES[x.type] || "") + " · " + esc(x.titre) + "</button>";
    }).join("") + "</div>";
    var ph = (p.photos || []).map(function (x) { return photoById[x]; }).filter(Boolean);
    if (ph.length) html += '<h3 class="sheet-sub">Sur les photos</h3><div class="thumbs">' + ph.map(function (x) {
      return '<button data-photo="' + esc(x.id) + '" aria-label="' + esc(x.titre) + '"><img src="' + esc(x.fichier) + '" alt="' + esc(x.titre) + '" loading="lazy"></button>';
    }).join("") + "</div>";
    html += kinRow("Ses parents", r.parents) + kinRow(r.partners.length && byId[r.partners[0]].genre === "f" ? "Son épouse" : "Son époux", r.partners) + kinRow("Ses enfants", r.children) + kinRow("Frères et sœurs", r.siblings);
    $("#sheetBody").innerHTML = html;
    if (sheet.hidden) lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
    var panel = $(".sheet-panel", sheet); panel.scrollTop = 0; panel.focus();
  }
  function closeSheet() {
    sheet.hidden = true; document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  sheet.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeSheet();
  });

  /* ---------- Archives de la famille ---------- */
  var archives = F.archives || [];
  /* Formule Souvenir : pas d'archives → la section, le lien du menu et le bouton d'accueil disparaissent */
  if (!archives.length) {
    $("#archives").remove();
    $$('a[href="#archives"]').forEach(function (a) { a.remove(); });
  }
  if (archives.length) {
  var archTypes = ["tout"].concat(Object.keys(TYPES).filter(function (t) { return archives.some(function (x) { return x.type === t; }); }));
  var plural = { tout: "Tout", lettre: "Lettres", carte: "Cartes postales", document: "Documents", recette: "Recettes", objet: "Objets" };
  $("#archFilters").innerHTML = archTypes.map(function (t, i) { return '<button class="' + (i ? "" : "on") + '" data-t="' + t + '">' + plural[t] + "</button>"; }).join("");
  $("#archiveGrid").innerHTML = archives.map(function (x) {
    return '<button class="arch reveal" data-archive="' + esc(x.id) + '" data-type="' + esc(x.type) + '"><span class="arch-img"><img src="' + esc(x.image) + '" alt="" loading="lazy"></span>' +
      '<span class="arch-type">' + esc(TYPES[x.type]) + "</span><b>" + esc(x.titre) + "</b><small>" + esc(x.date) + "</small></button>";
  }).join("");
  $("#archFilters").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $$("#archFilters button").forEach(function (x) { x.classList.toggle("on", x === b); });
    $$("#archiveGrid .arch").forEach(function (el) { el.classList.toggle("hide", b.dataset.t !== "tout" && el.dataset.type !== b.dataset.t); el.classList.add("in"); });
  });
  }
  var reader = $("#reader"), rFocus = null, rItem = null, rVerso = false;
  function openArchive(id) {
    var x = archiveById[id]; if (!x) return;
    rItem = x; rVerso = false;
    var img = $("#readerImg"); img.src = x.image; img.alt = x.titre;
    $("#readerFlip").hidden = !x.imageVerso;
    $("#readerFlip").textContent = "Retourner la carte";
    var meta = [x.date, x.de ? "De " + x.de : "", x.a ? "à " + x.a : ""].filter(Boolean).join(" · ");
    var body = x.transcription
      ? '<p class="reader-label">Transcription' + (demo ? ' <span class="tag">Héritage</span>' : '') + '</p><div class="transcription">' + x.transcription.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>"
      : '<p class="reader-label">L\'histoire de cet objet</p><div class="transcription"><p>' + esc(x.histoire) + "</p></div>";
    $("#readerText").innerHTML = '<p class="arch-type">' + esc(TYPES[x.type]) + '</p><h3 id="readerTitle">' + esc(x.titre) + '</h3><p class="reader-meta">' + esc(meta) + "</p>" + body +
      (x.note ? '<p class="reader-note">' + esc(x.note) + "</p>" : "") +
      ((x.personnes || []).length ? '<h3 class="sheet-sub">Les personnes</h3><div class="kin">' + x.personnes.map(function (k) { return byId[k] ? '<button data-person="' + esc(k) + '">' + esc(full(byId[k])) + "</button>" : ""; }).join("") + "</div>" : "");
    if (reader.hidden) rFocus = document.activeElement;
    reader.hidden = false; document.body.style.overflow = "hidden";
    $(".reader-panel", reader).scrollTop = 0; $(".reader-close", reader).focus();
  }
  function closeArchive() { reader.hidden = true; if (sheet.hidden) document.body.style.overflow = ""; if (rFocus && rFocus.focus) rFocus.focus(); }
  reader.addEventListener("click", function (e) {
    if (e.target.closest("[data-rclose]")) { closeArchive(); return; }
    if (e.target.closest("[data-person]")) { closeArchive(); }
  });
  $("#readerFlip").addEventListener("click", function () {
    if (!rItem || !rItem.imageVerso) return;
    var img = $("#readerImg"); rVerso = !rVerso;
    img.classList.add("turning");
    setTimeout(function () {
      img.src = rVerso ? rItem.imageVerso : rItem.image; img.classList.remove("turning");
      $("#readerFlip").textContent = rVerso ? "Voir le recto" : "Retourner la carte";
    }, 220);
  });

  /* ---------- Galerie et visionneuse ---------- */
  var periods = [
    { label: "Toutes", test: function () { return true; } },
    { label: "1889 – 1945", test: function (y) { return y < 1946; } },
    { label: "1946 – 1975", test: function (y) { return y >= 1946 && y < 1976; } },
    { label: "1976 – aujourd'hui", test: function (y) { return y >= 1976; } }
  ];
  $("#galFilters").innerHTML = periods.map(function (p, i) { return '<button class="' + (i ? "" : "on") + '" data-f="' + i + '">' + esc(p.label) + "</button>"; }).join("");
  var sorted = F.photos.slice().sort(function (a, b) { return a.annee - b.annee; });
  $("#gallery").innerHTML = sorted.map(function (p) {
    return '<button class="photo reveal" data-photo="' + esc(p.id) + '" data-year="' + p.annee + '"><img src="' + esc(p.fichier) + '" alt="' + esc(p.titre) + '" loading="lazy">' +
      '<span class="cap"><b>' + esc(p.titre) + "</b><small>" + esc(p.lieu) + ", " + p.annee + "</small></span></button>";
  }).join("");
  $("#galFilters").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $$("#galFilters button").forEach(function (x) { x.classList.toggle("on", x === b); });
    var t = periods[+b.dataset.f].test;
    $$("#gallery .photo").forEach(function (ph) { ph.classList.toggle("hide", !t(+ph.dataset.year)); ph.classList.add("in"); });
  });

  var lb = $("#lightbox"), lbList = [], lbIndex = 0, lbFocus = null;
  function showPhoto() {
    var p = lbList[lbIndex];
    $("#lbImg").src = p.fichier; $("#lbImg").alt = p.titre;
    var who = (p.personnes || []).map(function (id) { return byId[id] ? byId[id].prenom : ""; }).filter(Boolean).join(", ");
    $("#lbCap").innerHTML = "<b>" + esc(p.titre) + "</b>" + esc(p.legende) + "<br><small>" + esc(p.lieu) + ", " + p.annee + (who ? " · Avec " + esc(who) : "") + "</small>";
  }
  function openPhoto(id) {
    lbList = sorted.filter(function (p) { return !$('#gallery .photo[data-photo="' + p.id + '"]').classList.contains("hide") || p.id === id; });
    lbIndex = Math.max(0, lbList.findIndex(function (p) { return p.id === id; }));
    lbFocus = document.activeElement;
    showPhoto(); lb.hidden = false; $(".lb-close", lb).focus();
  }
  function closePhoto() { lb.hidden = true; if (lbFocus && lbFocus.focus) lbFocus.focus(); }
  function step(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showPhoto(); }
  $("#lbPrev").addEventListener("click", function () { step(-1); });
  $("#lbNext").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest("[data-lbclose]")) closePhoto(); });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); tx = null; });

  /* ---------- Frise ---------- */
  $("#timeline").innerHTML = F.chronologie.map(function (ev) {
    var ph = ev.photo && photoById[ev.photo];
    var who = (ev.personnes || []).map(function (id) { return byId[id] ? byId[id].prenom : ""; }).filter(Boolean);
    return '<li class="tl reveal' + (ev.type === "histoire" ? " hist" : "") + '"><span class="year">' + ev.annee + "</span><p>" + esc(ev.titre) + "</p>" +
      (who.length && ev.type !== "histoire" ? '<span class="who">' + esc(who.join(", ")) + "</span>" : "") +
      (ph ? '<div><button class="tl-thumb" data-photo="' + esc(ph.id) + '" aria-label="Voir la photo : ' + esc(ph.titre) + '"><img src="' + esc(ph.fichier) + '" alt="" loading="lazy"></button></div>' : "") + "</li>";
  }).join("");

  /* ---------- Souvenirs ---------- */
  $("#memories").innerHTML = F.souvenirs.map(function (m) {
    return '<article class="memory reveal"><h3>' + esc(m.titre) + "</h3><p>" + esc(m.texte) + '</p><p class="by">' + esc(m.auteur) + "</p></article>";
  }).join("");

  /* ---------- Pied de page ---------- */
  $("#footer").innerHTML = '<span class="fname">' + esc(F.titre) + "</span>Site privé de la famille · " + esc(F.periode) +
    (demo ? "<br>Démonstration réalisée par Fil de famille. Les personnes et les souvenirs présentés sont fictifs." : "<br>Réalisé par Fil de famille");

  /* ---------- Demande de devis ---------- */
  var devis = $("#devis"), dFocus = null;
  function openDevis(formule) {
    var d = F.demo || {};
    if (d.lienDevis) { window.open(d.lienDevis, "_blank", "noopener"); return; }
    var opts = ["Souvenir", "Héritage", "Mémoire", "Bon cadeau"];
    $("#devisBody").innerHTML = '<h2 id="devisTitle">Demander un devis</h2><p>Dites-moi en quelques mots pour qui serait le site. Je vous réponds sous 48 heures, sans engagement.</p>' +
      '<form class="form" id="devisForm" novalidate>' +
      '<label for="dNom">Votre prénom et votre nom<input id="dNom" name="nom" autocomplete="name" required></label>' +
      '<label for="dContact">Votre e-mail ou votre téléphone<input id="dContact" name="contact" autocomplete="email" required></label>' +
      '<fieldset class="radios"><legend>La formule qui vous intéresse</legend>' + opts.map(function (o) {
        return '<label><input type="radio" name="formule" value="' + o + '"' + (o === formule ? " checked" : "") + ">" + o + "</label>";
      }).join("") + "</fieldset>" +
      '<label for="dMsg">Pour qui serait ce site ?<textarea id="dMsg" name="message" placeholder="Par exemple : pour les 80 ans de ma mère, qui adore raconter son enfance en Bretagne."></textarea></label>' +
      '<p id="dErr" class="form-error" hidden>Merci d\'indiquer votre nom et un moyen de vous recontacter.</p>' +
      '<button class="btn btn-gold" type="submit">Envoyer ma demande</button></form>';
    dFocus = document.activeElement; devis.hidden = false; document.body.style.overflow = "hidden";
    $("#dNom").focus();
  }
  function closeDevis() { devis.hidden = true; document.body.style.overflow = ""; if (dFocus && dFocus.focus) dFocus.focus(); }
  devis.addEventListener("click", function (e) { if (e.target.closest("[data-dclose]")) closeDevis(); });
  devis.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, nom = f.nom.value.trim(), contact = f.contact.value.trim();
    if (!nom || !contact) { $("#dErr").hidden = false; return; }
    var formule = (f.querySelector("input[name=formule]:checked") || {}).value || "Héritage";
    var texte = "Bonjour,\n\nJe m'appelle " + nom + " et je suis intéressé(e) par la formule " + formule + " de Fil de famille.\n\n" + (f.message.value.trim() || "") + "\n\nPour me recontacter : " + contact;
    var d = F.demo || {};
    var mail = d.email ? "mailto:" + d.email + "?subject=" + encodeURIComponent("Demande de devis Fil de famille : " + formule) + "&body=" + encodeURIComponent(texte) : "";
    $("#devisBody").innerHTML = '<h2 id="devisTitle">Merci, ' + esc(nom.split(" ")[0]) + " !</h2>" +
      (mail ? "<p>Votre messagerie va s'ouvrir avec votre demande déjà rédigée. Il ne reste qu'à l'envoyer.</p><p><a class=\"btn btn-gold\" href=\"" + esc(mail) + "\">Ouvrir ma messagerie</a></p>"
            : "<p>Voici votre demande. Copiez-la et envoyez-la par message à Paul-Louis" + (d.telephone ? " au " + esc(d.telephone) : "") + ".</p>") +
      '<div class="ok-box" id="dText">' + esc(texte) + '</div><button class="btn btn-line btn-copy" id="dCopy">Copier le texte</button>' +
      (d.email || d.telephone ? '<p class="fdf-small fdf-contact">' + esc([d.email, d.telephone].filter(Boolean).join(" · ")) + "</p>" : "");
    if (mail) location.href = mail;
  });
  devis.addEventListener("click", function (e) {
    if (!e.target.closest("#dCopy")) return;
    var t = $("#dText").textContent;
    var done = function () { e.target.textContent = "Texte copié"; };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () {});
  });

  /* ---------- Clics globaux ---------- */
  document.addEventListener("click", function (e) {
    var p = e.target.closest("[data-person]");
    if (p) { openPerson(p.dataset.person); return; }
    var ph = e.target.closest("[data-photo]");
    if (ph) { openPhoto(ph.dataset.photo); return; }
    var ar = e.target.closest("[data-archive]");
    if (ar) { if (!sheet.hidden) closeSheet(); openArchive(ar.dataset.archive); return; }
    var dv = e.target.closest("[data-devis]");
    if (dv) { openDevis(dv.dataset.devis); }
  });
  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) { if (e.key === "Escape") closePhoto(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); return; }
    if (e.key === "Escape") { if (!devis.hidden) closeDevis(); else if (!reader.hidden) closeArchive(); else if (!sheet.hidden) closeSheet(); }
  });

  /* ---------- Apparitions au défilement et menu actif ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
    var links = $$(".nav a");
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle("on", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (l) { var s = $(l.getAttribute("href")); if (s) so.observe(s); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
