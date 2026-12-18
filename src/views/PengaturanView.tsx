import { adminLogout, download, toPublishedTs } from "../lib/store";
import type { Capsule, Entry, Memory, View } from "../types";
import AdminLogin from "../components/AdminLogin";

export default function PengaturanView({ admin, setAdmin, setView, openNew, entries, memories, capsules, handleReset, drafts, openEdit, theme, setThemeState, setEntries, setMemories, setCapsules }: {
  admin: boolean;
  setAdmin: (v: boolean) => void;
  setView: (v: View) => void;
  openNew: () => void;
  entries: Entry[];
  memories: Memory[];
  capsules: Capsule[];
  handleReset: () => void;
  drafts: Entry[];
  openEdit: (e: Entry) => void;
  theme: "light" | "dark";
  setThemeState: (v: "light" | "dark") => void;
  setEntries: (v: Entry[]) => void;
  setMemories: (v: Memory[]) => void;
  setCapsules: (v: Capsule[]) => void;
}) {
  return (
    <section className="fade-in mx-auto max-w-3xl">
      <p className="eyebrow">Kelola</p>
      <h2 className="font-display mt-1 text-3xl font-medium md:text-4xl">Pengaturan</h2>
      {!admin ? (
        <AdminLogin
          onSuccess={() => {
            setAdmin(true);
            setView("senandika");
          }}
        />
      ) : (
        <>
        <div className="card mt-4 border p-6" style={{ borderColor: "color-mix(in srgb, var(--accent) 55%, transparent)" }}>
          <h3 className="font-display text-xl">Mode admin aktif.</h3>
          <p className="mt-1 text-sm opacity-70">
            Kamu bisa menulis, mengubah, dan menghapus. Agar tulisan tampil untuk semua pengunjung,
            ekspor file publikasi lalu ganti <code>src/data/published.ts</code> di repo dan push.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => openNew()} className="btn-primary px-5 py-2 text-sm">+ Tulis Senandika</button>
            <button
              onClick={() => download("published.ts", toPublishedTs(entries, memories, capsules), "text/plain")}
              className="btn-ghost px-5 py-2 text-sm"
            >
              Export file publikasi
            </button>
            <button onClick={handleReset} className="btn-ghost px-5 py-2 text-sm">Reset ke publikasi</button>
            <button
              onClick={() => { adminLogout(); setAdmin(false); setView("landing"); }}
              className="btn-ghost px-5 py-2 text-sm"
            >
              Keluar
            </button>
          </div>
        </div>
        <div className="card mt-4 p-6">
          <h3 className="font-display text-xl">Cara menerbitkan</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-6 text-sm opacity-85">
            <li>Tulis atau ubah seperti biasa. Semuanya tersimpan otomatis di peramban ini.</li>
            <li>Tekan <strong>Export file publikasi</strong>, ganti isi <code>src/data/published.ts</code> di repo dengan file itu, lalu push. Deploy berjalan otomatis.</li>
            <li>Untuk tulisan <strong>baru</strong>, beri tahu saya agar dibuatkan kartu share-nya sebelum push.</li>
            <li>Kapsul dan foto kenangan upload tetap di peramban dan tidak ikut terbit.</li>
          </ol>
        </div>
        {drafts.length > 0 && (
          <div className="card mt-4 p-6">
            <h3 className="font-display text-xl">Lanjutkan draft ({drafts.length})</h3>
            <div className="mt-3 space-y-2">
              {drafts.map((d) => (
                <button key={d.id} onClick={() => openEdit(d)} className="card card-lift block w-full p-3 text-left">
                  <span className="font-display">{d.title || "Tanpa judul"}</span>
                  <span className="block text-xs opacity-60">{d.content.slice(0, 80)}{d.content.length > 80 ? "…" : ""}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        </>
      )}
      <div className="card mt-4 p-6">
        <h3 className="font-semibold">Tema</h3>
        <button onClick={() => setThemeState(theme === "dark" ? "light" : "dark")} className="btn-ghost mt-2 text-sm">
          Saat ini: {theme === "dark" ? "Gelap" : "Terang"} · alihkan
        </button>
      </div>
      <div className="card mt-4 p-6">
        <h3 className="font-semibold">Data</h3>
        <p className="mt-1 text-sm opacity-70">Tulisan pribadi bukan produk untuk dijual. Simpan salinan kapan pun.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => download("senandika-backup.json", JSON.stringify({ entries, memories }, null, 2), "application/json")} className="btn-ghost text-sm">Export JSON</button>
          {admin && (
            <button
              onClick={() => {
                if (window.confirm("Hapus seluruh data lokal? Tindakan ini tidak dapat dikembalikan.")) {
                  setEntries([]); setMemories([]); setCapsules([]);
                }
              }}
              className="btn-ghost text-sm"
            >
              Hapus semua data
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
