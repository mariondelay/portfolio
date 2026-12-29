/* Outil d'essai, seulement pour la page cachée : il permet de tester des couleurs en direct.
   À retirer avant l'ouverture (la dernière ligne <script> de index.html). */
{
  const NOMS = [["fond", "Fond"], ["texte", "Textes et logo"], ["empreinte", "Empreinte"], ["fond-doux", "Fond doux"], ["fonce", "Sections foncées"], ["empreinte-claire", "Empreinte sur foncé"]];
  const PALETTES = {
    "Logo actuel": ["#FFFFFF", "#2B2D42", "#5C6B8A", "#EDF2F4", "#2B2D42", "#A9B6CC"],
    "Bleu électrique": ["#FFFFFF", "#10132B", "#2F4BFF", "#F0F2FA", "#10132B", "#B9C4FF"],
    "Vert et citron": ["#F3F7F0", "#12332B", "#2F7D64", "#E1EBDD", "#12332B", "#C6F24E"],
    "Prune et framboise": ["#FBF5F8", "#35123A", "#C2386B", "#F4E3EB", "#35123A", "#FFB3C7"]
  };
  const racine = document.documentElement;
  const boite = document.createElement("aside");
  boite.innerHTML = `<style>
    #essai{position:fixed;right:14px;bottom:14px;text-align:right;z-index:40;font-size:15px;line-height:1.3;color:#111}
    #essai button{min-height:44px;padding:0 14px;background:#fff;color:#111;border:2px solid #111;font-weight:650;text-align:left}
    #essai [hidden]{display:none}
    #essai-panneau{width:min(290px,calc(100vw - 28px));max-height:70vh;overflow:auto;margin-bottom:8px;padding:14px;text-align:left;background:#fff;border:2px solid #111;display:grid;gap:8px}
    #essai-panneau span{display:inline-flex;margin-right:10px;vertical-align:middle}#essai-panneau span i{width:14px;height:22px}
    #essai-panneau label{display:flex;justify-content:space-between;align-items:center;gap:10px}
    #essai-panneau input{width:56px;height:34px;padding:0;border:1px solid #111;background:none}</style>
    <div id="essai"><div id="essai-panneau" hidden>
    ${Object.entries(PALETTES).map(([n, c]) => `<button type="button" data-p="${n}"><span>${[c[1], c[2], c[3], c[5]].map((k) => `<i style="background:${k}"></i>`).join("")}</span>${n}</button>`).join("")}
    ${NOMS.map(([v, n]) => `<label>${n}<input type="color" id="c-${v}" data-v="${v}"></label>`).join("")}
    <button type="button" id="essai-copier">Copier mes couleurs</button></div>
    <button type="button" id="essai-ouvrir" aria-expanded="false">Couleurs</button></div>`;
  document.body.append(boite);
  const champs = [...boite.querySelectorAll("input")];
  const garder = () => { try { localStorage.setItem("essai-couleurs", JSON.stringify(champs.map((c) => c.value))); } catch {} };
  const appliquer = (liste) => champs.forEach((c, i) => { c.value = liste[i]; racine.style.setProperty("--" + c.dataset.v, liste[i]); });
  let depart = PALETTES["Logo actuel"];
  try { depart = JSON.parse(localStorage.getItem("essai-couleurs")) || depart; } catch {}
  appliquer(depart);
  boite.addEventListener("input", () => { appliquer(champs.map((c) => c.value)); garder(); });
  boite.addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.p) { appliquer(PALETTES[b.dataset.p]); garder(); }
    if (b.id === "essai-ouvrir") { const p = boite.querySelector("#essai-panneau"); p.hidden = !p.hidden; b.setAttribute("aria-expanded", !p.hidden); b.textContent = p.hidden ? "Couleurs" : "Fermer"; }
    if (b.id === "essai-copier") {
      try { await navigator.clipboard.writeText(champs.map((c) => `--${c.dataset.v}: ${c.value};`).join("\n")); b.textContent = "Copié, colle-les dans le chat"; }
      catch { b.textContent = "Copie impossible ici"; }
    }
  });
}
