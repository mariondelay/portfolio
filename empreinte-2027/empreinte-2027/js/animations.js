/* Les animations de l'accueil et des réalisations. Le choix se fait dans reglages.js. */
const ANIMATIONS = (() => {
  const $ = (s, d = document) => d.querySelector(s);
  const $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const projet = (id) => PROJETS.find((p) => p.id === id);
  const minuterie = (f, ms, zone) => calme ? 0 : setInterval(() => {
    if (!document.hidden && !zone.matches(":hover, :focus-within")) f();
  }, ms);

  /* ---------- Accueil ---------- */
  const VEDETTES = [["harry-potter-rue-1.webp", "harry-potter"], ["astrolune-cartes.webp", "astrolune"], ["retromania-tasses.webp", "retromania"], ["echecs-regard.webp", "echecs"], ["bangkok-brochure-3.webp", "bangkok"]];
  const nom = $(".accueil h1");
  let arreter = () => {};

  const accueil = {
    /* Une pile de tirages : celui du dessus part derrière */
    pile(zone) {
      zone.innerHTML = `<div class="paquet">${VEDETTES.map(([src, id], i) => `<button type="button" data-projet="${id}" data-rang="${i}" aria-label="Voir ${projet(id).titre}"><img src="img/${src}" alt=""></button>`).join("")}</div>`;
      const cartes = $$("button", zone);
      const suivante = () => {
        const dessus = cartes.find((c) => c.dataset.rang === "0");
        dessus.classList.add("part");
        setTimeout(() => {
          cartes.forEach((c) => { c.dataset.rang = (+c.dataset.rang + cartes.length - 1) % cartes.length; });
          dessus.classList.remove("part");
        }, 420);
      };
      const m = minuterie(suivante, 2600, zone);
      return () => clearInterval(m);
    },
    /* Une grande image qui se dévoile, projet après projet */
    image(zone) {
      zone.innerHTML = VEDETTES.map(([src, id]) => `<button type="button" data-projet="${id}" aria-label="Voir ${projet(id).titre}"><img src="img/${src}" alt=""><span>${projet(id).titre}</span></button>`).join("");
      const vues = $$("button", zone);
      let n = 0;
      const montrer = (k) => {
        vues.forEach((v, i) => { v.classList.toggle("dessous", i === n && k !== n); v.classList.toggle("dessus", i === k); v.tabIndex = i === k ? 0 : -1; });
        n = k;
      };
      montrer(0);
      const m = minuterie(() => montrer((n + 1) % vues.length), 3400, zone);
      return () => clearInterval(m);
    },
    /* Les lettres du nom s'étirent en vague et réagissent à la souris */
    lettres(zone) {
      zone.innerHTML = "";
      const mots = $$("i", nom), textes = mots.map((m) => m.textContent);
      nom.setAttribute("aria-label", textes.join(" "));
      mots.forEach((m) => { m.innerHTML = [...m.textContent].map((l) => `<b aria-hidden="true">${l}</b>`).join(""); });
      const lettres = $$("b", nom);
      let souris = null, actif = true;
      const suivre = (e) => { souris = e.pointerType === "mouse" ? [e.clientX, e.clientY] : null; };
      const oublier = () => { souris = null; };
      const section = nom.closest("section");
      section.addEventListener("pointermove", suivre);
      section.addEventListener("pointerleave", oublier);
      const valeurs = lettres.map(() => .6);
      const dessiner = (t) => {
        if (!actif) return;
        if (scrollY < innerHeight) {
          const boites = souris ? lettres.map((l) => l.getBoundingClientRect()) : [];
          lettres.forEach((l, i) => {
            let but = .5 + .5 * Math.sin(t / 900 - i * .75);
            if (souris) {
              const r = boites[i];
              but = Math.max(0, 1 - Math.hypot(r.left + r.width / 2 - souris[0], (r.top + r.height / 2 - souris[1]) * .8) / (innerWidth * .24));
            }
            valeurs[i] += (but - valeurs[i]) * .09;
            l.style.fontVariationSettings = `"wdth" ${(62 + valeurs[i] * 63).toFixed(1)}, "wght" ${(330 + valeurs[i] * 570).toFixed(0)}`;
          });
        }
        requestAnimationFrame(dessiner);
      };
      if (!calme) requestAnimationFrame(dessiner);
      return () => {
        actif = false;
        section.removeEventListener("pointermove", suivre);
        section.removeEventListener("pointerleave", oublier);
        mots.forEach((m, i) => { m.textContent = textes[i]; });
        nom.removeAttribute("aria-label");
      };
    }
  };

  /* ---------- Réalisations ---------- */
  const PRIX = PROJETS.filter((p) => p.prix);
  let ranger = () => {};
  const realisations = {
    /* Deux grandes cartes : la deuxième glisse par-dessus la première */
    cartes(zone) {
      zone.innerHTML = PRIX.map((p) => `<article class="prix"><div class="prix-texte"><p>${p.type}</p><h3>${p.prix}</h3><p>${p.texte}</p>
        <button type="button" class="bouton" data-projet="${p.id}">Voir la réalisation</button></div><img src="img/${p.images[0]}" alt="${p.titre}"></article>`).join("");
      const cartes = $$(".prix", zone);
      const reculer = () => cartes.slice(0, -1).forEach((c, i) => {
        const h = c.offsetHeight, haut = cartes[i + 1].getBoundingClientRect().top - c.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - haut / h));
        c.style.setProperty("--recul", p.toFixed(3));
      });
      if (!calme) { addEventListener("scroll", reculer, { passive: true }); reculer(); }
      return () => removeEventListener("scroll", reculer);
    },
    /* Un palmarès : l'image apparaît quand on passe dessus */
    liste(zone) {
      zone.innerHTML = PRIX.map((p) => `<button type="button" data-projet="${p.id}"><b>${p.titre}</b><span>${p.prix}<br>${p.type}</span><img src="img/${p.images[0]}" alt=""></button>`).join("");
      const suivre = (e) => {
        const l = e.target.closest("button");
        if (!l || e.pointerType !== "mouse") return;
        const r = l.getBoundingClientRect();
        l.style.setProperty("--x", e.clientX - r.left + "px");
        l.style.setProperty("--y", e.clientY - r.top + "px");
      };
      zone.addEventListener("pointermove", suivre);
      return () => zone.removeEventListener("pointermove", suivre);
    },
    /* Deux images côte à côte : elles s'agrandissent chacune leur tour */
    duo(zone) {
      zone.innerHTML = PRIX.map((p, i) => `<button type="button" data-projet="${p.id}" class="${i ? "" : "ouvert"}"><img src="img/${p.images[0]}" alt=""><span><b>${p.prix}</b>${p.type}</span></button>`).join("");
      const vues = $$("button", zone);
      const ouvrir = (v) => vues.forEach((x) => x.classList.toggle("ouvert", x === v));
      const entrer = (e) => { const v = e.target.closest("button"); if (v) ouvrir(v); };
      zone.addEventListener("pointerover", entrer);
      zone.addEventListener("focusin", entrer);
      const m = minuterie(() => ouvrir(vues[(vues.findIndex((v) => v.classList.contains("ouvert")) + 1) % vues.length]), 3600, zone);
      return () => { clearInterval(m); zone.removeEventListener("pointerover", entrer); zone.removeEventListener("focusin", entrer); };
    }
  };

  return {
    accueil(choix) {
      arreter();
      const zone = $("#scene");
      $(".accueil").dataset.animation = choix;
      zone.className = "scene scene-" + choix;
      arreter = accueil[choix](zone);
    },
    realisations(choix) {
      ranger();
      const zone = $("#palmares");
      zone.className = "palmares-" + choix;
      ranger = realisations[choix](zone);
    }
  };
})();
