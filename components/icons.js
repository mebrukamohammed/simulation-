// Small line icons, drawn in currentColor so they follow the button text.
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const GlobeIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
);
export const VolumeIcon = () => (
  <svg {...base}><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>
);
export const VolumeOffIcon = () => (
  <svg {...base}><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M17 9l5 6M22 9l-5 6" /></svg>
);
export const ResetIcon = () => (
  <svg {...base}><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
);
export const ChemicalIcon = () => (
  <svg {...base} width={40} height={40}><path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3" /><path d="M7.5 15h9" /></svg>
);
export const PhysicalIcon = () => (
  <svg {...base} width={40} height={40}><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M9 9v6M15 9v6" /></svg>
);
export const BackIcon = () => (
  <svg {...base} width={26} height={26} strokeWidth={3.2}><path d="M15 5l-7 7 7 7" /></svg>
);
export const HomeIcon = () => (
  <svg {...base} width={26} height={26} strokeWidth={2.6}><path d="M3 11l9-8 9 8" /><path d="M5 10v10h5v-6h4v6h5V10" /></svg>
);
export const PlayIcon = () => (
  <svg {...base} width={22} height={22} strokeWidth={3}><path d="M8 5l11 7-11 7z" fill="currentColor" /></svg>
);
