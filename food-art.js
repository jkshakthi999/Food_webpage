// ============================================================
// TANDOOR TALES — shared food art
// Real photography is the primary treatment everywhere a
// [data-food-art] slot appears. The original illustrated SVGs
// stay in FOOD_ART below as an automatic fallback if a photo
// ever fails to load, so the layout never breaks.
// ============================================================

const FOOD_PHOTOS = {
  burger: 'images/burger.jpg',
  pizza: 'images/pizza.jpg',
  sandwich: 'images/sandwich.jpg',
  fries: 'images/fries.jpg',
  juice: 'images/juice.jpg',
  grill: 'images/grill.jpg',
  interior: 'images/interior.jpg',
};

const FOOD_ART = {
  burger: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-burger" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <linearGradient id="bun-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8A94A"/><stop offset="100%" stop-color="#C1440E"/>
        </linearGradient>
        <linearGradient id="patty" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5B3420"/><stop offset="100%" stop-color="#2E1A10"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-burger)"/>
      <ellipse cx="200" cy="252" rx="150" ry="14" fill="#000" opacity="0.35"/>
      <path d="M90 172h220a20 20 0 0120 20 40 40 0 01-40 40H110a40 40 0 01-40-40 20 20 0 0120-20z" fill="url(#patty)"/>
      <rect x="86" y="164" width="228" height="14" rx="7" fill="#3E7A4E"/>
      <rect x="94" y="150" width="212" height="16" rx="8" fill="#F3E7D3"/>
      <path d="M78 148c4-40 34-68 122-68s118 28 122 68c2 10-6 16-16 16H94c-10 0-18-6-16-16z" fill="url(#bun-top)"/>
      <circle cx="150" cy="108" r="4" fill="#FBF2E4" opacity="0.8"/>
      <circle cx="200" cy="96" r="4" fill="#FBF2E4" opacity="0.8"/>
      <circle cx="250" cy="108" r="4" fill="#FBF2E4" opacity="0.8"/>
      <circle cx="175" cy="120" r="3.5" fill="#FBF2E4" opacity="0.7"/>
      <circle cx="225" cy="120" r="3.5" fill="#FBF2E4" opacity="0.7"/>
      <rect x="98" y="212" width="204" height="15" rx="7" fill="#E8A94A"/>
    </svg>`,

  pizza: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-pizza" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <radialGradient id="cheese" cx="45%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#F3E7D3"/><stop offset="100%" stop-color="#E8A94A"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-pizza)"/>
      <circle cx="200" cy="164" r="112" fill="#8A5A2E"/>
      <circle cx="200" cy="160" r="100" fill="url(#cheese)"/>
      <circle cx="200" cy="160" r="100" fill="none" stroke="#C1440E" stroke-width="3" stroke-dasharray="2 10" opacity="0.5"/>
      <circle cx="164" cy="126" r="11" fill="#C1440E"/>
      <circle cx="228" cy="140" r="11" fill="#C1440E"/>
      <circle cx="190" cy="196" r="11" fill="#C1440E"/>
      <circle cx="246" cy="188" r="9" fill="#C1440E"/>
      <circle cx="150" cy="182" r="9" fill="#C1440E"/>
      <circle cx="210" cy="120" r="7" fill="#3E7A4E"/>
      <circle cx="176" cy="164" r="6" fill="#3E7A4E"/>
      <circle cx="240" cy="156" r="6" fill="#3E7A4E"/>
      <circle cx="160" cy="210" r="6" fill="#3E7A4E"/>
      <ellipse cx="200" cy="266" rx="112" ry="12" fill="#000" opacity="0.3"/>
    </svg>`,

  sandwich: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-sw" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <linearGradient id="toast" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8A94A"/><stop offset="100%" stop-color="#B8792E"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-sw)"/>
      <ellipse cx="200" cy="250" rx="140" ry="13" fill="#000" opacity="0.32"/>
      <path d="M70 220l130-160 130 160z" fill="url(#toast)"/>
      <rect x="82" y="196" width="236" height="16" fill="#3E7A4E"/>
      <rect x="82" y="212" width="236" height="18" fill="#C1440E"/>
      <rect x="70" y="230" width="260" height="22" rx="4" fill="#F3E7D3"/>
      <line x1="70" y1="220" x2="330" y2="220" stroke="#5B3420" stroke-width="3"/>
      <circle cx="200" cy="60" r="5" fill="#F3E7D3" opacity="0.9"/>
    </svg>`,

  fries: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-fr" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-fr)"/>
      <path d="M130 260l-14-160c-1-8 6-14 14-14s15 6 14 14l10 160z" fill="#E8A94A"/>
      <path d="M170 260l-8-190c0-8 8-14 16-14s16 6 16 14l4 190z" fill="#F3E7D3"/>
      <path d="M210 260l4-200c0-8 8-14 16-14s15 6 14 14l-10 200z" fill="#E8A94A"/>
      <path d="M250 260l14-170c1-8 9-13 17-11s13 10 11 18l-18 163z" fill="#F3E7D3"/>
      <path d="M170 260h60l6 20a10 10 0 01-10 12h-52a10 10 0 01-10-12z" fill="#C1440E"/>
      <circle cx="150" cy="70" r="4" fill="#8A5A2E"/>
      <circle cx="230" cy="60" r="4" fill="#8A5A2E"/>
      <circle cx="270" cy="100" r="4" fill="#8A5A2E"/>
      <ellipse cx="200" cy="278" rx="120" ry="10" fill="#000" opacity="0.3"/>
    </svg>`,

  juice: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-jc" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <linearGradient id="juice-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8A94A"/><stop offset="100%" stop-color="#C1440E"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-jc)"/>
      <ellipse cx="200" cy="258" rx="80" ry="10" fill="#000" opacity="0.3"/>
      <path d="M150 90h100l-14 150a14 14 0 01-14 12h-44a14 14 0 01-14-12z" fill="#F3E7D3" opacity="0.18"/>
      <path d="M156 130h88l-10 108a12 12 0 01-12 11h-44a12 12 0 01-12-11z" fill="url(#juice-fill)"/>
      <rect x="150" y="90" width="100" height="18" rx="4" fill="#F3E7D3" opacity="0.35"/>
      <rect x="192" y="60" width="16" height="30" rx="6" fill="#3E7A4E"/>
      <path d="M198 60c0-14-14-18-10-30" stroke="#3E7A4E" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`,

  grill: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-grill" cx="50%" cy="60%" r="80%">
          <stop offset="0%" stop-color="#C1440E"/><stop offset="45%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-grill)"/>
      <g opacity="0.9">
        <rect x="60" y="150" width="280" height="14" rx="6" fill="#241611"/>
        <rect x="60" y="176" width="280" height="14" rx="6" fill="#241611"/>
        <rect x="60" y="202" width="280" height="14" rx="6" fill="#241611"/>
      </g>
      <g opacity="0.85">
        <path d="M110 240c-6-20 8-28 4-46 14 8 18 22 12 34 10-4 14-14 12-24 12 12 14 32 2 44-10 10-24 8-30-8z" fill="#E8601F"/>
        <path d="M200 250c-7-22 9-30 4-50 16 9 20 24 13 37 11-4 16-15 13-26 13 13 16 35 2 48-11 11-27 9-32-9z" fill="#E8A94A"/>
        <path d="M280 236c-5-18 7-25 3-41 12 7 16 20 10 31 9-4 13-13 11-22 11 12 13 30 2 41-9 9-22 8-26-9z" fill="#C1440E"/>
      </g>
    </svg>`,

  interior: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-int" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2E1F16"/><stop offset="100%" stop-color="#17110D"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-int)"/>
      <circle cx="80" cy="70" r="26" fill="#E8A94A" opacity="0.85"/>
      <circle cx="220" cy="50" r="18" fill="#E8A94A" opacity="0.6"/>
      <circle cx="330" cy="90" r="22" fill="#E8A94A" opacity="0.7"/>
      <rect x="40" y="180" width="320" height="6" fill="#C9A34E" opacity="0.5"/>
      <rect x="70" y="186" width="10" height="70" fill="#5B3420"/>
      <rect x="320" y="186" width="10" height="70" fill="#5B3420"/>
      <ellipse cx="200" cy="230" rx="150" ry="46" fill="#241611"/>
      <circle cx="150" cy="220" r="16" fill="#C1440E" opacity="0.8"/>
      <circle cx="200" cy="212" r="20" fill="#E8A94A" opacity="0.85"/>
      <circle cx="255" cy="222" r="14" fill="#3E7A4E" opacity="0.8"/>
    </svg>`,

  donut: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-donut" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <linearGradient id="glaze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8607A"/><stop offset="100%" stop-color="#C1440E"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-donut)"/>
      <ellipse cx="200" cy="258" rx="110" ry="12" fill="#000" opacity="0.3"/>
      <circle cx="200" cy="150" r="95" fill="#B8792E"/>
      <circle cx="200" cy="150" r="95" fill="url(#glaze)" opacity="0.94"/>
      <circle cx="200" cy="150" r="34" fill="url(#bg-donut)"/>
      <path d="M120 100c10-20 30-10 22 8-15 8-30-2-22-8z" fill="#F3E7D3" opacity="0.5"/>
      <circle cx="150" cy="92" r="6" fill="#3E7A4E"/>
      <circle cx="245" cy="88" r="6" fill="#F3E7D3"/>
      <circle cx="272" cy="140" r="6" fill="#E8A94A"/>
      <circle cx="170" cy="205" r="6" fill="#3E7A4E"/>
      <circle cx="235" cy="200" r="6" fill="#F3E7D3"/>
      <circle cx="130" cy="165" r="6" fill="#E8A94A"/>
      <circle cx="205" cy="70" r="6" fill="#C1440E"/>
    </svg>`,

  wrap: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-wrap" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <linearGradient id="tortilla" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F3E7D3"/><stop offset="100%" stop-color="#E8A94A"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-wrap)"/>
      <ellipse cx="200" cy="252" rx="130" ry="13" fill="#000" opacity="0.32"/>
      <path d="M110 90c30-24 150-24 180 0 14 12 14 130-8 150-16 14-148 14-164 0-22-20-22-138-8-150z" fill="url(#tortilla)"/>
      <circle cx="170" cy="140" r="14" fill="#3E7A4E"/>
      <circle cx="220" cy="130" r="12" fill="#C1440E"/>
      <circle cx="195" cy="175" r="13" fill="#E8A94A"/>
      <circle cx="240" cy="175" r="10" fill="#5B3420"/>
      <circle cx="160" cy="185" r="9" fill="#F3E7D3"/>
      <path d="M110 220c40 18 140 18 180 0" stroke="#8A5A2E" stroke-width="4" fill="none" opacity="0.5"/>
      <path d="M96 230l30-4 4 30z" fill="#F3E7D3" opacity="0.85"/>
    </svg>`,

  cookie: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-cookie" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <radialGradient id="dough" cx="45%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#E8A94A"/><stop offset="100%" stop-color="#B8792E"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-cookie)"/>
      <ellipse cx="200" cy="256" rx="104" ry="11" fill="#000" opacity="0.3"/>
      <circle cx="200" cy="152" r="98" fill="url(#dough)"/>
      <circle cx="160" cy="115" r="12" fill="#3A2013"/>
      <circle cx="225" cy="105" r="10" fill="#3A2013"/>
      <circle cx="250" cy="155" r="11" fill="#3A2013"/>
      <circle cx="150" cy="170" r="9" fill="#3A2013"/>
      <circle cx="200" cy="195" r="12" fill="#3A2013"/>
      <circle cx="235" cy="200" r="8" fill="#3A2013"/>
      <circle cx="170" cy="215" r="7" fill="#3A2013"/>
    </svg>`,

  shake: `
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg-shake" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#3A2013"/><stop offset="100%" stop-color="#17110D"/>
        </radialGradient>
        <linearGradient id="shake-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8A94A"/><stop offset="100%" stop-color="#B8792E"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-shake)"/>
      <ellipse cx="200" cy="260" rx="82" ry="10" fill="#000" opacity="0.3"/>
      <path d="M146 96h108l-16 156a14 14 0 01-14 12h-48a14 14 0 01-14-12z" fill="url(#shake-fill)"/>
      <path d="M136 96h128l6 26H130z" fill="#F3E7D3"/>
      <path d="M150 96c10-24 30-38 50-38s40 14 50 38" stroke="#F3E7D3" stroke-width="10" fill="none" stroke-linecap="round"/>
      <rect x="192" y="40" width="14" height="34" rx="6" fill="#C1440E" transform="rotate(8 199 57)"/>
      <circle cx="170" cy="80" r="6" fill="#F3E7D3"/>
      <circle cx="228" cy="80" r="6" fill="#F3E7D3"/>
    </svg>`,
};

// Injects a real photo (with an illustrated-SVG fallback) into
// any element with [data-food-art="key"]. Media is painted into a
// dedicated .food-art-media layer rather than el.innerHTML, so
// overlays already inside the slot (price tags, grain, favourite
// buttons — see order.js) are preserved instead of wiped out.
function paintFoodArt(root = document) {
  root.querySelectorAll('[data-food-art]').forEach((el) => {
    const key = el.getAttribute('data-food-art');
    const src = FOOD_PHOTOS[key];
    let media = el.querySelector(':scope > .food-art-media');
    if (!media) {
      media = document.createElement('div');
      media.className = 'food-art-media';
      el.insertBefore(media, el.firstChild);
    }
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = el.getAttribute('data-food-alt') || key;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        if (FOOD_ART[key]) media.innerHTML = FOOD_ART[key];
      }, { once: true });
      media.innerHTML = '';
      media.appendChild(img);
    } else if (FOOD_ART[key]) {
      media.innerHTML = FOOD_ART[key];
    }
  });
}
document.addEventListener('DOMContentLoaded', () => paintFoodArt());
