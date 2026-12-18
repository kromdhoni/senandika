import type { View } from "../types";

export default function BacaNotFoundView({ setView }: { setView: (v: View) => void }) {
  return (
    <section className="fade-in mx-auto max-w-xl py-16 text-center">
      <p className="font-display text-2xl">Tulisan tidak ditemukan.</p>
      <p className="mt-2 text-sm opacity-70">Mungkin tautannya sudah berubah. Mari kembali membaca yang lain.</p>
      <button onClick={() => setView("senandika")} className="btn-primary mt-5">Lihat Koleksi</button>
    </section>
  );
}
