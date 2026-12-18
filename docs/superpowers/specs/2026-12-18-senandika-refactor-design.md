# Senandika — Refactor App.tsx + Perbaikan Aman + Polesan Ringan

**Tanggal:** 2026-12-18
**Status:** Menunggu persetujuan

## Intent & Why

`src/App.tsx` tumbuh menjadi ~2000 baris / 82 KB — satu "god component" yang memegang seluruh state, callback, dan rendering 12 view. Ini menyulitkan navigasi dan berisiko untuk perubahan. Sekaligus ada perbaikan hygiene aman (warning lint, file scaffold tak terpakai, penamaan "Finsyc" yang menyesatkan, skrip share yang rapuh, CI tanpa lint) dan permintaan polesan visual ringan.

## Goals

- Pecah `App.tsx` menjadi file kecil yang fokus (views + components + lib) **tanpa mengubah perilaku maupun tampilan sama sekali**.
- Terapkan perbaikan hygiene aman.
- Terapkan polesan visual ringan yang menjaga bahasa desain yang ada.
- Build tetap hijau (`tsc -b && vite build`) dan lint bersih sepanjang proses.

## Non-Goals

- Tidak ada perubahan backend/auth (keterbatasan PIN tetap; sudah terdokumentasi).
- Tidak ada redesign visual atau fitur baru.
- Tidak menambahkan framework tes ronde ini (dicatat sebagai tindak lanjut).
- Tidak mengubah alur publikasi (localStorage → published.ts → deploy).

## Constraints

- Situs statis (GitHub Pages); tanpa server.
- Tidak ada test suite — verifikasi lewat `npm run build` + `npm run lint` + cek visual manual.
- git CLI tidak terpasang di lingkungan ini, jadi tidak bisa membuat commit; perubahan tetap di working tree.

## Approach

### 1. Perbaikan aman (dikerjakan lebih dulu, risiko terendah)

- Hapus `src/assets/react.svg` & `src/assets/vite.svg` (verifikasi tak ada referensi).
- Rename komponen landing `Finsyc*` → `Landing*` (nama file + komponen + import). Murni internal.
- Buat jumlah di `scripts/make-share-pages.py` dinamis (hapus `43` yang di-hardcode).
- Tambahkan langkah `npm run lint` ke `.github/workflows/deploy-pages.yml` sebelum build.
- Perbaiki warning oxlint:
  - `react(purity)`: pindahkan `Date.now()`/`new Date()`/`Math.random()` dari render.
  - `react(set-state-in-effect)`: derive saat render bila memungkinkan.
  - `react(use-memo)`: inline callback.
  - Catatan: sebagian warning purity bersifat bawaan (mis. "hari ini" untuk kalender); perbaiki yang aman, sisanya beri komentar bila memindahkannya mengubah semantik.

### 2. Memecah App.tsx (yang terbesar)

Struktur target:

```
src/
  lib/
    store.ts        (sudah ada)
    utils.ts        (sudah ada — tambah todayLocal, formatDateLong, isCapsuleOpen,
                     daysUntilOpen, entryUrl)
    constants.ts    (TYPE_ICON, TYPE_COVER, HERO_LINES, emptyDraft)
  hooks/
    useSenandika.ts (hook store yang sudah ada)
  components/
    (yang kecil sudah ada) +
    WriteSheet, SharePanel, QuoteCardModal, BookView, AdminLogin,
    CapsuleForm, MemoryForm, TimelineList, CalendarView, ReadingProgress,
    IconBtn, Landing* ( hasil rename)
  views/
    LandingView, DashboardView, ReadListView (senandika+favorit), WriteView,
    BacaView, BukuView, KenanganView, TimelineView, KapsulView, TentangView,
    PengaturanView
  App.tsx           (orchestrator: state + actions + switch view)
```

**Keputusan state:** seluruh state + actions **tetap di `App`** dan diteruskan sebagai props eksplisit ke tiap view. **Tanpa React Context** — ini pilihan paling konservatif (tidak ada perubahan perilaku, mudah direview). Deretan prop dibuat eksplisit per view.

**Strategi migrasi:** bertahap. Ekstrak helper/konstanta → ekstrak sub-komponen mandiri → pecah view satu per satu. Jalankan `build + lint` setelah setiap ekstraksi. `App.tsx` menyusut menjadi orchestrator.

### 3. Polesan ringan

Menjaga bahasa desain (hero malam, aurora, mode buku, padu-padannya serif/sans). Kandidat yang direview & diterapkan saat build (daftar final lewat pass impeccable):

- Bersihkan aturan `.accent-word` yang ganda di `index.css` (baris 105 & 589).
- Konsistensi gaya empty-state antar view.
- Konsistensi micro-interaction hover/focus.
- Konsistensi spacing/align.

Setiap perubahan dipastikan benar-benar "ringan" dan tidak mengubah karakter.

## Risks & Mitigations

- Refactor bisa memicu regresi halus → dimitigasi dengan build+lint tiap langkah dan pass visual di akhir.
- Kesalahan wiring state/prop → `App` tetap satu-satunya sumber kebenaran; tidak ada logika yang dipindah saat ekstraksi, hanya relokasi.

## Out of Scope / Tindak Lanjut

- Auth admin sungguhan (backend Workers + D1).
- Test suite (mulai dari logika merge/revision di `store.ts`).
- Kompresi video (`night.mp4` 4.3 MB).