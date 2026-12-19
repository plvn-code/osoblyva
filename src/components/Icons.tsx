type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconBag = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
);
export const IconMenu = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M3 8h18M3 16h18" /></svg>
);
export const IconClose = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M5 5l14 14M19 5 5 19" /></svg>
);
export const IconArrow = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M4 12h15M14 7l5 5-5 5" /></svg>
);
export const IconBack = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M20 12H5M10 7l-5 5 5 5" /></svg>
);
export const IconPlus = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M12 5v14M5 12h14" /></svg>
);
export const IconMinus = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M5 12h14" /></svg>
);
export const IconCheck = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const IconChevron = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="m6 9 6 6 6-6" /></svg>
);
export const IconSearch = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
);
export const IconPin = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>
);
export const IconPhone = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><path d="M6.5 3.5h3l1.5 4-2 1.3a10.5 10.5 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" /></svg>
);
export const IconClock = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const IconInstagram = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" {...base} aria-hidden><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>
);
export const IconHeart = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
);
