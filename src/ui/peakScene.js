// Original Mount Kinabalu illustration as an SVG string (no DOM needed).
import { WAY, CAMPS, PEAK_STEPS, positionAt } from '../lib/peak.js';

export function sceneSvg(steps) {
  const a = positionAt(steps), top = WAY[WAY.length - 1], base = WAY[0];
  const camps = CAMPS.map((s) => { const p = positionAt(s);
    return `<polygon class="camp${steps >= s ? ' on' : ''}" fill="${steps >= s ? '#ffb703' : '#c98b2b'}" points="${p.x - 9},${p.y + 7} ${p.x},${p.y - 9} ${p.x + 9},${p.y + 7}"/>`; }).join('');
  return `<svg class="scene" viewBox="0 0 400 260" role="img" aria-label="Gunung Kinabalu: ${steps} / ${PEAK_STEPS}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff9d5c"/></linearGradient></defs>
<rect width="400" height="260" fill="url(#sky)"/>
<circle cx="330" cy="120" r="46" fill="#ffe7a3" opacity=".85"/>
<ellipse cx="70" cy="58" rx="34" ry="9" fill="#fff" opacity=".7"/><ellipse cx="338" cy="36" rx="28" ry="7" fill="#fff" opacity=".7"/>
<polygon points="0,260 0,200 70,160 140,200 210,170 300,205 400,175 400,260" fill="#2d6a4f" opacity=".75"/>
<polygon points="0,260 60,190 110,150 150,90 175,60 190,40 205,52 215,35 232,62 255,85 290,130 340,180 400,260" fill="#3a7f73"/>
<polygon points="215,35 232,62 255,85 290,130 340,180 400,260 250,260 235,150" fill="#2b6358"/>
<polygon points="150,90 175,60 190,40 205,52 215,35 232,62 255,85 232,78 218,90 205,75 188,88 168,80" fill="#f4f8f8"/>
<polygon points="0,260 0,238 90,226 190,244 300,230 400,240 400,260" fill="#1f7a4f"/>
<g fill="#14532d"><polygon points="18,250 30,222 42,250"/><polygon points="36,252 46,230 56,252"/><polygon points="350,252 362,224 374,252"/><polygon points="368,252 378,232 388,252"/></g>
<polyline points="${WAY.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>
${camps}
<polygon class="camp on" fill="#ffb703" points="${base[0] - 13},${base[1] + 9} ${base[0]},${base[1] - 13} ${base[0] + 13},${base[1] + 9}"/>
<line x1="${top[0] + 2}" y1="${top[1] - 24}" x2="${top[0] + 2}" y2="${top[1]}" stroke="#5b3a1e" stroke-width="2.5"/>
<polygon points="${top[0] + 2},${top[1] - 24} ${top[0] + 24},${top[1] - 17} ${top[0] + 2},${top[1] - 10}" fill="#d62828"/>
<text x="${top[0] + 28}" y="${top[1] - 12}" font-size="11" font-weight="700" fill="#fff">80%</text>
<g id="av" class="av" data-x="${a.x}" data-y="${a.y}" transform="translate(${a.x} ${a.y})"><g class="face"><circle r="14" fill="#fff" stroke="#c8372d" stroke-width="3"/><text y="6" text-anchor="middle" font-size="17">🧗</text></g></g>
</svg>`;
}
