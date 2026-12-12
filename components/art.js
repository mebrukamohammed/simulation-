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

export const AtomArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <circle cx="48" cy="48" r="36" fill="none" stroke="#ffd23f" strokeWidth="3" strokeDasharray="6 8" opacity=".85" />
    <circle cx="48" cy="48" r="22" fill="none" stroke="#93c5fd" strokeWidth="2.5" opacity=".9" />
    <circle cx="40" cy="44" r="8" fill="#ef4444" />
    <circle cx="54" cy="50" r="8" fill="#94a3b8" />
    <circle cx="48" cy="26" r="5" fill="#3b82f6" />
    <circle cx="72" cy="56" r="5" fill="#3b82f6" />
    <Face y={70} ink="#1e293b" />
  </svg>
);

export const MatterArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <rect x="14" y="18" width="68" height="60" rx="14" fill="#2f3566" stroke="#ffd23f" strokeWidth="3" />
    <circle cx="32" cy="40" r="5" fill="#ff7a7a" /><circle cx="48" cy="36" r="5" fill="#93c5fd" />
    <circle cx="64" cy="42" r="5" fill="#ffd23f" /><circle cx="40" cy="56" r="5" fill="#4cd98a" />
    <circle cx="58" cy="58" r="5" fill="#ff8a5c" />
    <Face y={78} ink="#e2e8f0" />
  </svg>
);

export const PhysicsArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <circle cx="30" cy="58" r="14" fill="#ffd23f" stroke="#d49a00" strokeWidth="3" />
    <circle cx="68" cy="38" r="10" fill="#4fb3ff" stroke="#2275c4" strokeWidth="3" />
    <path d="M40 52 L60 42" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <path d="M72 28 l8-10 M78 34 l10-2" stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" />
    <Face x={30} y={60} ink="#3a2a00" />
  </svg>
);

export const GeoArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <circle cx="48" cy="48" r="34" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="3" />
    <path d="M20 48h56 M48 14v68" stroke="#93c5fd" strokeWidth="2" opacity=".7" />
    <path d="M28 36c8-6 18-4 22 4 6 10 18 8 24-2" fill="#4cd98a" opacity=".9" />
    <path d="M24 58c10 4 20 2 28-4 8-6 16-2 20 4" fill="#22c55e" opacity=".75" />
    <Face y={52} ink="#0f172a" />
  </svg>
);

export const EarthArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <circle cx="40" cy="54" r="22" fill="#3b82f6" stroke="#1e40af" strokeWidth="3" />
    <path d="M28 50c6-8 16-6 20 2 4 6-2 12-10 12-8 2-14-4-10-14z" fill="#4cd98a" />
    <circle cx="70" cy="30" r="10" fill="#ffd23f" />
    <circle cx="78" cy="58" r="5" fill="#e2e8f0" opacity=".9" />
    <circle cx="64" cy="70" r="3.5" fill="#cbd5e1" />
    <Face x={40} y={56} ink="#0f172a" />
  </svg>
);

export const SUBJECT_ART = {
  chemistry: FlaskArt,
  physics: PhysicsArt,
  biology: HeartArt,
  geography: GeoArt,
  earth: EarthArt,
};

export const EthiopiaArt = ({ size = 120 }) => (
  <svg {...S} width={size} height={size}>
    <path d="M48 10c10 4 22 8 24 22 2 12-4 18-2 28 2 8 8 12 6 22-2 12-16 18-28 16-14-2-22-14-20-28 2-10-6-16-4-26 2-12 12-18 24-14z" fill="#22c55e" stroke="#166534" strokeWidth="3" />
    <circle cx="50" cy="28" r="4" fill="#ffd23f" />
    <circle cx="46" cy="48" r="4" fill="#f59e0b" />
    <path d="M40 62h16M48 54v16" stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" />
    <Face y={72} ink="#14532d" />
  </svg>
);

export const GAME_ART = {
  lab: FlaskArt,
  atom: AtomArt,
  body: HeartArt,
  ethiopia: EthiopiaArt,
  circuit: PhysicsArt,
};

export const ENGINE_ART = { burn: FlameArt, melt: IceArt, evaporate: SunArt, rust: RustArt };
