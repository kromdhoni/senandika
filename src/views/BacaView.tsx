import type { Entry, View } from "../types";
import { IconBtn } from "../components/IconBtn";
import { strokeIcon } from "../components/strokeIcon";
import ReadingProgress from "../components/ReadingProgress";
import SharePanel from "../components/SharePanel";
import { TYPE_COVER } from "../lib/constants";

export default function BacaView({ active, theme, proseStyle, entryUrl, setQuoteFor, speakingId, speak, setImmersive, changeFontScale, toggleFav, admin, openEdit, removeEntry, openEntry, olderEntry, setView }: {
  active: Entry;
  theme: "light" | "dark";
  proseStyle: { fontSize: string };
  entryUrl: (id: string) => string;
  setQuoteFor: (e: Entry) => void;
  speakingId: string | null;
  speak: (e: Entry) => void;
  setImmersive: (v: boolean) => void;
  changeFontScale: (d: number) => void;
  toggleFav: (id: string) => void;
  admin: boolean;
  openEdit: (e: Entry) => void;
  removeEntry: (id: string) => void;
  openEntry: (id: string, full?: boolean) => void;
  olderEntry: Entry | null;
  setView: (v: View) => void;
}) {
  return (
    <article className="fade-in mx-auto max-w-3xl">
      <ReadingProgress />
      {theme === "dark" && <div className="stars" aria-hidden="true" />}
      <div className="no-print mb-4">
        <IconBtn label="Kembali ke Koleksi" onClick={() => setView("senandika")}>
          {strokeIcon("M19 12H5M12 19l-7-7 7-7")}
        </IconBtn>
      </div>
      <h2 className="font-display mt-2 text-4xl font-medium md:text-5xl">{active.title || "Tanpa judul"}</h2>
      <p className="mt-3 text-sm opacity-60">
        {new Date(active.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
        {" · "}
        {Math.max(1, Math.round((active.content.trim() ? active.content.trim().split(/\s+/).length : 0) / 200))} menit baca
      </p>
      <div className="divider-orn my-6" aria-hidden="true"><span>✦</span></div>
      <div className="prose-read dropcap whitespace-pre-wrap" dir="auto" style={proseStyle}>{active.content}</div>
      <div className="no-print mt-8 flex flex-wrap items-center gap-2">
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
        <IconBtn label="Layar penuh" onClick={() => setImmersive(true)}>
          {strokeIcon("M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7")}
        </IconBtn>
        <IconBtn label="Cetak" onClick={() => window.print()}>
          {strokeIcon("M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z")}
        </IconBtn>
        <span className="flex items-center gap-2" role="group" aria-label="Ukuran huruf">
          <IconBtn label="Perkecil huruf" onClick={() => changeFontScale(-1)}>
            <span className="font-semibold" style={{ fontSize: "11px" }}>A</span>
          </IconBtn>
          <IconBtn label="Perbesar huruf" onClick={() => changeFontScale(1)}>
            <span className="font-semibold" style={{ fontSize: "15px" }}>A</span>
          </IconBtn>
        </span>
        <IconBtn
          label={active.isFavorite ? "Hapus dari favorit" : "Jadikan favorit"}
          onClick={() => toggleFav(active.id)}
          active={active.isFavorite}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={active.isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z" />
          </svg>
        </IconBtn>
        {admin && <button onClick={() => openEdit(active)} className="btn-ghost text-sm">Ubah</button>}
        {admin && <button onClick={() => removeEntry(active.id)} className="btn-ghost text-sm">Hapus</button>}
      </div>
      {olderEntry && (
        <button onClick={() => openEntry(olderEntry.id)} className="card card-lift mt-10 flex w-full items-center gap-4 overflow-hidden p-4 text-left">
          {olderEntry.cover ? (
            <img
              src={`${import.meta.env.BASE_URL}${olderEntry.cover}`}
              alt=""
              loading="lazy"
              className="h-20 w-20 flex-none rounded-xl object-cover"
            />
          ) : (
            <span className="mono-thumb" style={{ background: TYPE_COVER[olderEntry.type] }} aria-hidden="true">
              {(olderEntry.title || "S").charAt(0)}
            </span>
          )}
          <span>
            <span className="eyebrow">Lanjut membaca</span>
            <span className="font-onest mt-1 block text-lg font-semibold leading-snug">{olderEntry.title || "Tanpa judul"}</span>
          </span>
        </button>
      )}
    </article>
  );
}
