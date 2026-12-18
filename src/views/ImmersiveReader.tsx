import type { Entry } from "../types";
import { IconBtn } from "../components/IconBtn";
import { strokeIcon } from "../components/strokeIcon";
import QuoteCardModal from "../components/QuoteCard";
import ReadingProgress from "../components/ReadingProgress";
import SharePanel from "../components/SharePanel";

export default function ImmersiveReader({ theme, setImmersive, changeFontScale, active, proseStyle, entryUrl, setQuoteFor, speakingId, speak, openEntry, newerEntry, olderEntry, quoteFor }: {
  theme: "light" | "dark";
  setImmersive: (v: boolean) => void;
  changeFontScale: (d: number) => void;
  active: Entry;
  proseStyle: { fontSize: string };
  entryUrl: (id: string) => string;
  setQuoteFor: (e: Entry | null) => void;
  speakingId: string | null;
  speak: (e: Entry) => void;
  openEntry: (id: string, full?: boolean) => void;
  newerEntry: Entry | null;
  olderEntry: Entry | null;
  quoteFor: Entry | null;
}) {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <ReadingProgress />
      {theme === "dark" && <div className="stars" aria-hidden="true" />}
      <div className="no-print mx-auto flex max-w-2xl items-center justify-between gap-2 px-5 py-4">
        <IconBtn label="Kembali" onClick={() => setImmersive(false)}>
          {strokeIcon("M19 12H5M12 19l-7-7 7-7")}
        </IconBtn>
        <span className="flex items-center gap-2" role="group" aria-label="Ukuran huruf">
          <IconBtn label="Perkecil huruf" onClick={() => changeFontScale(-1)}>
            <span className="font-semibold" style={{ fontSize: "11px" }}>A</span>
          </IconBtn>
          <IconBtn label="Perbesar huruf" onClick={() => changeFontScale(1)}>
            <span className="font-semibold" style={{ fontSize: "15px" }}>A</span>
          </IconBtn>
        </span>
        <span className="font-display text-sm opacity-70">
          Senandika<span style={{ color: "var(--accent)" }}>.</span>
        </span>
      </div>
      <article key={active.id} className="fade-in mx-auto max-w-2xl px-5 pb-20 pt-4">
        <h1 className="font-display mt-3 text-center text-4xl font-medium md:text-5xl">
          {active.title || "Tanpa judul"}
        </h1>
        <p className="mt-3 text-center text-sm opacity-60">
          {new Date(active.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
          {" · "}
          {Math.max(1, Math.round((active.content.trim() ? active.content.trim().split(/\s+/).length : 0) / 200))} menit baca
        </p>
        <div className="divider-orn my-8" aria-hidden="true"><span>✦</span></div>
        <div className="prose-read dropcap whitespace-pre-wrap" dir="auto" style={proseStyle}>{active.content}</div>
        <div className="divider-orn my-8" aria-hidden="true"><span>✦</span></div>
        <div className="no-print flex justify-center gap-2">
          <SharePanel entry={active} url={entryUrl(active.id)} icon />
          <IconBtn label="Jadikan gambar" onClick={() => setQuoteFor(active)}>
            {strokeIcon("M3 7h18v12H3zM9 11a1.6 1.6 0 1 0 0 0M3 17l5-4 4 3 4-4 5 5")}
          </IconBtn>
          <IconBtn label={speakingId === active.id ? "Hentikan" : "Dengarkan"} onClick={() => speak(active)}>
            {speakingId === active.id ? (
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
            ) : (
              strokeIcon("M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14")
            )}
          </IconBtn>
        </div>
        <nav className="no-print mt-10 flex items-center justify-between gap-3 text-sm" aria-label="Tulisan lain">
          {newerEntry ? (
            <button onClick={() => openEntry(newerEntry.id, true)} className="btn-ghost px-4 py-2">
              ← Lebih baru
            </button>
          ) : <span />}
          {olderEntry ? (
            <button onClick={() => openEntry(olderEntry.id, true)} className="btn-ghost px-4 py-2">
              Lebih lama →
            </button>
          ) : <span />}
        </nav>
      </article>
      {quoteFor && <QuoteCardModal entry={quoteFor} onClose={() => setQuoteFor(null)} />}
    </div>
  );
}
