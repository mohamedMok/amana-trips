/* ============================================================================
   AMANA TRIPS — Comportements
   - Sceau Amana cloné aux emplacements marqués (data-seal / data-seal-big)
   - Header au scroll · menu mobile
   - Hero : transition d'entrée dusk -> golden hour (un seul grand geste)
   - Parcours 1 : quiz immersif + fond qui évolue selon les réponses
   - Parcours 2 -> 3 : "Ça me correspond" pré-remplit le formulaire
   - Parcours 3 : formulaire sur-mesure
   - Envoi : POST vers un Google Apps Script (email + Google Sheet).
     Voir CONFIG ci-dessous + apps-script.gs + README.md
   ============================================================================ */

/* -------------------------------------------------------------------------
   CONFIG — À REMPLIR (une seule ligne à changer)
   1. Suis README.md pour créer ton Google Sheet + Apps Script.
   2. Colle l'URL du "Web app" déployé ci-dessous.
   3. Si laissé vide : le site fonctionne en démo et ouvre le client mail
      en secours (mailto), pour ne jamais perdre une demande.
--------------------------------------------------------------------------- */
const AMANA_CONFIG = {
  formEndpoint: "https://script.google.com/macros/s/AKfycbyrltBLOAIs0wkkorwefgfmcRq1vxNypU_uzTJi_8cna9mlzndbBhWUO08XbtDbd7mg/exec",
  contactEmail: "mebroukhafsaa@gmail.com,info@mohamedmokhtari.com", // secours mailto (2 destinataires)
};

/* -------------------------------------------------------------------------
   PHOTOS — quand tu auras tes vraies images, mets leur chemin ici.
   Ex : santorin: "assets/santorin.jpg". Laisse vide ("") pour garder
   l'illustration stylée par défaut. Voir assets/README-IMAGES.md.
--------------------------------------------------------------------------- */
const AMANA_PHOTOS = {
  hero:     "",
  santorin: "assets/santorin.jpg",
  lecap:    "assets/lecap.jpg",
  abudhabi: "assets/abudhabi.jpg",
};

(function () {
  "use strict";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---- Sceau : cloner le symbole SVG partout où il est demandé --------- */
  function buildSeal(size) {
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true"><use href="#amana-seal-mark"/></svg>`;
  }
  $$("[data-seal]").forEach(el => { el.innerHTML = buildSeal(el.clientWidth || 46); });
  $$("[data-seal-big]").forEach(el => { el.innerHTML = buildSeal(160); });

  /* ---- Illustrations de destination (SVG stylés, pas des placeholders) --
     Injectées dans chaque .ticket-media[data-img]. Remplacées par une vraie
     photo dès que AMANA_PHOTOS[clé] est renseigné. -------------------------- */
  const SCENES = {
    santorin: `<svg class="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="sanSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#152232"/><stop offset="52%" stop-color="#2F5D82"/>
        <stop offset="80%" stop-color="#9aa7b8"/><stop offset="100%" stop-color="#e7c68a"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#sanSky)"/>
      <circle cx="322" cy="62" r="20" fill="#F3E9DA" opacity="0.92"/>
      <circle cx="313" cy="56" r="20" fill="#26485f"/>
      <rect y="230" width="400" height="70" fill="#1c3a52"/>
      <path d="M0 232 Q100 224 200 232 T400 232 V250 Q200 242 0 250 Z" fill="#2F5D82" opacity="0.55"/>
      <g fill="#F3E9DA" stroke="#e2d2b4" stroke-width="1">
        <rect x="22" y="150" width="74" height="82"/><rect x="0" y="184" width="30" height="48"/>
        <rect x="150" y="160" width="62" height="72"/><rect x="86" y="176" width="70" height="56"/></g>
      <g><path d="M110 152 Q127 126 144 152 Z" fill="#2F5D82"/><rect x="124" y="118" width="4" height="12" fill="#F3E9DA"/></g>
      <g fill="#C99A3E"><rect x="40" y="176" width="8" height="13"/><rect x="62" y="176" width="8" height="13"/>
        <rect x="100" y="192" width="7" height="11"/><rect x="168" y="184" width="8" height="13"/></g>
      <rect x="150" y="232" width="9" height="58" fill="#C99A3E" opacity="0.28"/></svg>`,

    lecap: `<svg class="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="capSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8a3d1a"/><stop offset="38%" stop-color="#C1652F"/>
        <stop offset="70%" stop-color="#e0a24e"/><stop offset="100%" stop-color="#f1d79c"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#capSky)"/>
      <circle cx="150" cy="152" r="48" fill="#f7e2ad" opacity="0.7"/><circle cx="150" cy="152" r="30" fill="#fdf1cf"/>
      <path d="M0 212 Q120 182 260 210 T400 208 V300 H0 Z" fill="#7a3f1e"/>
      <path d="M0 238 Q160 216 400 238 V300 H0 Z" fill="#4f2913"/>
      <g fill="#241009">
        <rect x="299" y="150" width="6" height="90"/>
        <path d="M302 152 C276 150 264 140 252 142 C268 146 280 152 302 154 Z"/>
        <path d="M302 152 C328 150 340 138 354 140 C336 146 324 152 302 154 Z"/>
        <ellipse cx="302" cy="142" rx="58" ry="9"/></g>
      <g fill="#241009"><path d="M74 240 l0 -42 l7 -22 l7 2 l-5 22 l1 40 z"/>
        <rect x="74" y="240" width="6" height="18"/><rect x="88" y="240" width="6" height="18"/></g>
      <g stroke="#241009" stroke-width="2" fill="none" opacity="0.8">
        <path d="M52 66 q6 -6 12 0 q6 -6 12 0"/><path d="M84 84 q5 -5 10 0 q5 -5 10 0"/></g></svg>`,

    abudhabi: `<svg class="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="abuSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#463a67"/><stop offset="44%" stop-color="#9a6f8e"/>
        <stop offset="74%" stop-color="#d99a6c"/><stop offset="100%" stop-color="#f1d79c"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#abuSky)"/>
      <circle cx="330" cy="78" r="44" fill="#f3c99a" opacity="0.45"/>
      <g fill="#F3E9DA">
        <rect x="68" y="120" width="9" height="122"/><path d="M67 122 Q72.5 108 78 122 Z"/>
        <rect x="323" y="120" width="9" height="122"/><path d="M322 122 Q327.5 108 333 122 Z"/>
        <rect x="120" y="208" width="54" height="34"/><path d="M120 210 Q147 172 174 210 Z"/>
        <rect x="226" y="208" width="54" height="34"/><path d="M226 210 Q253 172 280 210 Z"/>
        <rect x="166" y="200" width="68" height="42"/><path d="M166 202 Q200 150 234 202 Z"/>
        <rect x="150" y="234" width="100" height="10"/></g>
      <rect x="198" y="140" width="4" height="14" fill="#C99A3E"/>
      <rect y="244" width="400" height="56" fill="#c98a5e" opacity="0.45"/>
      <path d="M166 244 Q200 292 234 244 Z" fill="#F3E9DA" opacity="0.3"/></svg>`,
  };

  $$("[data-img]").forEach(media => {
    const key = media.getAttribute("data-img");
    const photo = AMANA_PHOTOS[key];
    if (photo) {
      media.style.backgroundImage = `url("${photo}")`;
      media.style.backgroundSize = "cover";
      media.style.backgroundPosition = "center";
    } else if (SCENES[key]) {
      media.insertAdjacentHTML("afterbegin", SCENES[key]);
    }
  });
  // Hero : photo réelle si fournie
  const heroBg = document.getElementById("heroBg");
  if (heroBg && AMANA_PHOTOS.hero) heroBg.style.setProperty("--img-hero", `url("${AMANA_PHOTOS.hero}")`);

  /* ---- Année du footer -------------------------------------------------- */
  const yearEl = $("#year"); if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Header : fond au scroll ----------------------------------------- */
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Menu mobile ------------------------------------------------------ */
  const navToggle = $("#navToggle"), nav = $(".site-nav");
  if (navToggle) navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  $$(".site-nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  /* ---- Hero : transition d'entrée (dusk -> golden hour) ----------------- */
  const hero = $("#hero");
  if (hero) {
    if (prefersReduced) hero.classList.add("lit");
    else window.requestAnimationFrame(() => setTimeout(() => hero.classList.add("lit"), 350));
  }

  /* ---- Overlays : ouverture / fermeture --------------------------------- */
  let lastFocused = null;
  function openOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    lastFocused = document.activeElement;
    el.hidden = false;
    document.body.classList.add("no-scroll");
    const focusable = el.querySelector("input, button, select, textarea, [tabindex]");
    if (focusable) focusable.focus();
  }
  function closeOverlay(el) {
    el.hidden = true;
    if (!$$(".modal-overlay, .quiz-overlay, .confirm-overlay").some(o => !o.hidden))
      document.body.classList.remove("no-scroll");
    if (lastFocused) lastFocused.focus();
  }

  // Boutons "data-open" / "data-scroll" / fermeture
  $$("[data-open]").forEach(b => b.addEventListener("click", () => {
    const offer = b.getAttribute("data-offer");
    if (offer) presetOffer(offer);
    openOverlay(b.getAttribute("data-open"));
  }));
  $$("[data-scroll]").forEach(b => b.addEventListener("click", () => {
    const t = document.getElementById(b.getAttribute("data-scroll"));
    if (t) t.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  }));
  $$("[data-close]").forEach(b => b.addEventListener("click", () => closeOverlay(b.closest(".modal-overlay, .quiz-overlay, .confirm-overlay"))));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      const open = $$(".modal-overlay, .quiz-overlay, .confirm-overlay").find(o => !o.hidden);
      if (open) closeOverlay(open);
    }
  });
  // Clic sur le fond du modal sur-mesure = fermeture
  const p3 = $("#parcours3");
  if (p3) p3.addEventListener("click", e => { if (e.target.id === "parcours3") closeOverlay(e.currentTarget); });

  /* ---- Parcours 2 -> 3 : "Ça me correspond" ----------------------------- */
  const surMesureForm = $("#surMesureForm");
  function presetOffer(offer) {
    const sel = surMesureForm.querySelector('[name="offre"]');
    if (!sel) return;
    const match = Array.from(sel.options).find(o => o.text.startsWith(offer));
    if (match) sel.value = match.value;
  }
  $$("[data-match]").forEach(b => b.addEventListener("click", () => {
    const dest = b.getAttribute("data-match");
    if (surMesureForm) surMesureForm.querySelector('[name="destination"]').value = dest;
    openOverlay("parcours3");
  }));

  /* ---- Parcours 1 : quiz immersif --------------------------------------- */
  const quiz = $("#parcours1");
  const quizForm = $("#quizForm");
  const steps = $$(".quiz-step", quizForm);
  const bar = $("#quizProgressBar");
  const stepNum = $("#quizStepNum");
  const btnPrev = $("#quizPrev"), btnNext = $("#quizNext"), btnSubmit = $("#quizSubmit");
  const quizBg = $("#quizBg");
  let current = 0;

  // Palette de fond selon le type de destination mentionné (reste dans la charte)
  function tintFor(dest) {
    const d = (dest || "").toLowerCase();
    if (/montagne|neige|ski|lac|alpe/.test(d))       return "linear-gradient(160deg, #234045, #4E8087 85%)";
    if (/desert|désert|dubai|abu|emirat|sahara/.test(d)) return "linear-gradient(160deg, #234045, #758A64 90%)";
    if (/mer|plage|ile|île|santorin|grece|grèce|maldiv/.test(d)) return "linear-gradient(160deg, #234045, #4E8087 60%, #CEC5BA)";
    if (/ville|city|new york|tokyo|londres/.test(d))  return "linear-gradient(160deg, #234045, #3D666A 90%)";
    return "linear-gradient(160deg, #234045, #4E8087)";
  }
  function updateTint() {
    if (prefersReduced) return;
    const dest = quizForm.querySelector('[name="destination"]').value;
    quizBg.style.background = tintFor(dest);
  }

  function showStep(i) {
    steps.forEach((s, idx) => {
      s.hidden = idx !== i;
      s.classList.toggle("is-active", idx === i);
    });
    current = i;
    stepNum.textContent = i + 1;
    bar.style.width = ((i + 1) / steps.length * 100) + "%";
    btnPrev.hidden = i === 0;
    btnNext.hidden = i === steps.length - 1;
    btnSubmit.hidden = i !== steps.length - 1;
    const firstInput = steps[i].querySelector("input, textarea");
    if (firstInput) firstInput.focus();
  }
  if (quiz) {
    btnNext.addEventListener("click", () => { updateTint(); if (current < steps.length - 1) showStep(current + 1); });
    btnPrev.addEventListener("click", () => { if (current > 0) showStep(current - 1); });
    // reset à l'ouverture
    $$('[data-open="parcours1"]').forEach(b => b.addEventListener("click", () => { showStep(0); quizBg.style.background = ""; }));

    quizForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = quizForm.querySelector('[name="email"]');
      if (!email.value) { email.focus(); email.reportValidity(); return; }
      const data = collect(quizForm, { parcours: "Parcours 1 — Voyage déjà prévu" });
      submitRequest(data, quiz);
    });
  }

  /* ---- Parcours 3 : formulaire complet ---------------------------------- */
  if (surMesureForm) {
    surMesureForm.addEventListener("submit", e => {
      e.preventDefault();
      if (!surMesureForm.reportValidity()) return;
      const data = collect(surMesureForm, { parcours: "Parcours 3 — Sur-mesure" });
      submitRequest(data, $("#parcours3"));
    });
  }

  /* ---- Collecte + envoi (email + Google Sheet) -------------------------- */
  function collect(form, extra) {
    const data = { ...extra, date: new Date().toLocaleString("fr-FR") };
    new FormData(form).forEach((v, k) => { data[k] = v; });
    return data;
  }

  function showConfirm(customText) {
    const overlay = $("#confirmOverlay");
    if (customText) $("#confirmText").innerHTML = customText;
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
    if (!prefersReduced) {
      overlay.classList.remove("sealing");
      void overlay.offsetWidth;         // reflow -> relance l'animation
      overlay.classList.add("sealing");
    }
    $("[data-close]", overlay)?.focus();
  }

  // Secours mailto : aucune demande n'est perdue si l'endpoint n'est pas configuré
  function mailtoFallback(data) {
    const subject = `Nouvelle demande Amana — ${data.parcours || "voyage"}`;
    const body = Object.entries(data).map(([k, v]) => `${k} : ${v}`).join("\n");
    window.location.href = `mailto:${AMANA_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function submitRequest(data, sourceOverlay) {
    if (sourceOverlay) sourceOverlay.hidden = true;

    if (!AMANA_CONFIG.formEndpoint) {
      // Mode démo : on scelle ET on ouvre le mail de secours
      showConfirm();
      setTimeout(() => mailtoFallback(data), 400);
      return;
    }

    // Envoi réel -> Apps Script (écrit dans le Sheet + envoie l'email)
    showConfirm("On enregistre ta demande…");
    fetch(AMANA_CONFIG.formEndpoint, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // évite le preflight CORS
    })
      .then(() => {
        $("#confirmText").innerHTML = "Tu reçois ta proposition sous 24&nbsp;h. Une confirmation part vers ton email.";
      })
      .catch(() => {
        $("#confirmText").innerHTML = "On n'a pas pu envoyer automatiquement — ton client mail va s'ouvrir pour finaliser.";
        setTimeout(() => mailtoFallback(data), 600);
      });
  }
})();
