import { useState } from "react";
import type { Memory } from "../types";
import { uid } from "../lib/store";

function fileToPhoto(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const obj = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 1200;
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round(img.width * s));
      cv.height = Math.max(1, Math.round(img.height * s));
      cv.getContext("2d")?.drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(obj);
      res(cv.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(obj);
      rej(new Error("gagal membaca gambar"));
    };
    img.src = obj;
  });
}

export default function MemoryForm({ onAdd }: { onAdd: (m: Memory) => void }) {
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  return (
    <form
      className="card mt-4 grid gap-3 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd({ id: uid("m"), title: title.trim(), story: story.trim(), memoryDate: date || new Date().toISOString().slice(0, 10), location: location.trim(), photo: photo || undefined, createdAt: new Date().toISOString() });
        setTitle(""); setStory(""); setDate(""); setLocation(""); setPhoto("");
      }}
    >
      <input className="input" placeholder="Judul kenangan…" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Judul kenangan" />
      <textarea className="input min-h-24" placeholder="Ceritakan momen itu…" value={story} onChange={(e) => setStory(e.target.value)} aria-label="Cerita kenangan" />
      <div className="grid gap-3 sm:grid-cols-2">
        <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Tanggal kenangan" />
        <input className="input" placeholder="Lokasi (opsional)" value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Lokasi" />
      </div>
      <label className="grid gap-1 text-sm">Foto (opsional, tersimpan di peramban ini)
        <input
          className="input"
          type="file"
          accept="image/*"
          aria-label="Foto kenangan"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setPhotoError("");
            if (f.size > 8 * 1024 * 1024) {
              setPhotoError("Fotonya kebesaran (maks 8MB).");
              return;
            }
            fileToPhoto(f).then(setPhoto).catch(() => setPhotoError("Foto gagal dibaca."));
          }}
        />
      </label>
      {photoError && <p className="text-sm" role="alert" style={{ color: "#C96F5A" }}>{photoError}</p>}
      {photo && (
        <div className="flex items-center gap-3">
          <img src={photo} alt="Pratinjau foto kenangan" className="h-20 w-20 rounded-xl object-cover" />
          <button type="button" onClick={() => setPhoto("")} className="text-sm underline underline-offset-4">Hapus foto</button>
        </div>
      )}
      <button type="submit" className="btn-primary w-fit px-6 py-2 text-sm">Simpan kenangan</button>
    </form>
  );
}
