import type { ReactNode } from "react";

/** Tombol ikon persegi dengan label aksesibilitas. */
export function IconBtn({
  label,
  onClick,
  active,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`icon-btn${active ? " active" : ""}`}
    >
      {children}
    </button>
  );
}

/** Ikon gores SVG 18px standar aplikasi. */
export function strokeIcon(d: string) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}