'use strict';

import * as rive from "@rive-app/webgl2";

let riveInstances = [];

async function getRiveFile(src) {
    const file = new rive.RiveFile({ src: src });
    await file.init();
    return file;
}

const layout = new rive.Layout({
  fit: rive.Fit.FitHeight,
  alignment: rive.Alignment.BottomCenter
});

function createRiveInstance(loadedFile, canvasId, artboardName) {
    const canvas = document.getElementById(canvasId);

    const instance = new rive.Rive({
        riveFile: loadedFile,
        canvas: canvas,
        artboard: artboardName,
        stateMachines: "IdleHover",
        autoplay: false,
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

const options = {
    root: null,
    rootMargin: "200px",
    scrollMargin: "0px",
    threshold: 0.0,
};

const callback = (entries, observer) => {
    entries.forEach((entry) => {
        // Each entry describes an intersection change for one observed
        // target element:
        //   entry.boundingClientRect
        //   entry.intersectionRatio
        //   entry.intersectionRect
        //   entry.isIntersecting
        //   entry.rootBounds
        //   entry.target
        //   entry.time
        //Ces commentaires viennent de MDN

        const canvas = entry.target.dataset.canvas - 1;

        if (entry.isIntersecting) {
            console.log(`canvas ${canvas + 1} mis en play`);
            riveInstances[canvas].play();
        } else {
            console.log(`canvas ${canvas + 1} mis en pause`);
            riveInstances[canvas].pause();
        }
    });
};

const observer = new IntersectionObserver(callback, options);

const targets = document.querySelectorAll('canvas');

async function startRive() {
    try {
        const sharedRiveFile = await getRiveFile('/charactersAnims.riv');

        createRiveInstance(sharedRiveFile, "canvas01", 'FDW_01_Character');
        createRiveInstance(sharedRiveFile, "canvas02", 'FDW_02_Character');
        createRiveInstance(sharedRiveFile, "canvas03", 'FDW_04_Character');
        createRiveInstance(sharedRiveFile, "canvas04", 'FDW_05_Character');
        createRiveInstance(sharedRiveFile, "canvas05", 'FDW_01_Character');
        createRiveInstance(sharedRiveFile, "canvas06", 'FDW_10_Character');
        createRiveInstance(sharedRiveFile, "canvas07", 'FDW_03_Character');
        createRiveInstance(sharedRiveFile, "canvas08", 'FDW_06_CharacterA');
        createRiveInstance(sharedRiveFile, "canvas09", 'FDW_08_Character');
        createRiveInstance(sharedRiveFile, "canvas10", 'FDW_09_Character');
        createRiveInstance(sharedRiveFile, "canvas11", 'FDW_07_Character');

        for (const instance of riveInstances) {
            instance.play();
        }

        for (const target of targets) {
            observer.observe(target);
        }

    } catch (error) {
        console.error("Erreur lors du chargement du fichier Rive :", error);
    }
}

startRive();