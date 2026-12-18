import { useState } from "react";
import { adminLogin } from "../lib/store";

export default function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  return (
    <form
      className="card mt-4 p-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (adminLogin(pin)) {
          setError("");
          onSuccess();
        } else {
          setError("PIN salah. Coba lagi dengan tenang.");
        }
      }}
    >
      <h3 className="font-display text-xl">Masuk sebagai admin</h3>
      <p className="mt-1 text-sm opacity-70">Hanya admin yang bisa menulis, mengubah, dan menghapus. Pengunjung lain hanya bisa membaca.</p>
      <input
        className="input mt-4 max-w-xs"
        type="password"
        autoComplete="off"
        placeholder="Masukkan PIN admin"
        value={pin}
        onChange={(e) => { setPin(e.target.value); setError(""); }}
        aria-label="PIN admin"
      />
      {error && <p className="mt-2 text-sm" role="alert" style={{ color: "#C96F5A" }}>{error}</p>}
      <button type="submit" className="btn-primary mt-4 px-6 py-2 text-sm">Masuk</button>
    </form>
  );
}
