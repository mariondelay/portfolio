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
    i === avant.length - 1 && i % 2 === 0
      ? carte(p, "cote", `<span class="detail">${p.texte}</span>`)
      : carte(p, i % 4 === 0 || i % 4 === 3 ? "large" : "")).join("");
  $("#grille-autres").innerHTML = autres.map((p, i) => carte(p, i < 2 ? "demi" : "tiers")).join("");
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

  /* ---------- Accueil : tes projets défilent dans l'empreinte ---------- */
  const vitrine = $(".vitrine a");
  const vues = $$("img", vitrine);
  let vue = 0;
  const montrer = (n) => {
    vues[vue].classList.remove("visible");
    vue = n % vues.length;
    vues[vue].classList.add("visible");
    vitrine.dataset.projet = vues[vue].dataset.id;
    $("p", vitrine).textContent = PROJETS.find((p) => p.id === vues[vue].dataset.id).titre;
  };
  montrer(0);
  if (!calme) {
    setInterval(() => { if (!document.hidden && !vitrine.matches(":hover, :focus-visible")) montrer(vue + 1); }, 2800);
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      $(".pochoir", vitrine).style.transform = `translate(${x * -26}px, ${y * -20}px) rotate(${x * 7}deg)`;
    }, { passive: true });
  }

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

    /* Concours : la photo sort de l'empreinte */
    const r = cinema.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      const p = borne((-r.top + innerHeight * .1) / (r.height - innerHeight) / .8);
      const h = ecran.offsetHeight, l = ecran.offsetWidth;
      const base = h * (l < 760 ? .31 : .37), z = 1 + (p ** 2) * 6;
      ecran.style.setProperty("--ry", base * z + "px");
      ecran.style.setProperty("--rx", base * .587 * (1 + p ** 2 * (l / h * 9 + 3)) + "px");
      ecran.style.setProperty("--zoom", z);
      ecran.style.setProperty("--sillons", borne(1 - p * 1.6));
      ecran.style.setProperty("--legende", borne((p - .7) / .2));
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
      location.href = "mailto:marion.delay.pro@gmail.com?subject=" + encodeURIComponent(d.demande + ", de " + d.name)
        + "&body=" + encodeURIComponent(d.message + "\n\n" + d.name + "\n" + d.email);
      etat.textContent = "Votre messagerie s’ouvre avec le message prêt à envoyer. Sinon, écrivez à marion.delay.pro@gmail.com.";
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
      etat.textContent = "L’envoi n’a pas marché. Écrivez-moi à marion.delay.pro@gmail.com.";
    }
    bouton.disabled = false;
  });
}
