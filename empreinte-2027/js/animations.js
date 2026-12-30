/* L'accueil, les projets en avant et les réalisations. */
{
  const $ = (s, d = document) => d.querySelector(s);
  const $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Accueil : les autocollants sont fixes, et on peut les déplacer à la souris ---------- */
  const scene = $("#scene");
  scene.innerHTML = AUTOCOLLANTS.map((a) => `<img src="img/autocollants/${a.image}" alt="" draggable="false" style="left:${a.gauche}%;top:${a.haut}%;width:${a.largeur}%;rotate:${a.angle}deg">`).join("");
  scene.addEventListener("pointerdown", (e) => {
    const a = e.target.closest("img");
    if (!a || e.pointerType !== "mouse" || e.button) return;
    const dx = e.clientX - a.offsetLeft, dy = e.clientY - a.offsetTop;
    a.style.zIndex = 1 + Math.max(0, ...$$("img", scene).map((i) => +i.style.zIndex || 0));
    a.setPointerCapture(e.pointerId);
    a.classList.add("prise");
    const bouger = (m) => { a.style.left = m.clientX - dx + "px"; a.style.top = m.clientY - dy + "px"; };
    const lacher = () => { a.classList.remove("prise"); a.removeEventListener("pointermove", bouger); };
    a.addEventListener("pointermove", bouger);
    a.addEventListener("lostpointercapture", lacher, { once: true });
  });

  /* ---------- Mes projets : trois images, une seule grande ouverte ---------- */
  const rangee = $("#grille-avant");
  rangee.innerHTML = PROJETS.filter((p) => p.enAvant).map((p, i) => `<li class="${i ? "" : "ouvert"}"><button type="button" data-projet="${p.id}"${p.videos ? " data-lire" : ""}><img src="img/${p.images[0]}" alt="">
    ${p.videos ? '<i class="jouer" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z"/></svg></i>' : ""}<span><b>${p.titre}</b><em>${p.type}</em></span></button></li>`).join("");
  const volets = $$("li", rangee);
  const ouvrir = (v) => volets.forEach((x) => x.classList.toggle("ouvert", x === v));
  for (const type of ["pointerover", "focusin"]) rangee.addEventListener(type, (e) => { const v = e.target.closest("li"); if (v) ouvrir(v); });
  if (!calme) setInterval(() => {
    if (document.hidden || rangee.matches(":hover, :focus-within") || document.body.classList.contains("fiche-ouverte")) return;
    ouvrir(volets[(volets.findIndex((v) => v.classList.contains("ouvert")) + 1) % volets.length]);
  }, 4200);

  /* ---------- Réalisations : chaque page vient se coller sur la précédente ---------- */
  const JOUER = '<i class="jouer" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z"/></svg></i>';
  const palmares = $("#palmares");
  palmares.innerHTML = PROJETS.filter((p) => p.prix).map((p, i) => {
    const videos = p.videos || [];
    const vues = [...videos.map((v) => ({ image: v.image, video: v.id, nom: "Lire la vidéo : " + v.titre })),
      ...p.images.filter((src) => !videos.some((v) => v.image === src)).map((src, n) => ({ image: src, nom: `${p.titre}, image ${n + 1}` }))];
    return `<article class="page" style="--i:${i}"><div><div class="objet"><img src="img/${p.objet || p.images[0]}" alt="${p.titre}"></div>
      <div class="vignettes">${vues.map((v, n) => `<button type="button" data-image="${v.image}"${v.video ? ` data-film="${v.video}"` : ""} aria-label="${v.nom}" aria-pressed="${!p.objet && !n}"><img src="img/${v.image}" alt="" loading="lazy">${v.video ? JOUER : ""}</button>`).join("")}</div></div>
      <div class="page-texte"><p>${p.type}</p><h3>${p.prix}</h3><p class="quoi">« ${p.titre} »</p><p>${p.texte}</p><dl><dt>Outils</dt><dd>${p.outils}</dd></dl>
      <div class="liens">${(p.fichiers || []).map(([n, u]) => `<a class="bouton" href="${u}" download>${n}</a>`).join("")}${(p.liens || []).map(([n, u]) => `<a class="bouton" href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}${videos.map((v) => `<a class="bouton" href="https://youtu.be/${v.id}" target="_blank" rel="noopener">${v.titre} (YouTube)</a>`).join("")}</div></div></article>`;
  }).join("");
  // une vignette remplace la grande image, ou lance la vidéo à sa place
  palmares.addEventListener("click", (e) => {
    const b = e.target.closest(".vignettes button");
    if (!b) return;
    $$("button", b.parentNode).forEach((x) => x.setAttribute("aria-pressed", x === b));
    $(".objet", b.closest(".page")).innerHTML = b.dataset.film
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.film}?autoplay=1&rel=0" title="${b.getAttribute("aria-label")}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
      : `<img src="img/${b.dataset.image}" alt="${b.getAttribute("aria-label")}">`;
  });
  // une page plus haute que l'écran se colle par le bas, pour qu'on puisse tout lire
  const taille = new ResizeObserver(() => $$(".page", palmares).forEach((p, i) => p.style.setProperty("--colle", Math.min(70 + i * (innerWidth > 760 ? 28 : 20), innerHeight - p.offsetHeight) + "px")));
  $$(".page", palmares).forEach((p) => taille.observe(p));
  taille.observe(document.documentElement);
}
