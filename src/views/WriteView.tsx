import { ENTRY_TYPES, RECIPIENTS, type Entry, type EntryType, type Recipient, type View } from "../types";
import { GAYA_PUISI } from "../data/gaya";

export default function WriteView({ saveState, draft, setDraft, draftStats, preview, setPreview, finishWriting, setView }: {
  saveState: "idle" | "saving" | "saved";
  draft: Entry;
  setDraft: (e: Entry) => void;
  draftStats: { words: number; lines: number };
  preview: boolean;
  setPreview: (updater: boolean | ((prev: boolean) => boolean)) => void;
  finishWriting: () => void;
  setView: (v: View) => void;
}) {
  return (
    <section className="fade-in mx-auto max-w-3xl">
      <p className="text-sm opacity-60" role="status">
        {saveState === "saving" ? "Menyimpan…" : saveState === "saved" ? "Tersimpan. Tulisan ini masih menjadi rahasia kecilmu." : "Tuliskan apa yang ingin kamu katakan."}
      </p>
      <input
        className="font-display input mt-3 !border-0 !bg-transparent px-0 text-3xl font-medium"
        placeholder="Judul tulisan…"
        value={draft.title}
        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        aria-label="Judul"
      />
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Penerima
          <select className="input mt-1" value={draft.recipient} onChange={(e) => setDraft({ ...draft, recipient: e.target.value as Recipient })}>
            {RECIPIENTS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="text-sm">Jenis
          <select className="input mt-1" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as EntryType })}>
            {ENTRY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm opacity-70">
        <span>{draftStats.words} kata · {draftStats.lines} baris</span>
        <button onClick={() => setPreview((p) => !p)} className="underline underline-offset-4">
          {preview ? "Lanjut menulis" : "Pratinjau"}
        </button>
      </div>
      {preview ? (
        <div className="card prose-read mt-4 min-h-[320px] whitespace-pre-wrap p-6" dir="auto">
          {draft.title && <p className="font-display mb-4 text-2xl">{draft.title}</p>}
          {draft.content || "Belum ada tulisan."}
        </div>
      ) : (
      <textarea
        className="input prose-read mt-4 min-h-[320px]"
        placeholder={draft.type === "POEM" ? "tulis dengan huruf kecil…\nbiarkan satu kata berat\nberdiri sendiri." : "Tuliskan di sini…"}
        value={draft.content}
        onChange={(e) => setDraft({ ...draft, content: e.target.value })}
        aria-label="Isi tulisan"
      />
      )}
      {draft.type === "POEM" && (
        <details className="card mt-3 p-5 text-sm">
          <summary className="font-display cursor-pointer text-lg">{GAYA_PUISI.judul} · referensi gayamu</summary>
          <p className="mt-2 opacity-75">{GAYA_PUISI.ringkasan}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 opacity-85">
            {GAYA_PUISI.ciri.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p className="mt-3 font-semibold">Anjuran</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 opacity-85">
            {GAYA_PUISI.anjuran.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <p className="mt-3 font-semibold">Hindari</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 opacity-85">
            {GAYA_PUISI.hindari.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </details>
      )}
      <input
        className="input mt-3"
        placeholder="Tag, pisahkan dengan koma. Contoh: rumah, rindu"
        value={draft.tags.join(", ")}
        onChange={(e) => setDraft({ ...draft, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
        aria-label="Tag"
      />
      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={finishWriting} className="btn-primary" disabled={!draft.title.trim() && !draft.content.trim()}>
          Simpan
        </button>
        <button onClick={() => setView("senandika")} className="btn-ghost">Kembali</button>
      </div>
    </section>
  );
}
