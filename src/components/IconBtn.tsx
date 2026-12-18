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