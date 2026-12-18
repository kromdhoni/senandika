import { useState } from "react";
import type { Capsule } from "../types";
import { uid } from "../lib/store";
import { todayLocal } from "../lib/utils";

export default function CapsuleForm({ onAdd }: { onAdd: (k: Capsule) => void }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [openDate, setOpenDate] = useState("");
  const todayStr = `${todayLocal().getFullYear()}-${String(todayLocal().getMonth() + 1).padStart(2, "0")}-${String(todayLocal().getDate()).padStart(2, "0")}`;
  return (
    <form
      className="card mt-4 grid gap-3 p-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim() || !message.trim() || !openDate) return;
        onAdd({ id: uid("c"), title: title.trim(), message: message.trim(), openDate, createdAt: new Date().toISOString() });
        setTitle(""); setMessage(""); setOpenDate("");
      }}
    >
      <input className="input" placeholder="Untuk diriku di masa depan…" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Judul kapsul" />
      <textarea className="input min-h-28" placeholder="Tulis pesan untuk masa depan…" value={message} onChange={(e) => setMessage(e.target.value)} aria-label="Pesan kapsul" />
      <label className="grid max-w-xs gap-1 text-sm">Dibuka pada
        <input className="input" type="date" min={todayStr} value={openDate} onChange={(e) => setOpenDate(e.target.value)} aria-label="Tanggal dibuka" />
      </label>
      <button type="submit" className="btn-primary w-fit px-6 py-2 text-sm">Kunci kapsul</button>
    </form>
  );
}
