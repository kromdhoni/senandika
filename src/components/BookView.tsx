import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Entry } from "../types";
import { IconBtn } from "./IconBtn";
import { strokeIcon } from "./strokeIcon";

export default function BookView({
  list,
  idx,
  dir,
  onPrev,
  onNext,
  onClose,
}: {
  list: Entry[];
  idx: number;
  dir: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });

  const e = list[idx];
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setOpened(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  if (!e) {
    return (
      <div className="card mx-auto max-w-xl p-8 text-center">
        <p className="font-display text-xl">Buku ini kosong.</p>
        <button onClick={onClose} className="btn-primary mt-4">Kembali</button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm">
        <IconBtn label="Tutup buku" onClick={onClose}>
          {strokeIcon("M18 6L6 18M6 6l12 12")}
        </IconBtn>
        <p className="text-white/70">
          Halaman {idx + 1} dari {list.length}
        </p>
        <span className="w-[38px]" aria-hidden="true" />
      </div>

      <div style={{ perspective: 2200 }}>
      <motion.div
        initial={{ rotateY: -62, opacity: 0, scale: 0.94 }}
        animate={opened ? { rotateY: 0, opacity: 1, scale: 1 } : {}}
        transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
      <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={e.id}
            className="book-spread"
            initial={{ opacity: 0, rotateY: dir >= 0 ? 10 : -10, x: dir * 48 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={{ opacity: 0, rotateY: dir >= 0 ? -10 : 10, x: dir * -48 }}
            transition={{ duration: reduce ? 0 : 0.55, ease: "easeOut" }}
          >
            <div className="book-page">
              {e.cover && (
                <img
                  src={`${import.meta.env.BASE_URL}${e.cover}`}
                  alt=""
                  className="h-52 w-full rounded-xl object-cover sm:h-64"
                />
              )}
              <h3 className="font-display mt-5 text-center text-2xl font-medium sm:text-3xl">
                {e.title || "Tanpa judul"}
              </h3>
              <p className="mt-2 text-center text-xs uppercase tracking-[0.2em] text-black/50">
                {new Date(e.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
            <div className="book-spine" aria-hidden="true" />
            <div className="book-page book-right">
              <div className="book-text" dir="auto">
                {e.content}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button onClick={onPrev} className="btn-ghost px-5 py-2 text-sm" style={{ color: "#fff", borderColor: "rgb(255 255 255 / 0.35)" }}>
          ← Sebelumnya
        </button>
        <button onClick={onNext} className="btn-primary px-5 py-2 text-sm">
          Berikutnya →
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-white/50">Gunakan tombol atau panah keyboard untuk membalik halaman</p>
    </div>
  );
}
