'use strict';

/**
 * LOGIQUE DU CURSEUR PERSONNALISÉ
 * Gère un curseur à deux couches (Inner/Outer) avec un effet de lissage (Lerp)
 * et des interactions dynamiques sur les liens.
 */

// --- Sélecteurs ---
const cursorOuter = document.querySelector('.cursor__outer');
const cursorInner = document.querySelector('.cursor__inner');
const hoverables = document.querySelectorAll('a, button');

// --- Variables d'état et de lissage (Lerp) ---
let cursorLerpX = 0;    // Position X lissée pour le cercle extérieur
let cursorLerpY = 0;    // Position Y lissée pour le cercle extérieur
let cursorLerpSize = 0; // Taille lissée pour l'animation d'échelle
let cursorSize = 32;    // Taille cible (base: 32px)

let mouseX = 0;         // Position X réelle de la souris
let mouseY = 0;         // Position Y réelle de la souris

// --- Événements ---

/**
 * Suivi du mouvement de la souris
 * Met à jour les coordonnées réelles à chaque déplacement
 */
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

/**
 * Gestion des interactions sur les liens (<a>)
 * Modifie la taille cible (cursorSize) selon l'état du survol ou du clic
 */
for (const hoverable of hoverables) {
  // Agrandissement au survol
  hoverable.addEventListener('mouseenter', () => {
    cursorSize = 64;
  });

  // Retour à la taille initiale en quittant
  hoverable.addEventListener('mouseleave', () => {
    cursorSize = 32;
  });

  // Contraction lors du clic (pression)
  hoverable.addEventListener('mousedown', () => {
    cursorSize = 16;
  });

  // Relâchement du clic
  hoverable.addEventListener('mouseup', () => {
    cursorSize = 32;
  });
}

/**
 * Boucle d'animation (RequestAnimationFrame)
 * Calcule le lissage et met à jour les propriétés CSS en temps réel
 */
function update() {
  // 1. Mise à jour immédiate du point central (Inner)
  cursorInner.style.setProperty('left', `${mouseX}px`);
  cursorInner.style.setProperty('top', `${mouseY}px`);

  // 2. Calcul du lissage (Lerp) pour la position de l'anneau extérieur
  // Formule : PositionActuelle += (Cible - PositionActuelle) * FacteurDeLissage
  cursorLerpX += (mouseX - cursorLerpX) * 0.15;
  cursorLerpY += (mouseY - cursorLerpY) * 0.15;

  cursorOuter.style.setProperty('left', `${cursorLerpX}px`);
  cursorOuter.style.setProperty('top', `${cursorLerpY}px`);

  // 3. Lissage de la taille pour une transition fluide entre les états
  cursorLerpSize += (cursorSize - cursorLerpSize) * 0.25;

  cursorOuter.style.setProperty('width', `${cursorLerpSize}px`);
  cursorOuter.style.setProperty('height', `${cursorLerpSize}px`);

  // Rappel de la fonction pour la frame suivante (~60fps)
  requestAnimationFrame(update);
}

// Lancement initial de la boucle
requestAnimationFrame(update);