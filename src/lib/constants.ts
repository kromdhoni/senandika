import {
  BookOpen,
  Feather,
  Flame,
  HeartHandshake,
  MailOpen,
  StickyNote,
} from "lucide-react";
import type { Entry, EntryType } from "../types";
import { uid } from "./store";

/** Ikon per jenis tulisan. */
export const TYPE_ICON = {
  LETTER: MailOpen,
  JOURNAL: BookOpen,
  MEMORY: HeartHandshake,
  PRAYER: Flame,
  POEM: Feather,
  NOTE: StickyNote,
} as const;

/** Gradasi sampul per jenis tulisan (dipakai saat entri tanpa cover). */
export const TYPE_COVER: Record<EntryType, string> = {
  LETTER: "linear-gradient(120deg, #2e86c1, #1a5276)",
  JOURNAL: "linear-gradient(120deg, #5dade2, #2e86c1)",
  MEMORY: "linear-gradient(120deg, #1a5276, #0e3a53)",
  PRAYER: "linear-gradient(120deg, #85c1e9, #2e86c1)",
  POEM: "linear-gradient(120deg, #2e86c1, #7fb3d5)",
  NOTE: "linear-gradient(120deg, #a9cce3, #5499c7)",
};

/** Larik typewriter di hero landing. */
export const HERO_LINES = [
  "Ada kata yang belum sempat terucap.",
  "Beberapa cukup dituliskan agar tidak hilang.",
  "Simpan yang tak ingin dilupakan.",
];

/** Draft tulisan baru yang kosong. */
export const emptyDraft = (): Entry => ({
  id: uid("e"),
  title: "",
  content: "",
  recipient: "Ibu",
  type: "LETTER",
  mood: "",
  tags: [],
  isFavorite: false,
  isPrivate: true,
  status: "draft",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});