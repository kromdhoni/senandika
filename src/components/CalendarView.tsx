import { useMemo, useState } from "react";
import type { Entry } from "../types";
import { formatDateLong } from "../lib/utils";

export default function CalendarView({ entries, onOpen }: { entries: Entry[]; onOpen: (id: string) => void }) {
  const now = new Date();
  const [cursor, setCursor] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [sel, setSel] = useState<string | null>(null);
  const byDay = useMemo(() => {
    const map = new Map<string, Entry[]>();
    for (const e of entries) {
      const d = new Date(e.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)?.push(e);
    }
    return map;
  }, [entries]);
  const first = new Date(cursor.y, cursor.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(cursor.y, cursor.m + 1, 0).getDate();
  const cells: (string | null)[] = [
    ...Array<string | null>(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => `${cursor.y}-${String(cursor.m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}` as string | null),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const title = first.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  const isCurrent = cursor.y === now.getFullYear() && cursor.m === now.getMonth();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const selEntries = sel ? (byDay.get(sel) ?? []) : [];
  return (
    <div className="card mt-6 p-5">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCursor((c) => (c.m === 0 ? { y: c.y - 1, m: 11 } : { y: c.y, m: c.m - 1 }))}
          className="icon-btn" aria-label="Bulan sebelumnya" title="Bulan sebelumnya">
          ‹
        </button>
        <h3 className="font-display text-xl capitalize">{title}</h3>
        <button
          onClick={() => setCursor((c) => (c.m === 11 ? { y: c.y + 1, m: 0 } : { y: c.y, m: c.m + 1 }))}
          className="icon-btn" aria-label="Bulan berikutnya" title="Bulan berikutnya">
          ›
        </button>
      </div>
      {!isCurrent && (
        <button onClick={() => setCursor({ y: now.getFullYear(), m: now.getMonth() })} className="mt-1 text-xs underline underline-offset-4 opacity-70">
          Kembali ke bulan ini
        </button>
      )}
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs opacity-60">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((key, i) =>
          key ? (
            <button
              key={key}
              onClick={() => setSel(key)}
              aria-label={`${Number(key.slice(8))} ${(byDay.get(key)?.length ?? 0)} tulisan`}
              className="flex aspect-square flex-col items-center justify-center rounded-xl text-sm"
              style={
                sel === key
                  ? { background: "color-mix(in srgb, var(--accent) 22%, transparent)", fontWeight: 700 }
                  : key === todayStr
                    ? { border: "1px solid var(--accent)" }
                    : undefined
              }
            >
              <span>{Number(key.slice(8))}</span>
              {(byDay.get(key)?.length ?? 0) > 0 && (
                <span className="mt-0.5 block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
              )}
            </button>
          ) : (
            <span key={`x${i}`} />
          ),
        )}
      </div>
      {sel && (
        <div className="mt-4 border-t pt-3" style={{ borderColor: "color-mix(in srgb, var(--muted) 25%, transparent)" }}>
          <p className="text-xs uppercase tracking-widest opacity-60">{formatDateLong(`${sel}T00:00:00`)}</p>
          {selEntries.length === 0 ? (
            <p className="mt-1 text-sm opacity-70">Tidak ada tulisan hari itu.</p>
          ) : (
            <div className="mt-2 space-y-2">
              {selEntries.map((e) => (
                <button key={e.id} onClick={() => onOpen(e.id)} className="card card-lift block w-full p-3 text-left">
                  <span className="font-display">{e.title || "Tanpa judul"}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
