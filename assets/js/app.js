'use strict';



/**
 * GESTION DE LA NAVIGATION DYNAMIQUE
 * Masque la barre de navigation lors du scroll vers le bas
 * et la réaffiche lors du scroll vers le haut avec un système de throttle.
 */

// --- Sélecteurs ---
const nav = document.querySelector('nav');

// --- Variables d'état ---
let isThrottled = false;           // Verrou pour limiter la fréquence d'exécution
let lastPos = window.scrollY;      // Stockage de la dernière position de scroll
let isNavWorking = false;


/**
 * Écouteur de l'événement de défilement (Scroll)
 */
window.addEventListener('scroll', () => {
    // Vérification du throttle pour optimiser les performances
    if (!isThrottled && isNavWorking) {
        const currentPos = window.scrollY;

        // Détermination de la direction du scroll
        if (currentPos > lastPos) {
            // Scroll vers le bas : on masque la nav
            nav.style.setProperty('height', '0');
            nav.style.setProperty('opacity', '0');
        } else if (currentPos < lastPos) {
            // Scroll vers le haut : on affiche la nav
            nav.style.setProperty('height', 'calc(100vw / 24 * (128 / 72))');
            nav.style.setProperty('opacity', '1');
        }

        // Mise à jour de la dernière position (minimum 0 pour éviter les valeurs négatives sur mobile)
        lastPos = Math.max(0, currentPos);

        // Activation du verrou temporel
        isThrottled = true;
        setTimeout(() => {
            isThrottled = false;
        }, 100); // Exécution limitée à une fois toutes les 100ms
    }
});

/*const wh = window.innerHeight;
const gridCellHeight = wh / 24 * (128 / 72);
const grid = document.querySelector('.grid');
const gridHeight = grid.scrollHeight;
const cellNb = Math.round(gridHeight / gridCellHeight);
const gridSteps = document.querySelector('.grid-steps');

for (let i = 0; i < cellNb; i++) {
    const newDiv = document.createElement('div');
    newDiv.classList.add('grid-steps__snap-point');

    gridSteps.appendChild(newDiv);
} */


const intro = document.querySelector('.intro');
const introButton = document.querySelector('.intro__button');
const canvasGrid = document.querySelector('.canvas-grid')
const gridContainer = document.querySelector('.content-grid-gutter--container')
const footerImage = document.querySelector('.footer-image');

introButton.addEventListener('click', () => {
    nav.style.setProperty('display', 'flex');

    canvasGrid.style.setProperty('display', 'grid');
    gridContainer.style.setProperty('display', 'flex');
    footerImage.style.setProperty('display', 'initial');
    isNavWorking = true;

    intro.style.setProperty('display', 'none');

});