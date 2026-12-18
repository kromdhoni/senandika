import type { Memory, View } from "../types";
import PageHero from "../components/PageHero";
import MemoryForm from "../components/MemoryForm";
import LandingFooter from "../components/landing/LandingFooter";

export default function KenanganView({ memories, setMemories, admin, memorySpan, setView }: {
  memories: Memory[];
  setMemories: (updater: Memory[] | ((prev: Memory[]) => Memory[])) => void;
  admin: boolean;
  memorySpan: string;
  setView: (v: View) => void;
}) {
  return (
    <>
    <section className="fade-in mx-auto max-w-5xl">
      <PageHero
        tone="dark"
        pill="Arsip momen"
        title={<>Ruang <em className="font-playfair italic opacity-60">kenangan</em></>}
        sub="Cerita dan momen yang tidak ingin dilupakan."
      />
      <p className="font-quote mt-3 text-center text-xl italic text-white/85">
        “Yang terlupakan, seolah tak pernah terjadi.”
      </p>
      {memories.length > 0 && (
        <p className="mt-2 text-center text-xs uppercase tracking-[0.2em] text-white/60">
          {memories.length} cerita{memorySpan}
        </p>
      )}
      {admin && (
        <div className="mx-auto mt-6 max-w-2xl">
          <MemoryForm onAdd={(m) => setMemories((p) => [m, ...p])} />
        </div>
      )}
      <div className="band mt-6 p-4 sm:p-6">
      <div className="stagger grid gap-4 sm:grid-cols-2">
        {memories.map((m, i) => (
          <div key={m.id} className="card card-lift overflow-hidden" style={{ ["--i" as string]: Math.min(i, 6) }}>
            {m.photo ? (
              <img src={m.photo.startsWith("data:") ? m.photo : `${import.meta.env.BASE_URL}${m.photo}`} alt="" loading="lazy" className="h-44 w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
            ) : (
              <div className="h-1.5" style={{ background: "linear-gradient(to right, var(--accent), transparent)" }} />
            )}
            <div className="p-5">
              <p className="text-xs uppercase tracking-widest opacity-60">{m.memoryDate} {m.location ? `· ${m.location}` : ""}</p>
              <h3 className="font-onest mt-1 text-xl font-semibold tracking-[-0.8px]">{m.title}</h3>
              <p className="mt-1 text-sm opacity-80">{m.story}</p>
              {admin && <button onClick={() => setMemories((p) => p.filter((x) => x.id !== m.id))} className="btn-mini mt-3">Hapus</button>}
            </div>
          </div>
        ))}
        {memories.length === 0 && (
          <p className="opacity-70 sm:col-span-2">
            {admin ? "Belum ada kenangan. Tambahkan momen pertamamu di atas." : "Belum ada kenangan yang dibagikan."}
          </p>
        )}
      </div>
      </div>
    </section>
      <LandingFooter go={setView} onAdmin={() => setView("pengaturan")} />
      </>
  );
}
