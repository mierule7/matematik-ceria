// Post-build safety check: the app must be fully offline-capable and locked down.
import fs from 'node:fs';
const html = fs.readFileSync('dist/index.html', 'utf8');
if (!html.includes('Content-Security-Policy')) throw new Error('CSP missing in dist/index.html');
if (/(src|href)=["']https?:/.test(html)) throw new Error('External resource found in dist/index.html');
if (/\sstyle=["']/.test(html)) throw new Error('Inline style attribute would violate the CSP');
const sizeKB = Math.round(fs.readdirSync('dist/assets').reduce((n, f) => n + fs.statSync('dist/assets/' + f).size, 0) / 1024);
console.log(`Web checks passed (assets ${sizeKB} KB)`);
