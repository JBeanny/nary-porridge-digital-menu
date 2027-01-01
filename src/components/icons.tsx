import type { ReactNode } from "react";

function Stroke({ children, className = "size-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {children}
    </svg>
  );
}

export const SearchIcon = () => <Stroke><circle cx="10" cy="10" r="7" /><path d="m21 21-6-6" /></Stroke>;
export const CloseIcon = () => <Stroke><path d="M18 6 6 18M6 6l12 12" /></Stroke>;
export const PhoneIcon = () => (
  <Stroke><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Stroke>
);

export const TelegramIcon = () => (
  <Stroke><path d="m21 4-3.5 16-6-4.5L21 4 3 11.5l5.5 2.3L10 20l3-3.3" /></Stroke>
);

export const LogoMark = () => (
  <svg viewBox="0 0 40 40" aria-hidden className="size-10 shrink-0 rounded-lg bg-white text-primary">
    <path d="M7 20h26a13 13 0 0 1-8 12H15A13 13 0 0 1 7 20Z" fill="currentColor" />
    <path d="M15 15c-2-2 2-4 0-7M20 15c-2-2 2-4 0-7M25 15c-2-2 2-4 0-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
