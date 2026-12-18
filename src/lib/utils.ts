import type { Capsule } from "../types";

type ClassValue = string | false | null | undefined;

export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(" ");
}

/** Tanggal "hari ini" dengan jam dinolkan (untuk perbandingan kapsul). */
export function todayLocal() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Kapsul sudah boleh dibuka? */
export function isCapsuleOpen(k: Capsule) {
  return new Date(`${k.openDate}T00:00:00`) <= todayLocal();
}

/** Sisa hari sampai kapsul dibuka. */
export function daysUntilOpen(k: Capsule) {
  return Math.ceil((new Date(`${k.openDate}T00:00:00`).getTime() - todayLocal().getTime()) / 86400000);
}

/** Tanggal panjang Indonesia: 1 Januari 2026. */
export function formatDateLong(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

/** Tautan halaman share publik sebuah tulisan. */
export function entryUrl(id: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL}baca/${id}/`;
}

export const FONT_KEY = "senandika.fontscale";

/** Skala ukuran huruf bacaan yang tersimpan (-1..2). */
export function loadFontScale() {
  const v = Number(localStorage.getItem(FONT_KEY));
  return Number.isFinite(v) ? Math.min(2, Math.max(-1, v)) : 0;
}