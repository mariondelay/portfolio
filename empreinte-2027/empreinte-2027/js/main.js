{
  const $ = (s, d = document) => d.querySelector(s);
  const $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const borne = (x) => Math.min(1, Math.max(0, x));

  /* ---------- Apparitions au défilement ---------- */
  const veilleur = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting) { e.target.classList.add("vu"); veilleur.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  const surveiller = () => $$(".apparait:not(.vu)").forEach((e) => veilleur.observe(e));

  /* ---------- Carrousel : il avance seul, s'arrête au survol, et obéit aux flèches ---------- */
  const FLECHE = { avant: "M21 12H4M11 5l-7 7 7 7", apres: "M3 12h17M13 5l7 7-7 7" };
  const fleche = (sens, nom) => `<button type="button" class="${sens}" aria-label="${nom}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FLECHE[sens]}"/></svg></button>`;
  const JOUER = `<i class="jouer" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z"/></svg></i>`;
  const carrousel = (vues) => `<div class="carrousel"><div class="vues">${vues.join("")}</div>${vues.length > 1
    ? fleche("avant", "Image précédente") + fleche("apres", "Image suivante") + `<div class="points" aria-hidden="true">${vues.map(() => "<i></i>").join("")}</div>` : ""}</div>`;
  const visibles = new WeakSet();
  const oeil = new IntersectionObserver((entrees) => entrees.forEach((e) => e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)), { threshold: .5 });
  const animer = (c, delai, decalage = 0) => {
    const vues = $(".vues", c), points = $$(".points i", c);
    if (!points.length) return () => {};
    let pause = 0;
    const ou = () => Math.round(vues.scrollLeft / vues.clientWidth);
    const aller = (n) => vues.scrollTo({ left: ((n + points.length) % points.length) * vues.clientWidth, behavior: calme ? "auto" : "smooth" });
    const marquer = () => points.forEach((p, i) => p.classList.toggle("ici", i === ou()));
    vues.addEventListener("scroll", marquer, { passive: true });
    marquer();
    $(".avant", c).addEventListener("click", () => { pause = Date.now() + 9000; aller(ou() - 1); });
    $(".apres", c).addEventListener("click", () => { pause = Date.now() + 9000; aller(ou() + 1); });
    vues.addEventListener("pointerdown", () => { pause = Date.now() + 9000; });
    oeil.observe(c);
    if (calme) return () => {};
    let minuteur = 0;
    const depart = setTimeout(() => {
      minuteur = setInterval(() => {
        if (document.hidden || Date.now() < pause || !visibles.has(c) || c.matches(":hover, :focus-within") || $("iframe", c)) return;
        if (fiche.open && !fiche.contains(c)) return;
        aller(ou() + 1);
      }, delai);
    }, decalage);
    return () => { clearTimeout(depart); clearInterval(minuteur); };
  };
  const fiche = $("dialog");

  /* ---------- Grilles de projets ---------- */
  const nom = (p) => `<button type="button" class="nom" data-projet="${p.id}"><b>${p.titre}</b><span>${p.type}</span></button>`;
  const cliquable = (p, src) => `<button type="button" class="vue" tabindex="-1" aria-hidden="true" data-projet="${p.id}"><img src="img/${src}" alt="" loading="lazy"></button>`;
  const avant = PROJETS.filter((p) => p.enAvant), autres = PROJETS.filter((p) => !p.enAvant && !p.prix);
  $("#grille-avant").innerHTML = avant.map((p) => `<li class="carte apparait">${carrousel(p.images.map((src) => cliquable(p, src)))}
    ${p.videos ? `<button type="button" class="lire" data-projet="${p.id}" data-lire aria-label="Regarder ${p.titre}">${JOUER}</button>` : ""}${nom(p)}</li>`).join("");
  $("#grille-autres").innerHTML = autres.map((p) => `<li class="carte apparait"><div class="carrousel">${cliquable(p, p.images[0])}</div>${nom(p)}</li>`).join("");
  $$("#grille-avant .carrousel").forEach((c, i) => animer(c, 4200, i * 1300));
  surveiller();

  /* ---------- Fiche d'un projet ---------- */
  let courant = 0, arreterFiche = () => {};
  const lireVideo = (vue) => {
    vue.outerHTML = `<div class="vue"><iframe src="https://www.youtube-nocookie.com/embed/${vue.dataset.video}?autoplay=1&rel=0" title="${vue.dataset.titre}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  };
  const ouvrir = (id, lire = false) => {
    const i = PROJETS.findIndex((p) => p.id === id);
    if (i < 0) return;
    arreterFiche();
    courant = i;
    const p = PROJETS[i], videos = p.videos || [];
    const vues = [
      ...videos.map((v) => `<button type="button" class="vue" data-video="${v.id}" data-titre="${v.titre}" aria-label="Lire la vidéo : ${v.titre}"><img src="img/${v.image}" alt="">${JOUER}<span>${v.titre}</span></button>`),
      ...p.images.filter((src) => !videos.some((v) => v.image === src)).map((src, n) => `<div class="vue"><img src="img/${src}" alt="${p.titre}, image ${n + 1}"></div>`)
    ];
    const externe = (nomLien, url) => `<a class="bouton vide" href="${url}" target="_blank" rel="noopener">${nomLien}</a>`;
    $(".fiche-corps").innerHTML = `<div class="fiche-texte"><h2 id="fiche-titre">${p.titre}</h2><p>${p.prix ? p.prix + ". " : ""}${p.type}</p>
      <p>${p.texte}</p><dl><dt>Outils</dt><dd>${p.outils}</dd></dl><div class="liens">
      ${(p.fichiers || []).map(([n, url]) => `<a class="bouton" href="${url}" download>${n}</a>`).join("")}
      ${(p.liens || []).map(([n, url]) => externe(n, url)).join("")}
      ${videos.map((v) => externe(videos.length > 1 ? v.titre + " (YouTube)" : "Ouvrir sur YouTube", "https://youtu.be/" + v.id)).join("")}</div></div>${carrousel(vues)}`;
    if (!fiche.open) fiche.showModal();
    fiche.scrollTop = 0;
    document.body.classList.add("fiche-ouverte");
    history.replaceState(null, "", "#projet-" + id);
    arreterFiche = animer($(".carrousel", fiche), 4200);
    if (lire && videos.length) lireVideo($("[data-video]", fiche));
  };
  fiche.addEventListener("click", (e) => { const v = e.target.closest("[data-video]"); if (v) lireVideo(v); });
  document.addEventListener("click", (e) => {
    const lien = e.target.closest("[data-projet]");
    if (lien) { e.preventDefault(); ouvrir(lien.dataset.projet, "lire" in lien.dataset); }
  });
  $("#fermer").addEventListener("click", () => fiche.close());
  $("#precedent").addEventListener("click", () => ouvrir(PROJETS[(courant + PROJETS.length - 1) % PROJETS.length].id));
  $("#suivant").addEventListener("click", () => ouvrir(PROJETS[(courant + 1) % PROJETS.length].id));
  fiche.addEventListener("close", () => {
    arreterFiche();
    $(".fiche-corps").innerHTML = "";
    document.body.classList.remove("fiche-ouverte");
    history.replaceState(null, "", "#projets");
  });
  if (location.hash.startsWith("#projet-")) ouvrir(location.hash.slice(8));

  /* ---------- Vignettes : flèches ---------- */
  const defile = $("#grille-autres"), [gauche, droite] = $$(".fleches button");
  const etatFleches = () => {
    gauche.disabled = defile.scrollLeft < 8;
    droite.disabled = defile.scrollLeft > defile.scrollWidth - defile.clientWidth - 8;
  };
  const glisser = (sens) => defile.scrollBy({ left: sens * (defile.firstElementChild.offsetWidth + 20), behavior: calme ? "auto" : "smooth" });
  gauche.addEventListener("click", () => glisser(-1));
  droite.addEventListener("click", () => glisser(1));
  defile.addEventListener("scroll", etatFleches, { passive: true });
  addEventListener("resize", etatFleches);
  etatFleches();

  /* ---------- Animations choisies dans reglages.js ---------- */
  ANIMATIONS.accueil(ANIMATION_ACCUEIL);
  ANIMATIONS.realisations(ANIMATION_REALISATIONS);

  /* ---------- Phrase sur l'empreinte : les mots s'allument au défilement ---------- */
  const phrase = $("#signature p");
  phrase.innerHTML = phrase.textContent.trim().split(/\s+/).map((mot) => `<span>${mot}</span>`).join(" ");
  const mots = $$("span", phrase);
  const allumer = () => {
    const r = phrase.getBoundingClientRect();
    const p = calme ? 1 : borne((innerHeight * .9 - r.top) / (innerHeight * .45));
    mots.forEach((mot, i) => mot.classList.toggle("allume", i < p * mots.length));
  };
  addEventListener("scroll", allumer, { passive: true });
  allumer();

  /* ---------- Bande : elle avance seule, et plus vite quand on défile ---------- */
  const piste = $(".bande > div");
  piste.append(...[1, 2].map(() => { const c = piste.firstElementChild.cloneNode(true); c.ariaHidden = "true"; return c; }));
  let x = 0, dernier = scrollY, elan = 0, avantT = 0;
  const image = (t) => {
    const dt = Math.min(50, t - avantT); avantT = t;
    elan += ((scrollY - dernier) * .5 - elan) * .1; dernier = scrollY;
    const largeur = piste.firstElementChild.offsetWidth;
    x = (x - dt * .07 - elan) % largeur;
    if (x > 0) x -= largeur;
    piste.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(image);
  };
  if (!calme) requestAnimationFrame(image);

  /* ---------- Menu : souligne la section visible ---------- */
  const menu = new IntersectionObserver((entrees) => {
    for (const e of entrees) if (e.isIntersecting)
      $$(".entete nav a").forEach((a) => a.hash === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main > [id]").forEach((s) => menu.observe(s));

  /* ---------- Adresse e-mail (à changer dans reglages.js) ---------- */
  $(".mail").textContent = ADRESSE_EMAIL;
  $(".mail").href = "mailto:" + ADRESSE_EMAIL;

  /* ---------- Copier l'adresse e-mail ---------- */
  $("#copier").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText($(".mail").textContent.trim()); b.textContent = "Adresse copiée"; }
    catch { getSelection().selectAllChildren($(".mail")); b.textContent = "Adresse sélectionnée"; }
    setTimeout(() => { b.textContent = "Copier l’adresse"; }, 2200);
  });

  /* ---------- Formulaire de contact ---------- */
  const formulaire = $("form"), etat = $("#etat");
  if (CLE_FORMULAIRE) $("#note").textContent = "Votre message m’arrive par e-mail via le service Web3Forms. Vos données servent uniquement à vous répondre.";
  formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(formulaire));
    if (d.botcheck) return;
    if (!CLE_FORMULAIRE) {
      location.href = "mailto:" + ADRESSE_EMAIL + "?subject=" + encodeURIComponent(d.demande + ", de " + d.name)
        + "&body=" + encodeURIComponent(d.message + "\n\n" + d.name + "\n" + d.email);
      etat.textContent = "Votre messagerie s’ouvre avec le message prêt à envoyer. Sinon, écrivez à " + ADRESSE_EMAIL + ".";
      return;
    }
    const bouton = $("button", formulaire);
    bouton.disabled = true;
    etat.textContent = "Envoi en cours…";
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, access_key: CLE_FORMULAIRE, subject: d.demande + ", de " + d.name, from_name: "mariondelay.ch" })
      });
      if (!r.ok || !(await r.json()).success) throw 0;
      formulaire.reset();
      etat.textContent = "Merci, votre message est envoyé. Je vous réponds dès que possible.";
    } catch {
      etat.textContent = "L’envoi n’a pas marché. Écrivez-moi à " + ADRESSE_EMAIL + ".";
    }
    bouton.disabled = false;
  });
}
