/* EvoBusKin — comportements du site (menu, tarifs, galerie, liens vers l'application). Aucune dépendance. */
(function () {
  "use strict";
  var CFG = window.EVO_SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Liens vers l'application : <a data-app> ; si APP_URL est vide, on renvoie vers la page « Installer ». */
  $$("a[data-app]").forEach(function (a) {
    var path = a.getAttribute("data-app") || "";
    if (CFG.APP_URL) { a.href = CFG.APP_URL + (path && path !== "open" ? "/" + path : ""); a.target = "_blank"; a.rel = "noopener"; }
    else { a.href = "telecharger.html#acces"; }
  });

  /* Coordonnées de contact */
  var wa = CFG.SUPPORT_WHATSAPP, mail = CFG.SUPPORT_EMAIL;
  $$("[data-contact='whatsapp']").forEach(function (el) { if (wa) { el.href = "https://wa.me/" + wa; el.hidden = false; } });
  $$("[data-contact='email']").forEach(function (el) { if (mail) { el.href = "mailto:" + mail; el.textContent = mail; el.hidden = false; } });
  $$("[data-contact-empty]").forEach(function (el) { el.hidden = !!(wa || mail); });

  $$("[data-app-missing]").forEach(function (el) { el.hidden = !!CFG.APP_URL; });

  /* Menu mobile */
  var burger = $(".burger"), nav = $(".nav");
  if (burger && nav) burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  var header = $(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("scrolled", window.scrollY > 8); };
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  /* Année du pied de page */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Apparition douce */
  var rev = $$(".reveal");
  if ("IntersectionObserver" in window && rev.length) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    rev.forEach(function (el) { io.observe(el); });
  } else { rev.forEach(function (el) { el.classList.add("in"); }); }

  /* Tarifs : choix de la durée (1, 3 ou 12 mois — sans réduction : 3 mois = 3 ×, 12 mois = 12 ×) */
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  var periodBtns = $$(".period button");
  function setPeriod(m) {
    periodBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.m === m)); });
    $$("[data-usd]").forEach(function (el) {
      var usd = parseFloat(el.dataset.usd) * m, unit = m === 1 ? "/ mois" : m === 3 ? "pour 3 mois" : "pour 12 mois";
      var s = el.querySelector("strong"), u = el.querySelector("span");
      if (s) s.textContent = (usd % 1 ? usd.toFixed(2).replace(".", ",") : usd) + " $";
      if (u) u.textContent = usd === 0 ? "pour toujours" : unit;
      var fc = el.parentNode.querySelector(".price-fc");
      if (fc) fc.textContent = usd === 0 ? "Aucun paiement" : "≈ " + fmt(Math.round(usd * (CFG.TAUX_FC || 2500))) + " FC";
    });
  }
  periodBtns.forEach(function (b) { b.addEventListener("click", function () { setPeriod(+b.dataset.m); }); });
  if (periodBtns.length) setPeriod(1);

  /* Galerie d'écrans (page « Écrans ») — alimentée par assets/js/screens-data.js */
  var gal = $("#gallery");
  if (gal && window.EVO_SCREENS) {
    var base = "assets/img/screens/";
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    gal.innerHTML = window.EVO_SCREENS.map(function (s, i) {
      var hand = i % 3 === 1 ? '<img class="hand' + (i % 2 ? ' mir' : '') + '" src="assets/img/hands/prise-peau' + (1 + (i % 4)) + '.svg" alt="" aria-hidden="true">' : '';
      return '<figure class="shot" data-cat="' + esc(s.cat) + '"><button type="button" data-src="' + base + esc(s.file) + '" data-cap="' + esc(s.titre) + '" aria-label="Agrandir : ' + esc(s.titre) + '">' +
        '<div class="phone" style="--w:230px"><div class="scr"><img src="' + base + esc(s.file) + '" alt="Écran EvoBusKin : ' + esc(s.titre) + '" loading="lazy" width="585" height="1200"></div>' + hand + '</div></button>' +
        '<figcaption><strong>' + esc(s.titre) + (s.plan ? ' <span class="tag ' + (s.plan === "Pro" ? "pro" : "prem") + '">' + esc(s.plan) + '</span>' : '') + '</strong><span>' + esc(s.texte) + '</span></figcaption></figure>';
    }).join("");
    var fbox = $("#filters");
    if (fbox) {
      fbox.innerHTML = (window.EVO_CATEGORIES || []).map(function (c, i) { return '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + c[1] + '</button>'; }).join("");
      fbox.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        $$("button", fbox).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        $$(".shot", gal).forEach(function (f) { f.hidden = !(b.dataset.cat === "tous" || f.dataset.cat === b.dataset.cat); });
      });
    }
    var dlg = $("#lightbox");
    if (dlg && dlg.showModal) {
      gal.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-src]"); if (!b) return;
        $("img", dlg).src = b.dataset.src; $("img", dlg).alt = b.dataset.cap; $(".cap", dlg).textContent = b.dataset.cap; dlg.showModal();
      });
      dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest(".close") || e.target.classList.contains("lightbox-inner")) dlg.close(); });
    }
  }

  /* Contact : prépare un message WhatsApp ou e-mail à partir du formulaire (aucun serveur nécessaire) */
  var form = $("#contactForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var msg = "Bonjour EvoBusKin,\n" + "Sujet : " + d.get("sujet") + "\nNom : " + d.get("nom") + "\nCommerce : " + (d.get("commerce") || "-") + "\n\n" + d.get("message");
    var out = $("#contactOut");
    if (wa) { window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(msg), "_blank", "noopener"); }
    else if (mail) { window.location.href = "mailto:" + mail + "?subject=" + encodeURIComponent("EvoBusKin — " + d.get("sujet")) + "&body=" + encodeURIComponent(msg); }
    else if (out) { out.hidden = false; out.textContent = "Les coordonnées de contact ne sont pas encore renseignées sur ce site (fichier assets/js/config.js)."; }
  });
})();
