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
  LETTER: "linear-gradient(120deg, #b5654a, #7d4433)",
  JOURNAL: "linear-gradient(120deg, #c07a52, #9a5c3a)",
  MEMORY: "linear-gradient(120deg, #8a7c5a, #665c40)",
  PRAYER: "linear-gradient(120deg, #d9a06f, #b5793f)",
  POEM: "linear-gradient(120deg, #c98a6a, #a5643f)",
  NOTE: "linear-gradient(120deg, #d8c3b8, #b09a83)",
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