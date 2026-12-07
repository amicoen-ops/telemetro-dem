// Copia la pagina web (la stessa di GitHub Pages) dentro www/, che Capacitor impacchetta nell'APK.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
mkdirSync('www', { recursive: true });
const v = process.env.VERSION_NAME || 'dev';
writeFileSync('www/index.html', readFileSync('index.html', 'utf8').replace('Versione web', 'Versione app ' + v));
console.log('www/ pronto');
