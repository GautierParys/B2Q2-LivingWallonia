'use strict';

import * as rive from "@rive-app/webgl2";

/**
 * GESTION GLOBALE DES ANIMATIONS RIVE
 * Ce script orchestre le chargement, l'instanciation, la transition de page 
 * et l'observation dynamique des scènes Rive (index et détail).
 */

// --- Variables d'état globales ---
let riveInstances = [];
let introRive;
let sharedRiveFile = null;

// Layout par défaut pour les personnages
const defaultLayout = new rive.Layout({
    fit: rive.Fit.FitHeight,
    alignment: rive.Alignment.BottomCenter
});

// Options de l'IntersectionObserver pour optimiser le rendu (pause si hors vue)
const options = {
    root: null,
    rootMargin: "100px",
    scrollMargin: "0px",
    threshold: 0.0,
};

/**
 * Charge un fichier .riv de manière asynchrone
 */
async function getRiveFile(src) {
    const file = new rive.RiveFile({ src: src });
    await file.init();
    return file;
}

/**
 * Crée et enregistre une instance Rive spécifique à un canvas
 */
function createRiveInstance(loadedFile, canvasId, layout) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
        console.warn(`Rive: Le canvas avec l'ID "${canvasId}" est introuvable.`);
        return;
    }

    const artboard = canvas.dataset.character;

    const instance = new rive.Rive({
        riveFile: loadedFile,
        canvas: canvas,
        artboard: `FDW_${artboard}_Character`,
        stateMachines: "IdleHover",
        autoplay: true,
        layout: layout,
        useOffscreenRenderer: true,
        onLoad: () => {
            instance.resizeDrawingSurfaceToCanvas();
        },
        onLoadError: (err) => {
            console.error("Erreur de chargement RIVE:", err);
        }
    });

    riveInstances.push(instance);
}

/**
 * Callback de l'Observer : pause/play des instances selon la visibilité
 */
const callback = (entries) => {
    for (const entry of entries) {
        const canvasIndex = entry.target.dataset.nb - 1;
        if (riveInstances[canvasIndex]) {
            entry.isIntersecting ? riveInstances[canvasIndex].play() : riveInstances[canvasIndex].pause();
        }
    }
};

const observer = new IntersectionObserver(callback, options);

/**
 * Initialisation de la page d'accueil (Index) : Intro + Grille de personnages
 */
async function startRiveIndex() {
    try {
        const targets = document.querySelectorAll('.card__image canvas[data-nb]');
        const canvasIntro = document.querySelector('#canvasIntro');

        sharedRiveFile = await getRiveFile('/charactersAnims.riv');

        // Logique de gestion de l'introduction
        const isIntroNeeded = window.innerWidth > 768 && sessionStorage.getItem('introSeen') !== 'true';

        if (canvasIntro && isIntroNeeded) {
            const introRiveFile = await getRiveFile('/Load.riv');
            introRive = new rive.Rive({
                riveFile: introRiveFile,
                canvas: canvasIntro,
                artboard: 'Load',
                stateMachines: "Music",
                layout: new rive.Layout({ fit: rive.Fit.Cover, alignment: rive.Alignment.Center }),
                autoplay: false,
                onLoad: () => { introRive.resizeDrawingSurfaceToCanvas(); },
                onLoadError: (err) => { console.error("Erreur chargement RIVE Intro:", err); }
            });

            const introButton = document.querySelector('.intro__button');
            const introForcing = document.querySelector('.intro__forcing');

            if (introButton && introForcing) {
                introButton.addEventListener('click', () => {
                    introForcing.style.setProperty('display', 'none');
                    introRive.play();
                });
            }
        }

        // Création des 11 instances de la grille
        const customLayout = new rive.Layout({ fit: rive.Fit.FitHeight, alignment: rive.Alignment.BottomLeft });

        createRiveInstance(sharedRiveFile, "canvas01", customLayout);
        for (let i = 2; i <= 11; i++) {
            createRiveInstance(sharedRiveFile, `canvas${i.toString().padStart(2, '0')}`, defaultLayout);
        }

        for (const target of targets) {
            observer.observe(target);
        }

    } catch (error) {
        console.error("Erreur chargement index :", error);
    }
}

/**
 * Initialisation de la page de détail (Zoom)
 */
async function startRiveZoom() {
    try {
        const sharedRiveFile = await getRiveFile('/charactersAnims.riv');
        createRiveInstance(sharedRiveFile, 'canvas', new rive.Layout({
            fit: rive.Fit.FitWidth,
            alignment: rive.Alignment.BottomLeft
        }));
    } catch (error) {
        console.error("Erreur chargement zoom :", error);
    }
}

// Point d'entrée : routage basique selon l'URL
window.addEventListener('DOMContentLoaded', () => {
    const currentLink = window.location.pathname;
    if (currentLink === '/index.html' || currentLink === '/index.html/' || currentLink === '/') {
        startRiveIndex();
    } else {
        startRiveZoom();
    }
});