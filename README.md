# Living Wallonia — Fresque Interactive

[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Rive](https://img.shields.io/badge/Rive-WebGL2-FF5C5C?logo=rive&logoColor=white)](https://rive.app/)
[![Behance](https://img.shields.io/badge/Behance-Showcase-0057ff?logo=behance&logoColor=white)](https://www.behance.net/gallery/256663385/LIVING-WALLONIA-2026-SHOWCASE)

**Living Wallonia** est une expérience web interactive et narrative qui donne vie à la **Fresque des Wallons** (œuvre emblématique réalisée par CitéCréation à Namur). Le projet propose une ascension verticale immersive pour découvrir le patrimoine, le folklore et les personnalités historiques et contemporaines qui ont marqué la Wallonie.

👉 **[Découvrir le projet sur Behance (Living Wallonia 2026 Showcase)](https://www.behance.net/gallery/256663385/LIVING-WALLONIA-2026-SHOWCASE)**

---

## ✨ Le Concept

Le site est conçu comme une montée le long des différents étages de la fresque murale :

- **Navigation par altitude** : Une barre latérale dynamique (*gutter*) affiche la hauteur en mètres, l'heure et la progression d'étage en étage (du *Ground Floor* au *Top Floor*).
- **Animations interactives en temps réel** : Les personnages s'animent sur des canvas WebGL synchronisés au défilement et aux interactions de l'utilisateur.
- **Fiches personnages immersives** : Pages de zoom dédiées avec mise en page en split-screen, biographies chapitrées et rendu plein écran des illustrations animées.
- **Sens du détail visuel** : Curseur personnalisé fluide (lerp), profondeur par effet de parallaxe et design graphique inspiré du thème Living Wallonia.

---

## 🏛️ Personnages & Folklore à l'honneur

- **LVL 04 — Top Floor** : Murielle Sarkany (championne du monde d'escalade).
- **LVL 03 — Third Suite** : Blanche de Namur (Reine de Suède et Norvège).
- **LVL 02 — Second Suite** : Ernest Solvay (chimiste, philanthrope) & Dominique Pire (Prix Nobel de la Paix 1958).
- **LVL 01 — First Suite** : Georges Simenon (écrivain, créateur de Maigret) & François Bovesse (homme politique et militant wallon).
- **LVL 00 — Ground Floor** : 
  - Albert Dandoy (peintre namurois)
  - Les Échasseurs de Namur (joutes séculaires reconnues par l'UNESCO)
  - Joëlle Bonhomme (directrice artistique de CitéCréation, conceptrice de la fresque)
  - Nafissatou Thiam (triple championne olympique d'heptathlon)
  - Abbé Paul Malherbe

---

## 🛠️ Stack Technique

- **Bundler & Build Tool** : [Vite](https://vitejs.dev/)
- **Moteur d'animation 2D/3D** : [@rive-app/webgl2](https://www.npmjs.com/package/@rive-app/webgl2)
- **Transitions de pages** : [@barba/core](https://barba.js.org/)
- **Architecture Web** : HTML5 sémantique, CSS3 moderne (typographie fluide `clamp()`, variables CSS, responsive design) et JavaScript Vanilla (ES Modules).

---

## 🚀 Installation & Lancement local

### Prérequis
- [Node.js](https://nodejs.org/) (version 20+ recommandée)
- npm

### Démarrage
```bash
# 1. Cloner le dépôt
git clone https://github.com/GautierParys/B2Q2-LivingWallonia.git
cd B2Q2-LivingWallonia

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev

# 4. Compiler pour la production
npm run build
```

---

## 👤 Auteur

- **Gautier Parys** — [Portfolio](https://parysgautier.com) / [Behance](https://www.behance.net/gallery/256663385/LIVING-WALLONIA-2026-SHOWCASE)
