/* Packt alle gezeichneten Trainer-Symbole (icons/symbol-….svg) in eine Datei: symbole.js.
   So stehen sie auf den Fach-Seiten im Portal sofort da, statt einzeln nachgeladen zu werden (31.12.2026).
   Nach jedem neuen oder geänderten Symbol laufen lassen:   node werkzeuge/symbole-buendeln.mjs
   und in index.html bei symbole.js?v=… die Zahl erhöhen. Vergessen? Dann nimmt das Portal für ein neues Symbol einfach die einzelne Datei. */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const wurzel = join(dirname(fileURLToPath(import.meta.url)), '..');
const dateien = readdirSync(join(wurzel, 'icons')).filter(d => /^symbol-[\w-]+\.svg$/.test(d)).sort();
const zeilen = dateien.map(d => {
  const svg = readFileSync(join(wurzel, 'icons', d), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/\s*\n\s*/g, ' ').trim();
  return `  ${JSON.stringify(d.slice(7, -4))}: ${JSON.stringify(svg)}`;
});
writeFileSync(join(wurzel, 'symbole.js'), `/* Von werkzeuge/symbole-buendeln.mjs gemacht – nicht von Hand ändern, sondern icons/symbol-….svg. */\nwindow.LP_SYMBOLE = {\n${zeilen.join(',\n')}\n};\n`);
console.log(dateien.length + ' Symbole in symbole.js');
