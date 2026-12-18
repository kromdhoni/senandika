import { useEffect } from "react";
import type { EntryType } from "../types";

export default function WriteSheet({
  onPick,
  onMemory,
  onClose,
}: {
  onPick: (t: EntryType) => void;
  onMemory: () => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);

  const icon = (d: string) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );

  const options: { label: string; desc: string; art: string; act: () => void }[] = [
    { label: "Surat", desc: "Tuliskan perasaan terdalam", art: "M3 7h18v10H3z M3 7l9 6 9-6", act: () => onPick("LETTER") },
    { label: "Jurnal", desc: "Catat hari-harimu", art: "M6 3h12v18H6z M9 8h6 M9 12h6 M9 16h4", act: () => onPick("JOURNAL") },
    { label: "Puisi", desc: "Rangkai kata yang puitis", art: "M20 4c-6 0-12 4-14 12l-2 4 4-2C16 16 20 10 20 4z M6 18L16 8", act: () => onPick("POEM") },
    { label: "Doa", desc: "Titipkan harapan dan doa", art: "M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-5 3-7 6-11z", act: () => onPick("PRAYER") },
    { label: "Kenangan", desc: "Simpan momen berharga", art: "M3 7h18v12H3z M9 11a1.6 1.6 0 1 0 0 0 M3 17l5-4 4 3 4-4 5 5", act: onMemory },
    { label: "Catatan", desc: "Hal kecil yang berarti", art: "M5 3h14v18H5z M9 8h6 M9 12h6 M9 16h3", act: () => onPick("NOTE") },
  ];

  return (
    <>
      <button className="sheet-overlay" onClick={onClose} aria-label="Tutup pilihan menulis" />
      <div className="sheet p-5 pb-8" role="dialog" aria-modal="true" aria-label="Apa yang ingin kamu tulis?">
        <div className="mx-auto mb-4 h-1 w-12 rounded-full" style={{ background: "var(--line)" }} />
        <h3 className="font-display text-xl">Apa yang ingin kamu tulis?</h3>
        <div className="mt-4 grid gap-2">
          {options.map((o) => (
            <button key={o.label} onClick={o.act} className="sheet-option">
              <span className="sheet-icon">{icon(o.art)}</span>
              <span>
                <span className="block font-semibold">{o.label}</span>
                <span className="block text-xs opacity-60">{o.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
