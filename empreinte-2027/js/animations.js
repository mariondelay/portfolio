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
  $("#palmares").innerHTML = PROJETS.filter((p) => p.prix).map((p, i) => `<article class="page" style="--i:${i}"><div class="objet ${p.objet ? "" : "tirage"}"><img src="img/${p.objet || p.images[0]}" alt="${p.titre}"></div>
    <div class="page-texte"><p>${p.type}</p><h3>${p.prix}</h3><p>${p.texte}</p><button type="button" class="bouton" data-projet="${p.id}">Voir la réalisation</button></div></article>`).join("");
}
