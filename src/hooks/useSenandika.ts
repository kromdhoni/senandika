import { useEffect, useMemo, useState } from "react";
import type { Capsule, Entry, Memory } from "../types";
import { load, save } from "../lib/store";

/**
 * Sumber kebenaran data tulisan/kenangan/kapsul.
 * Memuat dari localStorage (merge dengan konten publikasi) dan
 * menyimpan kembali setiap ada perubahan.
 */
export function useSenandika() {
  const initial = useMemo(() => load(), []);
  const [entries, setEntries] = useState<Entry[]>(initial.entries);
  const [memories, setMemories] = useState<Memory[]>(initial.memories);
  const [capsules, setCapsules] = useState<Capsule[]>(initial.capsules);
  useEffect(() => {
    save({ entries, memories, capsules });
  }, [entries, memories, capsules]);
  return { entries, setEntries, memories, setMemories, capsules, setCapsules };
}