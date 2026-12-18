import type { View } from "../types";

export default function WriteGateView({ setView }: { setView: (v: View) => void }) {
  return (
    <section className="fade-in mx-auto max-w-xl text-center">
      <p className="font-display text-2xl">Ruang menulis hanya untuk admin.</p>
      <p className="mt-2 text-sm opacity-70">Masuk sebagai admin untuk menulis di Senandika.</p>
      <button onClick={() => setView("pengaturan")} className="btn-primary mt-5">Ke halaman admin</button>
    </section>
  );
}
