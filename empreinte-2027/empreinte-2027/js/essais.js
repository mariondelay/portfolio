/* Outil d'essai, seulement pour la page cachée : il permet de comparer les animations et les couleurs.
   À retirer avant l'ouverture (la dernière ligne <script> de index.html). */
{
  const CHOIX = {
    accueil: ["Animation de l’accueil", { pile: "1. Pile de cartes", image: "2. Grande image", lettres: "3. Lettres vivantes" }, ANIMATION_ACCUEIL, "#accueil"],
    realisations: ["Animation des réalisations", { cartes: "1. Cartes superposées", liste: "2. Palmarès", duo: "3. Duo qui s’ouvre" }, ANIMATION_REALISATIONS, "#concours"]
  };
  const NOMS = [["fond", "Fond clair"], ["texte", "Textes et logo"], ["vert", "Vert principal"], ["fond-doux", "Vert pâle"], ["fonce", "Vert foncé"], ["accent", "Accent"]];
  const PALETTES = {
    "Vert et citron": ["#F7FAF4", "#12332B", "#1F6B52", "#DCEBD8", "#12332B", "#C6F24E"],
    "Sapin et menthe": ["#FFFFFF", "#0D2B24", "#17594A", "#D9F0E6", "#0D2B24", "#8CE8C0"],
    "Émeraude et rose": ["#FFFFFF", "#0B3027", "#00755A", "#FBE4E7", "#0B3027", "#FFB8C6"],
    "Sauge douce": ["#FBFBF5", "#2E3A24", "#56683F", "#E3E8D2", "#2E3A24", "#D5E39A"]
  };
  const lire = (c) => { try { return JSON.parse(localStorage.getItem(c)); } catch { return null; } };
  const garder = (c, v) => { try { localStorage.setItem(c, JSON.stringify(v)); } catch {} };
  const boite = document.createElement("aside");
  boite.innerHTML = `<style>
    #essai{position:fixed;right:14px;bottom:14px;z-index:40;text-align:right;font-size:15px;line-height:1.3;color:#111}
    #essai button{min-height:42px;padding:0 14px;background:#fff;color:#111;border:2px solid #111;font-weight:650;text-align:left}
    #essai button[aria-pressed=true]{background:#111;color:#fff}
    #essai [hidden]{display:none}
    #essai-panneau{width:min(290px,calc(100vw - 28px));max-height:calc(100vh - 160px);overflow:auto;margin-bottom:8px;padding:14px;background:#fff;border:2px solid #111;display:grid;gap:6px;text-align:left}
    #essai-panneau p{margin:8px 0 0;font-weight:700}#essai-panneau p:first-child{margin:0}
    #essai-panneau span{display:inline-flex;margin-right:10px;vertical-align:middle}#essai-panneau span i{width:14px;height:20px}
    #essai-panneau label{display:flex;justify-content:space-between;align-items:center;gap:10px}
    #essai-panneau input{width:56px;height:32px;padding:0;border:1px solid #111;background:none}</style>
    <div id="essai"><div id="essai-panneau" hidden>
    ${Object.entries(CHOIX).map(([g, [t, o]]) => `<p>${t}</p>${Object.entries(o).map(([k, n]) => `<button type="button" data-groupe="${g}" data-choix="${k}">${n}</button>`).join("")}`).join("")}
    <p>Couleurs</p>
    ${Object.entries(PALETTES).map(([n, c]) => `<button type="button" data-p="${n}"><span>${[c[1], c[2], c[3], c[5]].map((k) => `<i style="background:${k}"></i>`).join("")}</span>${n}</button>`).join("")}
    ${NOMS.map(([v, n]) => `<label>${n}<input type="color" id="c-${v}" data-v="${v}"></label>`).join("")}
    <button type="button" id="essai-copier">Copier mes couleurs</button></div>
    <button type="button" id="essai-ouvrir" aria-expanded="false">Essais</button></div>`;
  document.body.append(boite);
  const champs = [...boite.querySelectorAll("input")];
  const appliquer = (liste) => champs.forEach((c, i) => { c.value = liste[i]; document.documentElement.style.setProperty("--" + c.dataset.v, liste[i]); });
  appliquer(lire("essai-verts") || PALETTES["Vert et citron"]);
  const choisir = (g, k) => {
    ANIMATIONS[g](k);
    boite.querySelectorAll(`[data-groupe=${g}]`).forEach((b) => b.setAttribute("aria-pressed", b.dataset.choix === k));
  };
  for (const g in CHOIX) { const k = lire("essai-" + g); choisir(g, k in CHOIX[g][1] ? k : CHOIX[g][2]); }
  boite.addEventListener("input", () => { const l = champs.map((c) => c.value); appliquer(l); garder("essai-verts", l); });
  boite.addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const g = b.dataset.groupe;
    if (g) { choisir(g, b.dataset.choix); garder("essai-" + g, b.dataset.choix); document.querySelector(CHOIX[g][3]).scrollIntoView(); }
    if (b.dataset.p) { appliquer(PALETTES[b.dataset.p]); garder("essai-verts", PALETTES[b.dataset.p]); }
    if (b.id === "essai-ouvrir") { const p = boite.querySelector("#essai-panneau"); p.hidden = !p.hidden; b.setAttribute("aria-expanded", !p.hidden); b.textContent = p.hidden ? "Essais" : "Fermer"; }
    if (b.id === "essai-copier") {
      try { await navigator.clipboard.writeText(champs.map((c) => `--${c.dataset.v}: ${c.value};`).join("\n")); b.textContent = "Copié, colle-les dans le chat"; }
      catch { b.textContent = "Copie impossible ici"; }
    }
  });
}
