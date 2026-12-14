/*
  FONCTIONNEMENT DU SITE
  ----------------------
  Les textes sont dans data.js. Ce fichier-ci les affiche dans la page.
  Il y a 5 petites parties :
    1. les projets (cartes + fenêtre de détail)
    2. les compétences (onglets)
    3. les certificats (liste + aperçu)
    4. l'image agrandie
    5. le menu et l'apparition en douceur
*/

// Petite aide : trouver un élément par son id
const $ = id => document.getElementById(id);

// Sécurité : empêche un texte d'être lu comme du code HTML
function texte(t) {
  return String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Les [[textes entre crochets]] deviennent jaunes (= à compléter)
function texteAvecJaune(t) {
  return texte(t).replace(/\[\[(.+?)\]\]/g, '<span class="todo">$1</span>');
}


/* ========== 1. LES PROJETS ========== */

let categorieChoisie = "Tous";
const categories = ["Tous", ...new Set(PROJETS.map(p => p.categorie))];

// Dessine les filtres (Tous, Stage, Python...)
function dessinerFiltres() {
  categories.forEach(nom => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = nom;
    bouton.setAttribute("aria-pressed", nom === categorieChoisie);
    bouton.addEventListener("click", () => {
      categorieChoisie = nom;
      $("filters").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === bouton));
      dessinerProjets();
    });
    $("filters").appendChild(bouton);
  });
}

// Dessine les cartes des projets (toutes pareilles, donc bien alignées)
function dessinerProjets() {
  let html = "";
  PROJETS.forEach((projet, index) => {
    if (categorieChoisie !== "Tous" && projet.categorie !== categorieChoisie) return;

    // Quelle image montrer sur la carte ? (réglable dans data.js avec "vignette")
    const reglage = projet.vignette || {};
    const image = projet.images[reglage.image || 0];
    const ajuste = reglage.ajuste || "contain";
    const position = reglage.position || "center";
    const numero = String(index + 1).padStart(2, "0");

    html += `
      <button class="carte" type="button" data-index="${index}">
        <span class="apercu"><img src="images/${texte(image.fichier)}" alt="" loading="lazy" style="object-fit:${ajuste};object-position:${position}"></span>
        <span class="carte-texte">
          <span class="ligne-haut"><span class="etiquette">${texte(projet.categorie)}</span><span class="numero">${numero}</span></span>
          <strong>${texte(projet.titre)}</strong>
          <span class="impact">${texte(projet.impact)}</span>
          <span class="voir">Voir le projet →</span>
        </span>
      </button>`;
  });
  $("liste").innerHTML = html;
  apparaitre($("liste").querySelectorAll(".carte"));
}

// Un bloc de texte dans la fenêtre de détail
function bloc(titre, contenu, classe) {
  return `<div class="bloc ${classe || ""}"><h4>${titre}</h4><p>${texteAvecJaune(contenu)}</p></div>`;
}

// Ouvre la fenêtre de détail d'un projet
function ouvrirProjet(index) {
  const p = PROJETS[index];
  const images = p.images.map(img => `
    <figure>
      <button class="zoom" data-src="images/${texte(img.fichier)}" data-legende="${texte(img.legende)}">
        <img src="images/${texte(img.fichier)}" alt="${texte(img.legende)}" loading="lazy">
      </button>
      <figcaption>${texte(img.legende)}</figcaption>
    </figure>`).join("");

  $("detail-contenu").innerHTML = `
    <span class="etiquette">${texte(p.categorie)}</span>
    <h3 id="detail-titre">${texte(p.titre)}</h3>
    <p class="impact">${texte(p.impact)}</p>
    <p class="resume">${texteAvecJaune(p.resume)}</p>
    <div class="blocs">
      ${bloc("Le besoin", p.besoin)}
      ${bloc("Les données", p.donnees)}
      ${bloc("Ma démarche", p.demarche, "large")}
      ${bloc("Résultats et impact", p.resultats, "large resultat")}
      ${bloc("Limites et suites possibles", p.limites, "large")}
      <div class="images">${images}</div>
      <p class="outils">${p.outils.map(o => `<span>${texte(o)}</span>`).join("")}</p>
      ${p.lien ? `<p class="lien-projet"><a href="${texte(p.lien.url)}" target="_blank" rel="noopener">${texte(p.lien.txt)}</a></p>` : ""}
    </div>`;
  $("detail").showModal();
  $("detail").scrollTop = 0;
}

// Clic sur une carte = ouvrir le projet
$("liste").addEventListener("click", e => {
  const carte = e.target.closest(".carte");
  if (carte) ouvrirProjet(Number(carte.dataset.index));
});
// Clic à côté de la fenêtre = la fermer
$("detail").addEventListener("click", e => { if (e.target === $("detail")) $("detail").close(); });


/* ========== 2. LES COMPÉTENCES ========== */

function montrerCompetences(numero) {
  const famille = COMPETENCES[numero];
  $("stabs").querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-selected", i === numero));
  $("skills").className = "skills " + famille.couleur;
  $("skills").innerHTML = famille.items.map(c =>
    `<div class="tuile"><strong>${texte(c.nom)}</strong><span>${texte(c.desc)}</span></div>`).join("");
}

COMPETENCES.forEach((famille, i) => {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.setAttribute("role", "tab");
  bouton.textContent = famille.famille;
  bouton.addEventListener("click", () => montrerCompetences(i));
  $("stabs").appendChild(bouton);
});


/* ========== 3. LES CERTIFICATS ========== */
// Une grille de cartes, rangées par famille (Data, Développement web)

function dessinerCertificats() {
  const familles = [...new Set(CERTIFICATS.map(c => c.groupe))];
  let html = "";
  familles.forEach(famille => {
    html += `<h3 class="famille">${texte(famille)}</h3><div class="grille-certifs">`;
    CERTIFICATS.filter(c => c.groupe === famille).forEach(c => {
      if (c.fichier) {
        // certificat en image : clic = agrandir
        html += `
          <button class="certif zoom" type="button" data-src="images/${texte(c.fichier)}" data-legende="Certificat : ${texte(c.titre)}">
            <span class="miniature"><img src="images/${texte(c.fichier)}" alt="Certificat : ${texte(c.titre)}" loading="lazy"></span>
            <span class="certif-texte"><strong>${texte(c.titre)}</strong><small>${texteAvecJaune(c.detail)}</small><span class="voir">Agrandir →</span></span>
          </button>`;
      } else {
        // certificat en PDF : clic = ouvrir le fichier
        html += `
          <a class="certif" href="${encodeURI(c.pdf)}" target="_blank" rel="noopener">
            <span class="miniature pdf"><span>PDF</span></span>
            <span class="certif-texte"><strong>${texte(c.titre)}</strong><small>${texteAvecJaune(c.detail)}</small><span class="voir">Ouvrir →</span></span>
          </a>`;
      }
    });
    html += `</div>`;
  });
  $("certs").innerHTML = html;
}


/* ========== 4. L'IMAGE AGRANDIE ========== */

document.addEventListener("click", e => {
  const bouton = e.target.closest(".zoom");
  if (!bouton) return;
  $("lb-img").src = bouton.dataset.src;
  $("lb-img").alt = bouton.dataset.legende;
  $("lb-cap").textContent = bouton.dataset.legende;
  $("lightbox").showModal();
});
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) $("lightbox").close(); });


/* ========== 5. MENU ET APPARITION EN DOUCEUR ========== */

// Les éléments apparaissent doucement quand on arrive dessus
const observateurApparition = new IntersectionObserver(entrees => {
  entrees.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); observateurApparition.unobserve(e.target); }
  });
}, { threshold: 0.1 });

function apparaitre(elements) {
  elements.forEach((el, i) => {
    el.style.setProperty("--retard", (i % 6) * 70 + "ms");
    el.classList.add("cache");
    observateurApparition.observe(el);
  });
}

// Le lien du menu de la section visible est mis en couleur
const liensMenu = document.querySelectorAll(".top nav a");
const observateurMenu = new IntersectionObserver(entrees => {
  entrees.forEach(e => {
    if (!e.isIntersecting) return;
    liensMenu.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(s => observateurMenu.observe(s));

apparaitre(document.querySelectorAll(".parcours li, .about-text, .certs, .tabs"));


// Le texte "Je suis ..." s'écrit tout seul
const phrases = ["data analyst", "passionnée de données", "développeuse web"];
const zoneTexte = $("typed");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  zoneTexte.textContent = phrases[0];
} else {
  let phrase = 0, lettres = 0, efface = false;
  (function ecrire() {
    const mot = phrases[phrase];
    zoneTexte.textContent = mot.slice(0, lettres);
    if (!efface && lettres === mot.length) { efface = true; return setTimeout(ecrire, 1400); }
    if (efface && lettres === 0) { efface = false; phrase = (phrase + 1) % phrases.length; }
    lettres += efface ? -1 : 1;
    setTimeout(ecrire, efface ? 40 : 85);
  })();
}


// Effet "aimant" : les boutons se rapprochent du curseur et se soulèvent quand il est près
const boutonsAimant = document.querySelectorAll(".btn, .liens a, .filtres button, .onglets button, .top nav a, .theme-btn");
let attenteSouris = false;
document.addEventListener("pointermove", e => {
  if (attenteSouris) return;
  attenteSouris = true;
  requestAnimationFrame(() => {
    attenteSouris = false;
    document.querySelectorAll(".btn, .liens a, .filtres button, .onglets button, .top nav a").forEach(b => {
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const proche = Math.abs(dx) < r.width / 2 + 40 && Math.abs(dy) < r.height / 2 + 40;
      b.classList.toggle("proche", proche);
      b.style.setProperty("--dx", proche ? Math.max(-8, Math.min(8, dx * 0.15)) + "px" : "0px");
      b.style.setProperty("--dy", proche ? Math.max(-6, Math.min(6, dy * 0.15)) + "px" : "0px");
    });
  });
});


/* ========== BOUTON DE THÈME : sombre <-> beige ========== */
const boutonTheme = $("theme-btn");
function afficherTheme() {
  const beige = document.documentElement.dataset.theme === "beige";
  boutonTheme.textContent = beige ? "☾ Sombre" : "☀ Beige";   // le bouton propose l'autre thème
  boutonTheme.setAttribute("aria-pressed", beige);
}
boutonTheme.addEventListener("click", () => {
  const beige = document.documentElement.dataset.theme === "beige";
  if (beige) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = "beige";
  try { localStorage.setItem("theme", beige ? "sombre" : "beige"); } catch (e) {}   // on retient le choix
  afficherTheme();
});
afficherTheme();


/* ========== DÉMARRAGE ========== */
dessinerFiltres();
dessinerProjets();
montrerCompetences(0);
dessinerCertificats();
