// lib/organSvgs.js
const svgToDataUrl = svg =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

// Fixed human torso & head silhouette (viewBox 0 0 300 500) with subtle dashed organ slots
export const BODY_RAW_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 500" width="300" height="500">
  <!-- Outer body silhouette -->
  <path d="M150 18
           C124 18 106 36 106 62
           C106 82 118 96 130 103
           L130 124
           C94 130 62 146 52 178
           L34 252
           C31 264 46 270 52 258
           L72 192
           L78 310
           L74 482
           L134 482
           L142 356
           L158 356
           L166 482
           L226 482
           L222 310
           L228 192
           L248 258
           C254 270 269 264 266 252
           L248 178
           C238 146 206 130 170 124
           L170 103
           C182 96 194 82 194 62
           C194 36 176 18 150 18 Z"
        fill="#f3d2b3" stroke="#c5946b" stroke-width="3" stroke-linejoin="round"/>

  <!-- Subtle facial cues -->
  <path d="M132 56 Q138 52 144 56 M156 56 Q162 52 168 56" fill="none" stroke="#8d5d3c" stroke-width="2" stroke-linecap="round"/>
  <path d="M150 58 L148 72 L153 74" fill="none" stroke="#b07b54" stroke-width="2" stroke-linecap="round"/>
  <path d="M141 84 Q150 90 159 84" fill="none" stroke="#9e6344" stroke-width="2" stroke-linecap="round"/>

  <!-- Inner dark cavity for torso & skull -->
  <path d="M150 26
           C130 26 116 40 116 58
           C116 70 126 74 150 74
           C174 74 184 70 184 58
           C184 40 170 26 150 26 Z"
        fill="#3a2a24" opacity="0.22"/>
  <path d="M142 104 L158 104 L158 142
           C192 146 212 166 212 204
           L210 326
           C210 356 182 374 150 374
           C118 374 90 356 90 326
           L88 204
           C88 166 108 146 142 142 Z"
        fill="#3a2a24" opacity="0.22"/>

  <!-- Empty dashed slots guiding where organs go -->
  <ellipse cx="150" cy="48" rx="30" ry="20" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <rect x="143" y="102" width="14" height="44" rx="5" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <ellipse cx="150" cy="184" rx="52" ry="34" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="156" cy="192" r="18" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <ellipse cx="132" cy="236" rx="34" ry="18" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <ellipse cx="170" cy="244" rx="24" ry="18" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <ellipse cx="150" cy="276" rx="36" ry="16" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <rect x="104" y="290" width="92" height="68" rx="22" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
</svg>
`;

export const ORGAN_RAW_SVGS = {
  brain: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" width="120" height="80">
      <path d="M24 52 C14 48 14 30 26 24 C28 12 46 8 60 12 C74 8 92 12 94 24 C106 30 106 48 96 52 C92 64 72 66 60 60 C48 66 28 64 24 52 Z"
            fill="#f4a3a8" stroke="#b85d66" stroke-width="3" stroke-linejoin="round"/>
      <path d="M60 12 L60 60 M32 30 Q44 26 52 34 M88 30 Q76 26 68 34 M28 46 Q42 42 54 48 M92 46 Q78 42 66 48"
            fill="none" stroke="#b85d66" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
  trachea: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100" width="60" height="100">
      <rect x="22" y="8" width="16" height="66" rx="6" fill="#f2b5a7" stroke="#b86b5c" stroke-width="2.5"/>
      <path d="M24 18 H36 M24 28 H36 M24 38 H36 M24 48 H36 M24 58 H36" stroke="#b86b5c" stroke-width="2" stroke-linecap="round"/>
      <path d="M26 72 L14 88 M34 72 L46 88" stroke="#b86b5c" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,
  lungs: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110" width="160" height="110">
      <path d="M72 16 C44 18 22 48 20 86 C20 96 36 100 54 96 C66 92 72 82 72 68 Z"
            fill="#e86f78" stroke="#a63a44" stroke-width="3" stroke-linejoin="round"/>
      <path d="M88 16 C116 18 138 48 140 86 C140 96 124 100 106 96 C94 92 88 82 88 68 Z"
            fill="#e86f78" stroke="#a63a44" stroke-width="3" stroke-linejoin="round"/>
      <path d="M58 44 L42 62 M54 58 L38 78 M102 44 L118 62 M106 58 L122 78"
            fill="none" stroke="#f7b2b7" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,
  heart: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="90" height="90">
      <path d="M45 76 C22 60 16 42 22 28 C28 18 40 20 45 30 C50 20 62 18 68 28 C74 42 68 60 45 76 Z"
            fill="#d93848" stroke="#851924" stroke-width="3" stroke-linejoin="round"/>
      <path d="M38 22 V10 H46 V24 M52 22 L58 12" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
      <path d="M45 24 C45 12 56 12 56 22" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,
  liver: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 80" width="130" height="80">
      <path d="M18 32 C22 14 68 12 112 20 C116 32 96 42 74 46 C52 50 38 66 22 62 C14 58 14 44 18 32 Z"
            fill="#9e3b33" stroke="#611e19" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="64" cy="48" rx="8" ry="5" fill="#4d9e45" stroke="#296124" stroke-width="1.5"/>
    </svg>
  `,
  stomach: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 90" width="100" height="90">
      <path d="M38 14 C38 26 24 32 22 50 C20 68 38 78 58 74 C76 70 84 52 76 36 C70 24 54 24 48 14 Z"
            fill="#f29f94" stroke="#b0564a" stroke-width="3" stroke-linejoin="round"/>
    </svg>
  `,
  kidneys: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 80" width="130" height="80">
      <path d="M38 18 C20 18 14 34 18 48 C22 60 36 62 42 52 C46 44 40 40 40 36 C40 32 46 28 42 20 Z"
            fill="#b83b3b" stroke="#6e1c1c" stroke-width="2.5"/>
      <path d="M92 18 C110 18 116 34 112 48 C108 60 94 62 88 52 C84 44 90 40 90 36 C90 32 84 28 88 20 Z"
            fill="#b83b3b" stroke="#6e1c1c" stroke-width="2.5"/>
      <path d="M42 42 Q56 54 60 72 M88 42 Q74 54 70 72" fill="none" stroke="#eab308" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,
  small_intestine: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
      <path d="M32 22 H84 C92 22 92 34 82 34 H36 C26 34 26 46 36 46 H84 C92 46 92 58 82 58 H38 C28 58 30 70 42 70 H76"
            fill="none" stroke="#e88d96" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 22 H84 C92 22 92 34 82 34 H36 C26 34 26 46 36 46 H84 C92 46 92 58 82 58 H38 C28 58 30 70 42 70 H76"
            fill="none" stroke="#b3545e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  large_intestine: `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 120" width="150" height="120">
      <path d="M32 94 V34 C32 24 44 22 54 24 H96 C106 22 118 24 118 34 V86 C118 96 104 98 92 96 H78 V110"
            fill="none" stroke="#d9737d" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 94 V34 C32 24 44 22 54 24 H96 C106 22 118 24 118 34 V86 C118 96 104 98 92 96 H78 V110"
            fill="none" stroke="#963d46" stroke-width="2.5" stroke-dasharray="10 8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `
};

export const BODY_SVG_URL = svgToDataUrl(BODY_RAW_SVG);

// Coordinates normalized to the 300x500 body canvas so snapping aligns accurately
export const ORGANS = [
  {
    id: "brain",
    label: { en: "Brain", am: "አንጎል", om: "Sammuu" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.brain),
    widthPct: 22,
    zIndex: 12,
    target: { x: 0.50, y: 0.096, r: 0.075 }
  },
  {
    id: "trachea",
    label: { en: "Windpipe", am: "ጉሮሮ", om: "Ujummoo qilleensaa" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.trachea),
    widthPct: 12,
    zIndex: 11,
    target: { x: 0.50, y: 0.25, r: 0.065 }
  },
  {
    id: "lungs",
    label: { en: "Lungs", am: "ሳንባ", om: "Somba" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.lungs),
    widthPct: 38,
    zIndex: 12,
    target: { x: 0.50, y: 0.368, r: 0.09 }
  },
  {
    id: "heart",
    label: { en: "Heart", am: "ልብ", om: "Onnee" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.heart),
    widthPct: 17,
    zIndex: 15,
    target: { x: 0.52, y: 0.384, r: 0.065 }
  },
  {
    id: "liver",
    label: { en: "Liver", am: "ጉበት", om: "Tiruu" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.liver),
    widthPct: 27,
    zIndex: 14,
    target: { x: 0.44, y: 0.472, r: 0.075 }
  },
  {
    id: "stomach",
    label: { en: "Stomach", am: "ጨጓራ", om: "Garaacha" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.stomach),
    widthPct: 21,
    zIndex: 13,
    target: { x: 0.566, y: 0.488, r: 0.075 }
  },
  {
    id: "kidneys",
    label: { en: "Kidneys", am: "ኩላሊት", om: "Kale" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.kidneys),
    widthPct: 27,
    zIndex: 12,
    target: { x: 0.50, y: 0.552, r: 0.075 }
  },
  {
    id: "large_intestine",
    label: { en: "Large intestine", am: "ትልቁ አንጀት", om: "Mar'ummaa guddaa" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.large_intestine),
    widthPct: 35,
    zIndex: 13,
    target: { x: 0.50, y: 0.648, r: 0.09 }
  },
  {
    id: "small_intestine",
    label: { en: "Small intestine", am: "ትንሹ አንጀት", om: "Mar'ummaa xiqqa" },
    img: svgToDataUrl(ORGAN_RAW_SVGS.small_intestine),
    widthPct: 26,
    zIndex: 14,
    target: { x: 0.50, y: 0.648, r: 0.075 }
  }
];