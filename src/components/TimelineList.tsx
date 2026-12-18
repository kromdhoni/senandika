import { useMemo, useState } from "react";
import type { Entry } from "../types";
import { TYPE_COVER } from "../lib/constants";
import CalendarView from "./CalendarView";

export default function TimelineList({ entries, onOpen }: { entries: Entry[]; onOpen: (id: string) => void }) {
  const [tab, setTab] = useState<"daftar" | "kalender">("daftar");
  const groups = useMemo(() => {
    const map = new Map<string, Entry[]>();
    for (const e of [...entries].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))) {
      const d = new Date(e.createdAt);
      const key = `${d.toLocaleDateString("id-ID", { month: "long" })} ${d.getFullYear()}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)?.push(e);
    }
    return [...map.entries()];
  }, [entries]);
  if (groups.length === 0) return <p className="mt-4 opacity-70">Belum ada cerita di sini.</p>;
  return (
    <div className="mt-6">
      <div className="tabbar" role="tablist" aria-label="Tampilan timeline">
        <button role="tab" aria-selected={tab === "daftar"} onClick={() => setTab("daftar")}
          className={tab === "daftar" ? "active" : ""}>
          Daftar
        </button>
        <button role="tab" aria-selected={tab === "kalender"} onClick={() => setTab("kalender")}
          className={tab === "kalender" ? "active" : ""}>
          Kalender
        </button>
      </div>
      {tab === "daftar" ? (
      <div className="mt-6 space-y-8">
      {groups.map(([label, list]) => (
        <div key={label}>
          <h3 className="eyebrow">{label}</h3>
          <div className="timeline-rail mt-3 space-y-3 border-l-2 pl-6" style={{ borderColor: "color-mix(in srgb, var(--accent) 55%, transparent)" }}>
            {list.map((e) => (
              <button key={e.id} onClick={() => onOpen(e.id)} className="card card-lift relative flex w-full items-center gap-3 p-4 text-left">
                <span className="timeline-dot" aria-hidden="true" />
                <span className="mono-thumb" style={{ background: TYPE_COVER[e.type] }} aria-hidden="true">
                  {(e.title || "S").charAt(0)}
                </span>
                <span>
                  <span className="font-onest block text-lg font-semibold tracking-[-0.8px]">{e.title || "Tanpa judul"}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
      </div>
      ) : (
        <CalendarView entries={entries} onOpen={onOpen} />
      )}
    </div>
  );
}
