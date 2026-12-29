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

  /* ---------- Grilles de projets ---------- */
  const visuel = (p) => p.images.length
    ? `<img src="img/${p.images[0]}" alt="" loading="lazy" style="--cadrage:${p.cadrage || "center"}">`
    : `<span class="titre-image"><b>${p.titre}</b></span>`;
  const carte = (p, taille, detail = "") => `<li class="carte ${taille} apparait"><button type="button" data-projet="${p.id}">
    <span class="image" ${p.format ? `style="--format:${p.format}"` : ""}>${visuel(p)}</span>
    <span class="nom"><b>${p.titre}</b><span>${p.type}</span>${detail}</span></button></li>`;
  const avant = PROJETS.filter((p) => p.enAvant), autres = PROJETS.filter((p) => !p.enAvant);
  $("#grille-avant").innerHTML = avant.map((p, i) =>
    i === 0 ? carte(p, "cote", `<span class="detail">${p.texte}</span>`)
      : carte(p, i % 4 === 2 || i % 4 === 3 ? "large" : "")).join("");
  $("#grille-autres").innerHTML = autres.map((p) => carte(p, "")).join("");
  surveiller();

  /* ---------- Fiche d'un projet ---------- */
  const fiche = $("dialog");
  let courant = 0;
  const ouvrir = (id) => {
    const i = PROJETS.findIndex((p) => p.id === id);
    if (i < 0) return;
    courant = i;
    const p = PROJETS[i];
    const images = p.images.map((src, n) => `<img src="img/${src}" alt="${p.titre}, image ${n + 1}">`).join("")
      || `<div class="carte"><span class="image">${visuel(p)}</span></div>`;
    $(".fiche-corps").innerHTML = `<div class="fiche-texte"><h2 id="fiche-titre">${p.titre}</h2><p>${p.type}</p>
      <p>${p.texte}</p><dl><dt>Outils</dt><dd>${p.outils}</dd></dl>
      <div class="liens">${p.liens.map(([nom, url]) => `<a class="bouton" href="${url}" target="_blank" rel="noopener">${nom}</a>`).join("")}</div></div>
      <div class="galerie">${images}</div>`;
    if (!fiche.open) fiche.showModal();
    fiche.scrollTop = 0;
    document.body.classList.add("fiche-ouverte");
    history.replaceState(null, "", "#projet-" + id);
  };
  document.addEventListener("click", (e) => {
    const lien = e.target.closest("[data-projet]");
    if (lien) { e.preventDefault(); ouvrir(lien.dataset.projet); }
  });
  $("#fermer").addEventListener("click", () => fiche.close());
  $("#precedent").addEventListener("click", () => ouvrir(PROJETS[(courant + PROJETS.length - 1) % PROJETS.length].id));
  $("#suivant").addEventListener("click", () => ouvrir(PROJETS[(courant + 1) % PROJETS.length].id));
  fiche.addEventListener("close", () => {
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

  /* ---------- Accueil : deux colonnes d'images qui bougent seules ---------- */
  const COLONNES = [
    [["astrolune.webp", "astrolune", "3 / 2"], ["harry-potter.webp", "harry-potter", "3 / 4"], ["retromania-poster.webp", "retromania", "3 / 2"], ["echecs.webp", "echecs", "1 / 1"]],
    [["retromania-tasses.webp", "retromania", "1 / 1"], ["bangkok-3.webp", "bangkok", "4 / 5", "72% 50%"], ["media-life.webp", "media-life", "3 / 2"], ["italie.webp", "italie", "4 / 5"]]
  ];
  $(".colonnes").innerHTML = COLONNES.map((col) => {
    const images = col.map(([src, id, format, cadrage]) => `<button type="button" tabindex="-1" data-projet="${id}"><img src="img/${src}" alt="" style="--format:${format};--cadrage:${cadrage || "center"}"></button>`).join("");
    return `<div>${images.repeat(4)}</div>`;
  }).join("");

  /* ---------- Bande : elle avance seule, et plus vite quand on défile ---------- */
  const piste = $(".bande > div");
  piste.append(...[1, 2].map(() => { const c = piste.firstElementChild.cloneNode(true); c.ariaHidden = "true"; return c; }));
  const cinema = $(".cinema"), ecran = $(".ecran");
  let x = 0, dernier = scrollY, elan = 0, avantT = 0;
  const image = (t) => {
    const dt = Math.min(50, t - avantT); avantT = t;
    elan += ((scrollY - dernier) * .5 - elan) * .1; dernier = scrollY;
    const largeur = piste.firstElementChild.offsetWidth;
    x = (x - dt * .07 - elan) % largeur;
    if (x > 0) x -= largeur;
    piste.style.transform = `translate3d(${x}px,0,0)`;

    /* Concours : la photo s'ouvre et les deux lignes du titre se rejoignent */
    const r = cinema.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      const brut = borne((-r.top + innerHeight * .15) / (r.height - innerHeight) / .75);
      const p = 1 - (1 - brut) ** 2;
      const petit = innerWidth < 760;
      ecran.style.setProperty("--haut", (1 - p) * (petit ? 27 : 20) + "%");
      ecran.style.setProperty("--cote", (1 - p) * (petit ? 14 : 30) + "%");
      ecran.style.setProperty("--zoom", 1.3 - p * .3);
      ecran.style.setProperty("--reste", 1 - p);
      ecran.style.setProperty("--legende", borne((p - .75) / .25));
    }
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
