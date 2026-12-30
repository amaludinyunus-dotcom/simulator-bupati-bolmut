/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Inline SVG Generator: Emblem, Portraits, Desk Banner & Landing Art
   ===================================================================== */
window.BolmutSim = window.BolmutSim || {};

BolmutSim.Avatars = (function () {
  const SKIN_TONES = [
    { id: "cerah", label: "Kuning Langsat", hex: "#f0c39b", shade: "#d8a47b" },
    { id: "sawo", label: "Sawo Matang", hex: "#d49b6a", shade: "#b87e4d" },
    { id: "gelap", label: "Cokelat Hangat", hex: "#a77049", shade: "#875635" }
  ];

  const STYLES = [
    { id: "pria_peci", label: "Pria · Peci" },
    { id: "pria_rambut", label: "Pria · Resmi" },
    { id: "wanita_hijab", label: "Wanita · Hijab" },
    { id: "wanita_sanggul", label: "Wanita · Resmi" }
  ];

  function getSkin(id) {
    return SKIN_TONES.find((s) => s.id === id) || SKIN_TONES[1];
  }

  /* Stylized Kabupaten Bolaang Mongondow Utara Emblem */
  function emblemSVG(className) {
    return `<svg class="${className || ""}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lambang Simulasi Bolmut">
      <defs>
        <linearGradient id="bmShield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#176e53"/>
          <stop offset="55%" stop-color="#0f4c3a"/>
          <stop offset="100%" stop-color="#0a3528"/>
        </linearGradient>
        <linearGradient id="bmGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7d574"/>
          <stop offset="100%" stop-color="#c98a18"/>
        </linearGradient>
      </defs>
      <!-- Outer shield -->
      <path d="M50 4 L86 16 L86 48 C86 71 69 86 50 96 C31 86 14 71 14 48 L14 16 Z" fill="url(#bmShield)" stroke="url(#bmGold)" stroke-width="4"/>
      <path d="M50 11 L79 21 L79 47 C79 66 65 79 50 88 C35 79 21 66 21 47 L21 21 Z" fill="none" stroke="#f6d57a" stroke-width="1.2" opacity="0.7"/>
      <!-- Star -->
      <polygon points="50,15 53,23 61,23 54.5,27.5 57,35 50,30.5 43,35 45.5,27.5 39,23 47,23" fill="url(#bmGold)"/>
      <!-- Sun & Mountain -->
      <circle cx="50" cy="46" r="10" fill="#f5c64b" opacity="0.9"/>
      <path d="M24 58 Q36 39 50 49 Q64 38 76 58 Z" fill="#2c8f5e"/>
      <path d="M30 58 Q40 46 50 53 Q61 45 72 58 Z" fill="#1e6f46"/>
      <!-- Sea Waves (Laut Sulawesi) -->
      <path d="M22 60 Q32 55 42 60 T62 60 T78 60 L75 70 Q64 79 50 86 Q36 79 25 70 Z" fill="#2a86b5"/>
      <path d="M25 65 Q35 61 45 65 T65 65 T76 65" fill="none" stroke="#bde8fb" stroke-width="2" stroke-linecap="round"/>
      <path d="M30 71 Q40 67 50 71 T70 71" fill="none" stroke="#bde8fb" stroke-width="1.7" stroke-linecap="round"/>
      <!-- Padi & Coconut accents -->
      <path d="M27 52 Q21 40 27 29" fill="none" stroke="#f4cd68" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M73 52 Q79 40 73 29" fill="none" stroke="#f4cd68" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="24" cy="36" r="2.2" fill="#f4cd68"/>
      <circle cx="23" cy="43" r="2.2" fill="#f4cd68"/>
      <circle cx="76" cy="36" r="2.2" fill="#f4cd68"/>
      <circle cx="77" cy="43" r="2.2" fill="#f4cd68"/>
      <!-- Ribbon -->
      <path d="M21 75 Q50 82 79 75 L76 85 Q50 92 24 85 Z" fill="#b83232" stroke="url(#bmGold)" stroke-width="1.5"/>
      <text x="50" y="83.5" text-anchor="middle" font-family="sans-serif" font-size="7.8" font-weight="800" fill="#fff7dc" letter-spacing="1">BOLMUT</text>
    </svg>`;
  }

  /* Avatar Portrait SVG (PDU Bupati / Khaki ASN) */
  function portraitSVG(opts) {
    const cfg = opts || {};
    if (cfg.photoDataUrl) {
      return `<img src="${cfg.photoDataUrl}" alt="Foto karakter"/>`;
    }
    const style = cfg.style || "pria_peci";
    const skin = getSkin(cfg.skinTone);
    const uniform = cfg.uniform || "bupati"; // "bupati" | "asn"
    const glasses = Boolean(cfg.glasses);
    const bgHex = cfg.bg || (uniform === "bupati" ? "#d9ece4" : "#ece8dc");

    const isHijab = style === "wanita_hijab";
    const isPeci = style === "pria_peci";
    const isFemale = style.startsWith("wanita");

    const suitColor = uniform === "bupati" ? "#f9fafb" : "#bfa272";
    const suitShadow = uniform === "bupati" ? "#e1e7ea" : "#a38759";
    const collarAccent = uniform === "bupati" ? "#d99b26" : "#6b5535";
    const hijabColor = uniform === "bupati" ? "#0f4c3a" : "#7c5a37";

    let headBack = "";
    let headTop = "";

    if (isHijab) {
      headBack = `<ellipse cx="50" cy="48" rx="26" ry="30" fill="${hijabColor}"/>
        <path d="M24 54 Q20 82 28 96 L72 96 Q80 82 76 54 Z" fill="${hijabColor}"/>`;
      headTop = `<path d="M28 44 Q50 22 72 44 Q68 25 50 22 Q32 25 28 44 Z" fill="${hijabColor}"/>
        <path d="M29 45 Q50 30 71 45" fill="none" stroke="#f0c75e" stroke-width="1.3" opacity="0.7"/>`;
    } else if (style === "wanita_sanggul") {
      headBack = `<circle cx="50" cy="24" r="10" fill="#231c18"/>
        <ellipse cx="50" cy="41" rx="23" ry="22" fill="#231c18"/>`;
      headTop = `<path d="M27 42 Q38 22 50 25 Q62 22 73 42 Q66 28 50 30 Q34 28 27 42 Z" fill="#231c18"/>`;
    } else if (isPeci) {
      headBack = `<ellipse cx="50" cy="40" rx="21" ry="18" fill="#1e1a18"/>`;
      headTop = `<path d="M29 36 L31 19 Q50 15 69 19 L71 36 Q50 32 29 36 Z" fill="#1d1b1e"/>
        <path d="M30 33 Q50 29 70 33" fill="none" stroke="#d99b26" stroke-width="1.6"/>`;
    } else {
      headBack = `<ellipse cx="50" cy="39" rx="21.5" ry="19" fill="#241e1b"/>`;
      headTop = `<path d="M28 41 Q30 19 52 20 Q72 21 72 41 Q64 28 50 30 Q36 28 28 41 Z" fill="#241e1b"/>`;
    }

    const glassesSVG = glasses
      ? `<g fill="none" stroke="#2c3330" stroke-width="2">
          <rect x="35" y="42" width="12" height="8" rx="3"/>
          <rect x="53" y="42" width="12" height="8" rx="3"/>
          <line x1="47" y1="46" x2="53" y2="46"/>
        </g>`
      : "";

    const shoulderEpaulettes = uniform === "bupati"
      ? `<rect x="19" y="74" width="16" height="5" rx="2" fill="#0f4c3a" stroke="#d99b26" stroke-width="1.2"/>
         <rect x="65" y="74" width="16" height="5" rx="2" fill="#0f4c3a" stroke="#d99b26" stroke-width="1.2"/>
         <circle cx="24" cy="76.5" r="1.3" fill="#f7d574"/>
         <circle cx="30" cy="76.5" r="1.3" fill="#f7d574"/>
         <circle cx="70" cy="76.5" r="1.3" fill="#f7d574"/>
         <circle cx="76" cy="76.5" r="1.3" fill="#f7d574"/>
         <!-- Garuda/Bupati Chest Pin -->
         <circle cx="39" cy="86" r="3.4" fill="#d99b26"/>
         <circle cx="39" cy="86" r="1.7" fill="#fff2c2"/>
         <rect x="56" y="84" width="10" height="3.2" rx="1" fill="#1f2924"/>`
      : `<rect x="37" y="84" width="7" height="3" rx="1" fill="#b83232"/>
         <rect x="57" y="84" width="9" height="3" rx="1" fill="#1f2924"/>`;

    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill="${bgHex}"/>
      <circle cx="50" cy="50" r="46" fill="#ffffff" opacity="0.28"/>
      ${headBack}
      <!-- Shoulders / Uniform -->
      <path d="M14 100 L18 79 Q26 71 42 69 L58 69 Q74 71 82 79 L86 100 Z" fill="${suitColor}" stroke="${suitShadow}" stroke-width="1.5"/>
      ${isHijab ? `<path d="M27 64 Q50 86 73 64 L78 82 Q50 98 22 82 Z" fill="${hijabColor}"/>` : ""}
      <!-- Neck -->
      <rect x="43" y="61" width="14" height="12" rx="5" fill="${skin.shade}"/>
      <!-- Collar -->
      <path d="M40 69 L50 81 L60 69" fill="none" stroke="${suitShadow}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M44 70 L50 79 L56 70" fill="${uniform === "bupati" ? "#0f4c3a" : "#7c6540"}" opacity="0.88"/>
      <circle cx="50" cy="83" r="1.8" fill="${collarAccent}"/>
      <circle cx="50" cy="91" r="1.8" fill="${collarAccent}"/>
      ${shoulderEpaulettes}
      <!-- Ears -->
      ${!isHijab ? `<circle cx="30" cy="48" r="4.5" fill="${skin.shade}"/><circle cx="70" cy="48" r="4.5" fill="${skin.shade}"/>` : ""}
      <!-- Face -->
      <ellipse cx="50" cy="47" rx="19" ry="21" fill="${skin.hex}"/>
      <!-- Eyes -->
      <ellipse cx="41" cy="46" rx="2.3" ry="2.6" fill="#231c18"/>
      <ellipse cx="59" cy="46" rx="2.3" ry="2.6" fill="#231c18"/>
      <circle cx="41.8" cy="45.1" r="0.8" fill="#fff"/>
      <circle cx="59.8" cy="45.1" r="0.8" fill="#fff"/>
      <!-- Eyebrows -->
      <path d="M36 41 Q41 38.5 46 41" fill="none" stroke="#2c221d" stroke-width="2" stroke-linecap="round"/>
      <path d="M54 41 Q59 38.5 64 41" fill="none" stroke="#2c221d" stroke-width="2" stroke-linecap="round"/>
      <!-- Nose -->
      <path d="M50 47 L48.5 53 L51.5 53.5" fill="none" stroke="${skin.shade}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Cheeks -->
      ${isFemale ? `<ellipse cx="37" cy="54" rx="3.8" ry="2" fill="#e57d7d" opacity="0.28"/><ellipse cx="63" cy="54" rx="3.8" ry="2" fill="#e57d7d" opacity="0.28"/>` : ""}
      <!-- Smile -->
      <path d="M43 58 Q50 63.5 57 58" fill="none" stroke="#7c3e32" stroke-width="2" stroke-linecap="round"/>
      ${glassesSVG}
      ${headTop}
    </svg>`;
  }

  /* Illustrated Kantor Bupati Boroko Desk Window Banner */
  function deskBannerSVG() {
    return `<svg viewBox="0 0 640 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyDesk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#87cde8"/>
          <stop offset="65%" stop-color="#d7eff8"/>
          <stop offset="100%" stop-color="#f7ebd0"/>
        </linearGradient>
        <linearGradient id="seaDesk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2e8db8"/>
          <stop offset="100%" stop-color="#1f6991"/>
        </linearGradient>
      </defs>
      <!-- Wall background -->
      <rect width="640" height="160" fill="#ebe3d2"/>
      <!-- Window sky -->
      <rect x="34" y="10" width="480" height="135" fill="url(#skyDesk)"/>
      <!-- Sun glow -->
      <circle cx="96" cy="48" r="24" fill="#ffe085" opacity="0.9"/>
      <!-- Clouds -->
      <path d="M160 40 Q175 26 196 34 Q212 24 226 40 Z" fill="#fff" opacity="0.88"/>
      <path d="M365 34 Q380 22 400 29 Q416 20 432 34 Z" fill="#fff" opacity="0.82"/>
      <!-- Laut Sulawesi Horizon -->
      <rect x="34" y="88" width="480" height="22" fill="url(#seaDesk)"/>
      <path d="M40 96 Q70 93 100 96 T160 96 T220 96 T280 96 T340 96 T400 96 T460 96 T510 96" fill="none" stroke="#9cdaf2" stroke-width="1.3" opacity="0.65"/>
      <!-- Coastal land & lawn -->
      <rect x="34" y="108" width="480" height="38" fill="#6da15c"/>
      <path d="M34 108 Q180 100 320 108 T514 108 L514 114 L34 114 Z" fill="#e6cfa0"/>
      <!-- Coconut Palms -->
      <g>
        <path d="M74 134 Q68 98 80 72" fill="none" stroke="#6c4d2f" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M80 72 Q56 64 46 78 M80 72 Q68 52 58 58 M80 72 Q96 52 108 60 M80 72 Q104 66 112 80" fill="none" stroke="#2c7040" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M462 134 Q468 100 456 76" fill="none" stroke="#6c4d2f" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M456 76 Q434 68 424 82 M456 76 Q446 56 436 62 M456 76 Q474 56 486 64 M456 76 Q480 70 490 82" fill="none" stroke="#2c7040" stroke-width="3.6" stroke-linecap="round"/>
      </g>
      <!-- Kantor Bupati Boroko Building -->
      <g transform="translate(155, 58)">
        <rect x="0" y="34" width="225" height="44" fill="#f9f5eb" stroke="#c8bfa8" stroke-width="1.5"/>
        <!-- Columns -->
        <rect x="18" y="36" width="8" height="40" fill="#e8e0cf"/>
        <rect x="42" y="36" width="8" height="40" fill="#e8e0cf"/>
        <rect x="175" y="36" width="8" height="40" fill="#e8e0cf"/>
        <rect x="199" y="36" width="8" height="40" fill="#e8e0cf"/>
        <!-- Center entrance pediment -->
        <rect x="66" y="28" width="93" height="50" fill="#fdfaf2" stroke="#c8bfa8" stroke-width="1.5"/>
        <polygon points="56,29 112.5,6 169,29" fill="#0f4c3a" stroke="#d99b26" stroke-width="2"/>
        <!-- Roofs -->
        <polygon points="-10,35 66,18 159,18 235,35" fill="#7a3420"/>
        <polygon points="62,19 112.5,-2 163,19" fill="#943f26"/>
        <!-- Windows -->
        <rect x="80" y="42" width="14" height="16" rx="2" fill="#2c6f60"/>
        <rect x="105" y="42" width="15" height="34" rx="2" fill="#4f3320"/>
        <rect x="131" y="42" width="14" height="16" rx="2" fill="#2c6f60"/>
        <rect x="28" y="44" width="10" height="14" rx="1" fill="#2c6f60"/>
        <rect x="187" y="44" width="10" height="14" rx="1" fill="#2c6f60"/>
      </g>
      <!-- Flagpole Merah Putih -->
      <line x1="268" y1="20" x2="268" y2="132" stroke="#f0f0f0" stroke-width="3"/>
      <rect x="269" y="22" width="32" height="10" fill="#cf2c2c"/>
      <rect x="269" y="32" width="32" height="10" fill="#ffffff"/>
      <circle cx="268" cy="19" r="2.8" fill="#d99b26"/>
      <!-- Bushes -->
      <circle cx="132" cy="136" r="18" fill="#2e6f40"/>
      <circle cx="152" cy="140" r="14" fill="#3a854e"/>
      <circle cx="404" cy="138" r="16" fill="#2e6f40"/>
      <circle cx="426" cy="135" r="20" fill="#245d34"/>
      <!-- Window frames -->
      <rect x="34" y="10" width="480" height="135" fill="none" stroke="#fffdf7" stroke-width="10"/>
      <line x1="274" y1="10" x2="274" y2="145" stroke="#fffdf7" stroke-width="8"/>
      <!-- Wall Weekly Mini Calendar on Right -->
      <rect x="530" y="16" width="88" height="52" rx="6" fill="#fffdf8" stroke="#c8bfa8" stroke-width="2"/>
      <rect x="530" y="16" width="88" height="15" rx="5" fill="#0f4c3a"/>
      <text x="574" y="26.5" text-anchor="middle" font-family="sans-serif" font-size="8.2" font-weight="800" fill="#f7d574">BOLMUT</text>
      <rect x="538" y="36" width="12" height="9" rx="2" fill="#d99b26"/>
      <rect x="553" y="36" width="12" height="9" rx="2" fill="#d99b26"/>
      <rect x="568" y="36" width="12" height="9" rx="2" fill="#d99b26"/>
      <rect x="583" y="36" width="12" height="9" rx="2" fill="#d99b26"/>
      <rect x="598" y="36" width="12" height="9" rx="2" fill="#d99b26"/>
      <text x="574" y="59" text-anchor="middle" font-family="sans-serif" font-size="7.4" font-weight="700" fill="#56635c">Boroko · Sulut</text>
    </svg>`;
  }

  /* Full-width Decorative Landing Scenic Backdrop SVG */
  function landingBackdropSVG() {
    return `<svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2c89b8"/>
          <stop offset="50%" stop-color="#7ec7e3"/>
          <stop offset="100%" stop-color="#f6e7c4"/>
        </linearGradient>
        <linearGradient id="lSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e75a3"/>
          <stop offset="100%" stop-color="#369ac4"/>
        </linearGradient>
      </defs>
      <rect width="1440" height="820" fill="url(#lSky)"/>
      <!-- Golden sun -->
      <circle cx="1140" cy="180" r="78" fill="#ffe18c" opacity="0.85"/>
      <circle cx="1140" cy="180" r="110" fill="#fff3c7" opacity="0.28"/>
      <!-- Soft Clouds -->
      <path d="M520 130 Q555 88 615 110 Q660 80 710 120 Q745 100 780 130 Z" fill="#fff" opacity="0.72"/>
      <path d="M900 110 Q940 72 995 92 Q1035 65 1085 110 Z" fill="#fff" opacity="0.65"/>
      <!-- Distant Highlands -->
      <path d="M0 390 Q240 270 490 340 Q760 265 1040 345 Q1250 285 1440 360 L1440 460 L0 460 Z" fill="#6ca074" opacity="0.58"/>
      <!-- Laut Sulawesi -->
      <rect x="0" y="380" width="1440" height="140" fill="url(#lSea)"/>
      <path d="M0 405 Q80 395 160 405 T320 405 T480 405 T640 405 T800 405 T960 405 T1120 405 T1280 405 T1440 405" fill="none" stroke="#b3e6fb" stroke-width="2" opacity="0.45"/>
      <path d="M0 432 Q90 422 180 432 T360 432 T540 432 T720 432 T900 432 T1080 432 T1260 432 T1440 432" fill="none" stroke="#b3e6fb" stroke-width="1.6" opacity="0.35"/>
      <!-- Sailboat (Perahu Nelayan Bolmut) -->
      <g transform="translate(1060, 412)">
        <path d="M0 10 L44 10 L36 18 L6 18 Z" fill="#6b3d24"/>
        <polygon points="18,8 18,-22 36,6" fill="#fffdf5"/>
        <polygon points="16,8 16,-14 6,6" fill="#f6cc68"/>
      </g>
      <!-- Batu Pinagut silhouette rocks -->
      <path d="M1210 470 Q1235 425 1272 440 Q1300 415 1335 470 Z" fill="#5e574e"/>
      <path d="M1315 472 Q1348 438 1390 472 Z" fill="#4d473f"/>
      <!-- Coastal Sand & Land -->
      <path d="M0 465 Q360 442 720 462 T1440 455 L1440 820 L0 820 Z" fill="#e6cfa0"/>
      <path d="M0 488 Q360 466 720 485 T1440 476 L1440 820 L0 820 Z" fill="#5f9c54"/>
      <path d="M0 540 Q360 518 720 535 T1440 520 L1440 820 L0 820 Z" fill="#498344"/>
      <!-- Kantor Bupati Bolmut Illustration (Center Right) -->
      <g transform="translate(760, 325)">
        <!-- Steps -->
        <rect x="40" y="156" width="380" height="14" fill="#dcd4c0"/>
        <!-- Main body -->
        <rect x="10" y="84" width="440" height="74" fill="#faf5ea" stroke="#c8bda5" stroke-width="2"/>
        <!-- Wings roofs -->
        <polygon points="-14,88 120,48 340,48 474,88" fill="#7c3520"/>
        <polygon points="120,52 230,8 340,52" fill="#9a4228"/>
        <!-- Center portico -->
        <rect x="135" y="70" width="190" height="88" fill="#fffdf7" stroke="#c8bda5" stroke-width="2"/>
        <polygon points="120,74 230,28 340,74" fill="#0f4c3a" stroke="#d99b26" stroke-width="3.5"/>
        <!-- Columns -->
        <rect x="155" y="76" width="14" height="80" fill="#ebe3d2"/>
        <rect x="184" y="76" width="14" height="80" fill="#ebe3d2"/>
        <rect x="262" y="76" width="14" height="80" fill="#ebe3d2"/>
        <rect x="291" y="76" width="14" height="80" fill="#ebe3d2"/>
        <rect x="38" y="88" width="12" height="68" fill="#ebe3d2"/>
        <rect x="78" y="88" width="12" height="68" fill="#ebe3d2"/>
        <rect x="370" y="88" width="12" height="68" fill="#ebe3d2"/>
        <rect x="410" y="88" width="12" height="68" fill="#ebe3d2"/>
        <!-- Doors & Windows -->
        <rect x="212" y="102" width="36" height="56" rx="4" fill="#4f3320"/>
        <rect x="56" y="102" width="16" height="28" rx="2" fill="#2c6f60"/>
        <rect x="98" y="102" width="16" height="28" rx="2" fill="#2c6f60"/>
        <rect x="346" y="102" width="16" height="28" rx="2" fill="#2c6f60"/>
        <rect x="388" y="102" width="16" height="28" rx="2" fill="#2c6f60"/>
        <!-- Flagpole -->
        <line x1="230" y1="-22" x2="230" y2="168" stroke="#f3f3f3" stroke-width="4" opacity="0.9"/>
        <rect x="232" y="-18" width="46" height="14" fill="#ce2929"/>
        <rect x="232" y="-4" width="46" height="14" fill="#ffffff"/>
        <circle cx="230" cy="-24" r="4.5" fill="#d99b26"/>
      </g>
      <!-- Left & Right Palm Trees -->
      <g transform="translate(690, 325)">
        <path d="M18 175 Q6 112 22 62" fill="none" stroke="#6c4d2f" stroke-width="8" stroke-linecap="round"/>
        <path d="M22 62 Q-26 48 -46 76 M22 62 Q0 28 -22 36 M22 62 Q52 28 74 40 M22 62 Q68 54 84 82" fill="none" stroke="#246639" stroke-width="7" stroke-linecap="round"/>
      </g>
      <g transform="translate(1235, 315)">
        <path d="M22 185 Q38 118 20 68" fill="none" stroke="#6c4d2f" stroke-width="8.5" stroke-linecap="round"/>
        <path d="M20 68 Q-28 54 -48 82 M20 68 Q-2 32 -24 42 M20 68 Q50 30 74 44 M20 68 Q68 58 84 86" fill="none" stroke="#1f5932" stroke-width="7" stroke-linecap="round"/>
      </g>
      <!-- Foreground Park Bushes -->
      <circle cx="670" cy="520" r="46" fill="#2c6f40"/>
      <circle cx="725" cy="532" r="36" fill="#3a854e"/>
      <circle cx="1290" cy="518" r="50" fill="#28663a"/>
      <circle cx="1350" cy="528" r="38" fill="#1e522e"/>
    </svg>`;
  }

  return {
    SKIN_TONES: SKIN_TONES,
    STYLES: STYLES,
    emblemSVG: emblemSVG,
    portraitSVG: portraitSVG,
    deskBannerSVG: deskBannerSVG,
    landingBackdropSVG: landingBackdropSVG
  };
})();
