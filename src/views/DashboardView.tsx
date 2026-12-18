import type { Capsule, Entry, EntryType, Memory, View } from "../types";

export default function DashboardView({ admin, openNew, entries, openEntry, memories, kapsulInfo, setView }: {
  admin: boolean;
  openNew: (preset?: EntryType) => void;
  entries: Entry[];
  openEntry: (id: string, full?: boolean) => void;
  memories: Memory[];
  kapsulInfo: { locked: number; opened: number; next: Capsule | undefined };
  setView: (v: View) => void;
}) {
  return (
    <section className="fade-in mx-auto max-w-3xl">
      <p className="eyebrow">Beranda</p>
      <h2 className="font-display mt-2 text-3xl font-medium md:text-4xl">
        {admin ? "Selamat datang kembali." : "Selamat datang di Senandika."}
      </h2>
      <p className="mt-2 opacity-75">
        {admin ? "Hari ini, apa yang ingin kamu ceritakan?" : "Kumpulan tulisan dan kenangan pilihan pemilik rumah ini."}
      </p>
      {admin && <button onClick={() => openNew()} className="btn-primary mt-5">+ Tulis Senandika</button>}
      <div className="card card-lift mt-8 p-6">
        <h3 className="eyebrow">Senandika terbaru</h3>
        {entries[0] ? (
          <button
            className="mt-3 block w-full text-left"
            onClick={() => openEntry(entries[0].id)}
          >
            <span className="font-display text-2xl">“{entries[0].title || "Tanpa judul"}”</span>
            <span className="mt-2 block text-sm opacity-70">
              {new Date(entries[0].updatedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
            </span>
          </button>
        ) : (
          <p className="mt-2 opacity-70">Belum ada cerita di sini.</p>
        )}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <button onClick={() => setView("kenangan")} className="card card-lift p-6 text-left">
          <h3 className="eyebrow">Kenangan</h3>
          <p className="font-display mt-2 text-3xl">{memories.length} <span className="text-lg opacity-60">cerita</span></p>
        </button>
        <button onClick={() => setView("kapsul")} className="card card-lift p-6 text-left">
          <h3 className="eyebrow">Kapsul waktu</h3>
          <p className="font-display mt-2 text-2xl">
            {kapsulInfo.locked > 0
              ? `${kapsulInfo.locked} pesan terkunci`
              : "Belum ada pesan untuk masa depan"}
          </p>
          <p className="mt-1 text-sm opacity-70">
            {kapsulInfo.next
              ? `Dibuka berikutnya: ${new Date(`${kapsulInfo.next.openDate}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}`
              : "Tulis pesan untuk dirimu di masa depan."}
          </p>
        </button>
      </div>
    </section>
  );
}
