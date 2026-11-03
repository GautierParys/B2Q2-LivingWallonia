import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        // Tu associes un nom clé à chaque fichier HTML de ton site
        main: resolve(__dirname, 'index.html'),
        blanche: resolve(__dirname, 'cards/blanche-de-namur.html'),
        albert: resolve(__dirname, 'cards/albert-dandoy.html'),
        dominique: resolve(__dirname, 'cards/dominique-pire.html'),
        ernest: resolve(__dirname, 'cards/ernest-solvay.html'),
        francois: resolve(__dirname, 'cards/francois-bovesse.html'),
        george: resolve(__dirname, 'cards/george-simenon.html'),
        joelle: resolve(__dirname, 'cards/joelle-bonhomme.html'),
        murielle: resolve(__dirname, 'cards/murielle-sarkany.html'),
        nafissatou: resolve(__dirname, 'cards/nafissatou-thiam.html'),
        paul: resolve(__dirname, 'cards/paul-malherbe.html'),
        stilt: resolve(__dirname, 'cards/stilt-walkers.html'),

      },
    },
  },
});