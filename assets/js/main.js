'use strict';

/*import barba from '@barba/core';*/

/* ==========================================================================
   1. SÉLECTEURS ET VARIABLES D'ÉTAT GLOBALES
   ========================================================================== */

// --- Sélecteurs DOM ---
const intro = document.querySelector('.intro');
const nav = document.querySelector('nav');
const navHeight = nav.clientHeight;

const cursorInner = document.querySelector('.cursor__inner');
const cursorOuter = document.querySelector('.cursor__outer');

// --- État du Scroll ---
let isThrottled = false;
let lastPos = window.scrollY;

// --- État du Curseur et de la Souris ---
let mouseX = 0;
let mouseY = 0;
let cursorLerpX = 0;
let cursorLerpY = 0;
let cursorLerpSize = 0;
let cursorScale = 1;

// --- État de l'Introduction ---
let introDismissed = false;

// --- État de la Parallaxe ---
let parallaxLerpX = 0;
let parallaxLerpY = 0;
let parallaxImages = [];

/* ==========================================================================
   2. DÉFINITION DES FONCTIONS ET COMPOSANTS
   ========================================================================== */

/**
 * Initialise la liste des images soumises à l'effet de parallaxe
 */
function initParallax() {
    parallaxImages = Array.from(document.querySelectorAll('.parallax-img'));
}

/**
 * NAVIGATION LATÉRALE (GUTTER)
 * Gère le défilement vers les sections et la mise à jour des indicateurs.
 */
function initGutterNavigation() {
    const sections = document.querySelectorAll('.grid__section');
    const dots = document.querySelectorAll('.gutter__dot');
    const buttonArrowUp = document.querySelector('.gutter__scroll-arrow--up');
    const buttonArrowDown = document.querySelector('.gutter__scroll-arrow--down');
    const gutterAltitude = document.querySelector('.gutter__text-container span:nth-child(2)');
    const gutterTitle = document.querySelector('.gutter__text-container span:nth-child(3)');

    if (sections.length === 0) return;

    const sectionsInfos = [
        { altitude: "[12.0m]", title: "SKYLINE" },
        { altitude: "[04.2m]", title: "MEZZANINE" },
        { altitude: "[02.8m]", title: "UPSTAIRS" },
        { altitude: "[01.0m]", title: "RECEPTION" },
        { altitude: "[00.0m]", title: "ATRIUM" }
    ];

    let currentIndex = 0;

    /**
     * Met à jour l'interface latérale active selon l'index de section
     */
    function updateSideBar(index) {
        for (const dot of dots) {
            dot.classList.remove('active');
        }

        dots[index].classList.add('active');

        if (index === 0) {
            buttonArrowUp.classList.add('disable');
        } else {
            buttonArrowUp.classList.remove('disable');
        }

        if (index === sections.length - 1) {
            buttonArrowDown.classList.add('disable');
        } else {
            buttonArrowDown.classList.remove('disable');
        }

        gutterAltitude.textContent = sectionsInfos[index].altitude;
        gutterTitle.textContent = sectionsInfos[index].title;
    }

    function scrollToSection(index) {
        if (index < 0 || index >= sections.length) return;
        sections[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Événements de navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => scrollToSection(index));
    });

    buttonArrowUp.addEventListener('click', () => scrollToSection(currentIndex - 1));
    buttonArrowDown.addEventListener('click', () => scrollToSection(currentIndex + 1));

    // Intersection Observer pour suivre la section visible à l'écran
    const callback = (entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                const htmlIndex = parseInt(entry.target.dataset.index);
                currentIndex = htmlIndex;
                updateSideBar(currentIndex);
            }
        }
    };

    const options = {
        root: null,
        rootMargin: "-40% 0px -50% 0px"
    };

    const observer = new IntersectionObserver(callback, options);

    for (const section of sections) {
        observer.observe(section);
    }
}

/**
 * THÈME AUTOMATIQUE
 * Bascule le thème sombre/clair toutes les 6 minutes.
 */
function initThemeSwitcher() {
    const THEME_INTERVAL = 6 * 60 * 1000;

    setInterval(() => {
        document.documentElement.classList.toggle('dark-theme');
    }, THEME_INTERVAL);
}

/**
 * CYCLE DE VIE DES PERSONNAGES (SYNCHRONISATION UNIVERSELLE)
 */
function initLifeCycle() {
    const cards = document.querySelectorAll('.grid__card[data-presence]');
    if (cards.length === 0) return;

    const CYCLE_DURATION = 6 * 60; // Boucle totale de 6 minutes

    function checkPresence() {
        // Date.now() garantit une synchro absolue, même après un changement de page
        const currentSecond = Math.floor((Date.now() / 1000) % CYCLE_DURATION);

        for (const card of cards) {
            const presenceData = card.dataset.presence.split('-');
            const appearTime = parseInt(presenceData[0]);
            const disappearTime = parseInt(presenceData[1]);

            let isPresent = false;

            // Logique de vérification (Gère les cycles normaux "10-50" et inversés "50-10")
            if (appearTime < disappearTime) {
                isPresent = currentSecond >= appearTime && currentSecond < disappearTime;
            } else {
                isPresent = currentSecond >= appearTime || currentSecond < disappearTime;
            }

            // Application de la classe CSS
            if (isPresent) {
                card.classList.remove('is-absent');
                if (card.querySelector('.card__look-closer')) card.querySelector('.card__look-closer').innerHTML = 'LEARN MORE';
                if (card.querySelector('.card__learn-more')) card.querySelector('.card__learn-more').innerHTML = 'LEARN MORE';
            } else {
                card.classList.add('is-absent');
                if (card.querySelector('.card__look-closer')) card.querySelector('.card__look-closer').innerHTML = 'LOCKED';
                if (card.querySelector('.card__learn-more')) card.querySelector('.card__learn-more').innerHTML = 'LOCKED';
            }
        }
    }

    // Exécution immédiate pour éviter le clignotement au chargement
    checkPresence();

    // Vérification en continu toutes les secondes
    setInterval(checkPresence, 1000);
}

/**
 * BOUCLE D'ANIMATION PRINCIPALE (requestAnimationFrame)
 * Applique le lissage (Lerp) sur le curseur et les éléments de parallaxe.
 */
function update() {
    if (window.innerWidth > 768) {
        // Mise à jour position immédiate du point interne
        cursorInner.style.setProperty('transform', `translate(${mouseX}px, ${mouseY}px)`);

        // Interpolation linéaire (Lerp) pour la fluidité
        cursorLerpX += (mouseX - cursorLerpX) * 0.15;
        cursorLerpY += (mouseY - cursorLerpY) * 0.15;
        cursorLerpSize += (cursorScale - cursorLerpSize) * 0.25;

        cursorOuter.style.setProperty('transform', `translate(${cursorLerpX}px, ${cursorLerpY}px) scale(${cursorLerpSize})`);

        // Calcul et application de l'effet parallaxe
        if (parallaxImages.length > 0) {
            const normX = (mouseX / window.innerWidth) * 2 - 1;
            const normY = (mouseY / window.innerHeight) * 2 - 1;

            parallaxLerpX += (normX - parallaxLerpX) * 0.2;
            parallaxLerpY += (normY - parallaxLerpY) * 0.2;

            for (const img of parallaxImages) {
                img.style.transform = `translate(${-parallaxLerpX}%, ${-parallaxLerpY}%)`;
            }
        }
    }

    requestAnimationFrame(update);
}

/* ==========================================================================
   3. ÉCOUTEURS D'ÉVÉNEMENTS GLOBAUX
   ========================================================================== */

/**
 * GESTION DU SCROLL
 * Gère la visibilité de la navigation et le masquage automatique de l'intro.
 */
window.addEventListener('scroll', () => {
    const currentPos = window.scrollY;

    // Throttle pour optimiser les performances des calculs de style
    if (!isThrottled) {
        if (currentPos > lastPos) {
            // Scroll bas : masque nav
            nav.style.setProperty('height', '0');
            nav.style.setProperty('opacity', '0');
        } else if (currentPos < lastPos) {
            // Scroll haut : affiche nav
            nav.style.setProperty('height', `${navHeight}px`);
            nav.style.setProperty('opacity', '1');
        }

        lastPos = Math.max(0, currentPos);
        isThrottled = true;

        setTimeout(() => {
            isThrottled = false;
        }, 100);
    }

    // Masquage automatique de l'intro au scroll
    if (intro && !introDismissed && currentPos > 150) {
        intro.classList.add('intro-out');
        introDismissed = true;

        sessionStorage.setItem('introSeen', 'true');

        setTimeout(() => {
            intro.style.display = 'none';
        }, 1000);
    }
});

// Interactions souris uniquement sur desktop
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Détection de survol pour agrandir le curseur
        if (e.target.closest('a, button')) {
            cursorScale = 2;
        } else {
            cursorScale = 1;
        }
    });

    document.addEventListener('mousedown', () => {
        cursorScale = 0.5;
    });

    document.addEventListener('mouseup', () => {
        cursorScale = 1;
    });
}

/* ==========================================================================
   4. POINT D'ENTRÉE ET INITIALISATION DU SITE
   ========================================================================== */

// Vérification de l'état de l'intro (sessionStorage pour persistance sur rafraîchissement)
if (intro) {
    if (window.innerWidth <= 768 || sessionStorage.getItem('introSeen') === 'true') {
        intro.style.display = 'none';
        introDismissed = true;
    }
}

// Lancement de la boucle d'animation
requestAnimationFrame(update);

// Lancement des modules au chargement complet du DOM
window.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth > 768) initParallax();
    initGutterNavigation();
    initLifeCycle();
    initThemeSwitcher();
});

/*barba.init({
    transitions: [{
        name: 'default-transition',
        from: { namespace: ['home'] },
        leave(data) {
            return new Promise((resolve) => {

                data.current.container.classList.add('fadeOut');

                data.current.container.addEventListener('animationend', () => {
                    resolve();
                }, { once: true });
            });
        },
        enter(data) {
            return new Promise((resolve) => {

                data.next.container.classList.add('fadeIn');

                data.next.container.addEventListener('animationend', () => {
                    resolve();
                }, { once: true });
            });
        }
    }]
});*/