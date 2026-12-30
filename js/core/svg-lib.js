/* =========================================================================
   SVG ASSET LIBRARY (EXACT SPIKELUBE LOGO + 3D PACKAGING VISUALS)
   ========================================================================= */
const SVGLib = {
  spikelubeLogo(withText = true) {
    if (!withText) {
      return `
        <svg viewBox="0 0 220 162" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
          <path d="M 122,12 C 88,8 66,35 72,62 C 78,86 112,92 126,110 C 138,125 135,146 122,158 C 148,142 156,112 142,88 C 128,64 95,58 95,38 C 95,24 108,15 122,12 Z" fill="#0c234b"/>
          <path d="M 76,74 C 74,98 62,118 65,140 C 68,162 88,174 112,166 C 124,162 132,154 136,146 C 124,154 106,156 94,148 C 80,138 78,118 82,98 C 84,88 80,79 76,74 Z" fill="#f6a80e"/>
          <path d="M 99,98 C 110,104 120,114 124,126 C 114,120 104,110 99,98 Z" fill="#f6a80e"/>
        </svg>`;
    }

    return `
      <svg viewBox="0 0 240 205" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
        <g transform="translate(30, 0) scale(0.82)">
          <path d="M 122,12 C 88,8 66,35 72,62 C 78,86 112,92 126,110 C 138,125 135,146 122,158 C 148,142 156,112 142,88 C 128,64 95,58 95,38 C 95,24 108,15 122,12 Z" fill="#0c234b"/>
          <path d="M 76,74 C 74,98 62,118 65,140 C 68,162 88,174 112,166 C 124,162 132,154 136,146 C 124,154 106,156 94,148 C 80,138 78,118 82,98 C 84,88 80,79 76,74 Z" fill="#f6b40e"/>
          <path d="M 99,98 C 110,104 120,114 124,126 C 114,120 104,110 99,98 Z" fill="#f6b40e"/>
        </g>
        <text x="118" y="176" text-anchor="middle" font-family="'Outfit', Arial, sans-serif" font-weight="900" font-size="32" letter-spacing="0.8" fill="#111827">SPIKELUBE</text>
        <text x="211" y="159" font-family="'Outfit', Arial, sans-serif" font-weight="800" font-size="16" fill="#111827">®</text>
        <text x="120" y="194" text-anchor="middle" font-family="'Outfit', Arial, sans-serif" font-weight="700" font-size="10.2" letter-spacing="0.45" fill="#1e293b">LUBRICANTS AND MOTORS CARE</text>
      </svg>`;
  },

  drum3D() {
    return `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <defs>
        <linearGradient id="gDB" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#07152e"/>
          <stop offset="35%" stop-color="#1d448a"/>
          <stop offset="100%" stop-color="#050e1f"/>
        </linearGradient>
        <linearGradient id="gDG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a86804"/>
          <stop offset="35%" stop-color="#ffd566"/>
          <stop offset="100%" stop-color="#855103"/>
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="87" rx="28" ry="7.5" fill="#0c234b" opacity="0.22"/>
      <path d="M 24,22 L 24,80 C 24,86 76,86 76,80 L 76,22 Z" fill="url(#gDB)"/>
      <path d="M 24,42 C 24,47 76,47 76,42 L 76,58 C 76,63 24,63 24,58 Z" fill="url(#gDG)"/>
      <ellipse cx="50" cy="22" rx="26" ry="7.5" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.2"/>
      <ellipse cx="42" cy="21" rx="4" ry="1.8" fill="#f6a80e"/>
      <rect x="33" y="28" width="5" height="50" rx="2.5" fill="#ffffff" opacity="0.18"/>
    </svg>`;
  },

  jerrycan3D() {
    return `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <defs>
        <linearGradient id="gJg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2555a8"/>
          <stop offset="55%" stop-color="#0c234b"/>
          <stop offset="100%" stop-color="#061226"/>
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="88" rx="26" ry="6" fill="#0c234b" opacity="0.2"/>
      <path d="M 26,34 Q 26,24 38,22 L 58,22 Q 74,24 74,36 L 74,78 Q 74,86 64,86 L 36,86 Q 26,86 26,78 Z" fill="url(#gJg)"/>
      <path d="M 52,27 L 64,27 Q 68,27 68,33 L 68,40 Q 68,44 63,44 L 54,44 Q 50,44 50,39 L 50,31 Q 50,27 52,27 Z" fill="#f4f7fb"/>
      <rect x="31" y="13" width="14" height="9" rx="3" fill="#f6a80e"/>
      <rect x="33" y="48" width="34" height="28" rx="5" fill="#ffffff" opacity="0.96"/>
      <rect x="36" y="52" width="28" height="7" rx="2" fill="#f6a80e"/>
      <rect x="36" y="63" width="20" height="3.5" rx="1.5" fill="#0c234b"/>
    </svg>`;
  },

  carton3D(bottleCount = 4) {
    const cols = bottleCount >= 12 ? 4 : bottleCount === 6 ? 3 : 2;
    let bottles = '';
    for (let i = 0; i < cols; i++) {
      const x = 32 + i * (36 / cols);
      const w = Math.max(6, 30 / cols);
      bottles += `<rect x="${x}" y="22" width="${w}" height="18" rx="2" fill="#0c234b"/><rect x="${x + w * 0.25}" y="18" width="${w * 0.5}" height="4" rx="1" fill="#f6a80e"/>`;
    }
    return `<svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-md">
      <ellipse cx="50" cy="88" rx="32" ry="6" fill="#0c234b" opacity="0.18"/>
      <polygon points="50,22 82,36 50,50 18,36" fill="#7c4f21"/>
      ${bottles}
      <polygon points="18,36 50,50 50,84 18,70" fill="#d9a668"/>
      <polygon points="82,36 50,50 50,84 82,70" fill="#b88242"/>
      <polygon points="18,36 50,50 40,56 8,42" fill="#efd09e"/>
      <polygon points="82,36 50,50 60,56 92,42" fill="#cfa064"/>
      <polygon points="25,56 43,64 43,73 25,65" fill="#0c234b" opacity="0.9"/>
    </svg>`;
  },

  oilDrop3D() {
    return `<svg viewBox="0 0 64 64" class="w-full h-full drop-shadow">
      <defs>
        <radialGradient id="gDr" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#f6a80e"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
      </defs>
      <path d="M 32,6 C 32,6 12,28 12,41 C 12,52 21,60 32,60 C 43,60 52,52 52,41 C 52,28 32,6 32,6 Z" fill="url(#gDr)"/>
      <ellipse cx="24" cy="36" rx="4" ry="8" transform="rotate(-18 24 36)" fill="#ffffff" opacity="0.45"/>
    </svg>`;
  },

  byType(t, n = 4) {
    return t === 'drum' ? this.drum3D() : t === 'jerrycan' ? this.jerrycan3D() : this.carton3D(n);
  }
};
