// Friendly drawn pictures for the menus. Each one fills a 96 x 96 box.
const S = { viewBox: "0 0 96 96", "aria-hidden": true, focusable: false };
const Face = ({ x = 48, y = 60, ink = "#2a1a0a" }) => (
  <g fill={ink} stroke={ink} strokeLinecap="round">
    <circle cx={x - 9} cy={y} r="3" stroke="none" />
    <circle cx={x + 9} cy={y} r="3" stroke="none" />
    <path d={`M${x - 5} ${y + 7}q5 5 10 0`} fill="none" strokeWidth="2.6" />
  </g>
);

export const FlameArt = ({ size = 96 }) => (
  <svg {...S} width={size} height={size}>
    <path d="M48 6c7 20 28 28 28 52a28 28 0 0 1-56 0c0-14 9-22 15-32 4 8 8 10 13-20z" fill="#ff7a2f" />
    <path d="M48 38c6 10 15 15 15 28a15 15 0 0 1-30 0c0-9 6-13 9-20 3 4 4 6 6-8z" fill="#ffd23f" />
    <Face y={64} />
  </svg>
);

export const IceArt = ({ size = 96 }) => (
  <svg {...S} width={size} height={size}>
    <rect x="16" y="20" width="64" height="64" rx="16" fill="#9fe0ff" stroke="#4fb3f0" strokeWidth="4" />
    <path d="M28 34v14" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".85" />
    <Face y={60} ink="#17476b" />
  </svg>
);

export const SunArt = ({ size = 96 }) => (
  <svg {...S} width={size} height={size}>
    <g stroke="#ffb300" strokeWidth="5" strokeLinecap="round">
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
        const a = (i * Math.PI) / 4;
        return <path key={i} d={`M${62 + Math.cos(a) * 20} ${32 + Math.sin(a) * 20}L${62 + Math.cos(a) * 27} ${32 + Math.sin(a) * 27}`} />;
      })}
    </g>
    <circle cx="62" cy="32" r="15" fill="#ffd23f" />
    <path d="M24 84a15 15 0 0 1 2-30 22 22 0 0 1 42 5 13 13 0 0 1 0 25z" fill="#fff" />
    <Face x={46} y={70} ink="#35506b" />
  </svg>
);

export const RustArt = ({ size = 96 }) => (
  <svg {...S} width={size} height={size}>
    <rect x="10" y="42" width="76" height="30" rx="12" fill="#a8b0c2" />
    <circle cx="68" cy="52" r="6" fill="#c2652a" /><circle cx="78" cy="62" r="4" fill="#a04a1c" /><circle cx="22" cy="63" r="4" fill="#c2652a" />
    <path d="M48 6c6 9 11 14 11 20a11 11 0 0 1-22 0c0-6 5-11 11-20z" fill="#5ab8ff" />
    <Face y={57} ink="#2d3548" />
  </svg>
);

export const FlaskArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <circle cx="68" cy="14" r="5" fill="#fff" opacity=".7" /><circle cx="58" cy="22" r="3.5" fill="#fff" opacity=".5" />
    <path d="M36 6h24v6h-4v22l22 40a8 8 0 0 1-7 12H25a8 8 0 0 1-7-12l22-40V12h-4z" fill="#eaf6ff" stroke="#bfe0f5" strokeWidth="3" strokeLinejoin="round" />
    <path d="M30 62h36l12 22a6 6 0 0 1-5 9H23a6 6 0 0 1-5-9z" fill="#b388ff" />
    <circle cx="42" cy="72" r="4" fill="#fff" opacity=".7" /><circle cx="56" cy="80" r="3" fill="#fff" opacity=".7" />
    <Face y={78} ink="#3b2470" />
  </svg>
);

export const HeartArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <path d="M48 86C14 62 6 46 6 32 6 20 15 11 27 11c9 0 16 5 21 13 5-8 12-13 21-13 12 0 21 9 21 21 0 14-8 30-42 54z" fill="#ff5d7a" />
    <ellipse cx="28" cy="29" rx="9" ry="5" fill="#fff" opacity=".45" transform="rotate(-30 28 29)" />
    <Face y={52} ink="#5a1020" />
  </svg>
);

export const ENGINE_ART = { burn: FlameArt, melt: IceArt, evaporate: SunArt, rust: RustArt };
