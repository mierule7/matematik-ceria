// Sang Kancil vs Buaya tug-of-war scene (SVG string, no DOM needed).
import { TUG_LIMIT } from '../lib/tug.js';
export const STEP_PX = 26;

export function tugSvg(pos) {
  const dx = -pos * STEP_PX, L = 200 - TUG_LIMIT * STEP_PX, Rr = 200 + TUG_LIMIT * STEP_PX;
  return `<svg class="scene" viewBox="0 0 400 170" role="img" aria-label="Tarik Tambang: Sang Kancil lawan Buaya">
<defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f4"/><stop offset="1" stop-color="#d9f2ff"/></linearGradient></defs>
<rect width="400" height="170" fill="url(#sky2)"/>
<ellipse cx="80" cy="30" rx="34" ry="9" fill="#fff" opacity=".85"/><ellipse cx="320" cy="46" rx="28" ry="7" fill="#fff" opacity=".85"/>
<rect y="108" width="400" height="62" fill="#3d9a52"/><rect y="108" width="400" height="6" fill="#2f7d42"/>
<line x1="${L}" y1="70" x2="${L}" y2="140" stroke="#1f9d55" stroke-width="4"/><text x="${L}" y="64" text-anchor="middle" font-size="15">🏁</text>
<line x1="${Rr}" y1="70" x2="${Rr}" y2="140" stroke="#d23b2e" stroke-width="4"/><text x="${Rr}" y="64" text-anchor="middle" font-size="15">🏁</text>
<line x1="200" y1="92" x2="200" y2="140" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>
<line x1="46" y1="100" x2="354" y2="100" stroke="#8d5a2b" stroke-width="5" stroke-linecap="round"/>
<g font-size="30"><text x="8" y="112">🦌</text><text x="34" y="112">🦌</text></g>
<g id="rv" class="rv" font-size="30"><text x="332" y="112">🐊</text><text x="358" y="112">🐊</text></g>
<g id="rib" class="rib" data-pos="${pos}" transform="translate(${dx} 0)"><rect x="197" y="84" width="6" height="32" rx="2" fill="#d62828"/><polygon points="203,84 219,90 203,96" fill="#ffb703"/></g>
<text x="8" y="150" font-size="11" font-weight="700" fill="#fff">Sang Kancil</text>
<text x="392" y="150" font-size="11" font-weight="700" fill="#fff" text-anchor="end">Buaya</text>
</svg>`;
}
