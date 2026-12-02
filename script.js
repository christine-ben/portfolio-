/*
  FONCTIONNEMENT DU SITE (étape 1 : Accueil + À propos)
  ----------------------------------------------------
  Ce fichier fait bouger la page. Il y a 5 petites parties :
    1. l'apparition en douceur des blocs
    2. le menu qui s'allume selon la section visible
    3. le texte "Je suis ..." qui s'écrit tout seul
    4. l'effet "aimant" des boutons
    5. le bouton de thème (sombre / beige)
*/

const $ = id => document.getElementById(id);


/* ========== 1. APPARITION EN DOUCEUR ========== */
// Un bloc "caché" devient visible quand on arrive dessus en faisant défiler la page
const observateurApparition = new IntersectionObserver(entrees => {
  entrees.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); observateurApparition.unobserve(e.target); }
  });
}, { threshold: 0.1 });

function apparaitre(elements) {
  elements.forEach((el, i) => {
    el.style.setProperty("--retard", (i % 6) * 70 + "ms");   // chaque bloc arrive un peu après le précédent
    el.classList.add("cache");
    observateurApparition.observe(el);
  });
}
apparaitre(document.querySelectorAll(".parcours li, .about-text"));


/* ========== 2. LE MENU S'ALLUME SELON LA SECTION ========== */
const liensMenu = document.querySelectorAll(".top nav a");
const observateurMenu = new IntersectionObserver(entrees => {
  entrees.forEach(e => {
    if (!e.isIntersecting) return;
    liensMenu.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(s => observateurMenu.observe(s));


/* ========== 3. LE TEXTE "JE SUIS ..." S'ÉCRIT TOUT SEUL ========== */
const phrases = ["data analyst", "passionnée de données", "développeuse web"];   // à modifier si tu veux
const zoneTexte = $("typed");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  zoneTexte.textContent = phrases[0];   // pas d'animation si la personne l'a demandé dans son système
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


/* ========== 4. EFFET "AIMANT" DES BOUTONS ========== */
// Quand le curseur s'approche d'un bouton, il se soulève et se rapproche un peu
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


/* ========== 5. BOUTON DE THÈME : sombre <-> beige ========== */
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
