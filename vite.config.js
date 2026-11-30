import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        // Tu associes un nom clé à chaque fichier HTML de ton site
        main: resolve(import.meta.dirname, 'index.html'),
        blanche: resolve(import.meta.dirname, 'cards/blanche-de-namur.html'),
        albert: resolve(import.meta.dirname, 'cards/albert-dandoy.html'),
        dominique: resolve(import.meta.dirname, 'cards/dominique-pire.html'),
        ernest: resolve(import.meta.dirname, 'cards/ernest-solvay.html'),
        francois: resolve(import.meta.dirname, 'cards/francois-bovesse.html'),
        george: resolve(import.meta.dirname, 'cards/george-simenon.html'),
        joelle: resolve(import.meta.dirname, 'cards/joelle-bonhomme.html'),
        murielle: resolve(import.meta.dirname, 'cards/murielle-sarkany.html'),
        nafissatou: resolve(import.meta.dirname, 'cards/nafissatou-thiam.html'),
        paul: resolve(import.meta.dirname, 'cards/paul-malherbe.html'),
        stilt: resolve(import.meta.dirname, 'cards/stilt-walkers.html'),

      },
    },
  },
});