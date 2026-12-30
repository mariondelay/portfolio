/* Outil d'essai : compare les typographies et les mises en page. À retirer le jour de l'ouverture. */
{
  const racine = document.documentElement;
  const GROUPES = {
    police: ["Typographie", { special: "Special Gothic (mon conseil)", unbounded: "Unbounded (large et ronde)", bricolage: "Bricolage Grotesque", "big-shoulders": "Big Shoulders (style affiche)", bodoni: "Bodoni Moda (style magazine)", archivo: "Archivo (l’ancienne)" }],
    page: ["Mise en page", { actuelle: "Actuelle", magazine: "Magazine", centree: "Centrée", blocs: "Blocs arrondis" }]
  };
  const lire = (k) => { try { return localStorage.getItem("essai7-" + k); } catch { return null; } };
  const garder = (k, v) => { try { localStorage.setItem("essai7-" + k, v); } catch {} };
  for (const k in GROUPES) if (GROUPES[k][1][lire(k)]) racine.dataset[k] = lire(k);
  const boite = document.createElement("div");
  boite.className = "essais";
  boite.innerHTML = `<style>
    .essais { position: fixed; right: 14px; bottom: 14px; z-index: 40; font: 600 15px/1.3 Archivo, Arial, sans-serif; color: #111; }
    .essais > button { display: block; margin-left: auto; padding: 13px 18px; background: #fff; border: 2px solid #111; }
    .essais [hidden] { display: none; }
    .essais > div { width: min(300px, calc(100vw - 28px)); max-height: calc(100svh - 160px); overflow: auto; margin-bottom: 8px; padding: 14px; background: #fff; border: 2px solid #111; }
    .essais p { margin: 0 0 8px; } .essais p ~ p { margin-top: 16px; }
    .essais div button { display: block; width: 100%; min-height: 42px; margin-bottom: 6px; padding: 8px 12px; text-align: left; border: 2px solid #111; }
    .essais div button[aria-pressed=true] { background: #111; color: #fff; }
  </style><div hidden>${Object.entries(GROUPES).map(([k, [titre, choix]]) => `<p>${titre}</p>` + Object.entries(choix).map(([v, nom]) => `<button type="button" data-k="${k}" data-v="${v}">${nom}</button>`).join("")).join("")}</div><button type="button" aria-expanded="false">Essais</button>`;
  document.body.append(boite);
  const panneau = boite.querySelector("div"), bouton = boite.lastElementChild;
  const marquer = () => panneau.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", racine.dataset[b.dataset.k] === b.dataset.v));
  bouton.addEventListener("click", () => { panneau.hidden = !panneau.hidden; bouton.textContent = panneau.hidden ? "Essais" : "Fermer"; bouton.setAttribute("aria-expanded", !panneau.hidden); });
  panneau.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    // garde la même section à l'écran quand la mise en page change
    const repere = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest("main > *"), avant = repere?.getBoundingClientRect().top;
    racine.dataset[b.dataset.k] = b.dataset.v;
    garder(b.dataset.k, b.dataset.v);
    marquer();
    if (repere) scrollBy({ top: repere.getBoundingClientRect().top - avant, behavior: "instant" });
    dispatchEvent(new Event("resize"));
  });
  marquer();
}
