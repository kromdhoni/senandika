import { useEffect, useMemo, useRef, useState } from "react";
import { type Entry, type EntryType, type View } from "./types";
import LandingFeatures from "./components/landing/LandingFeatures";
import LandingFooter from "./components/landing/LandingFooter";
import LandingHeader from "./components/landing/LandingHeader";
import LandingHowItWorks from "./components/landing/LandingHowItWorks";
import LandingQuotes from "./components/landing/LandingQuotes";
import PageBackdrop from "./components/PageBackdrop";
import SiteHeader from "./components/landing/SiteHeader";
import { IconBtn, strokeIcon } from "./components/IconBtn";
import QuoteCardModal from "./components/QuoteCard";
import ReadingProgress from "./components/ReadingProgress";
import SharePanel from "./components/SharePanel";
import WriteSheet from "./components/WriteSheet";
import BukuView from "./views/BukuView";
import DashboardView from "./views/DashboardView";
import TimelineView from "./views/TimelineView";
import TentangView from "./views/TentangView";
import WriteGateView from "./views/WriteGateView";
import BacaNotFoundView from "./views/BacaNotFoundView";
import ReadListView from "./views/ReadListView";
import WriteView from "./views/WriteView";
import BacaView from "./views/BacaView";
import KenanganView from "./views/KenanganView";
import KapsulView from "./views/KapsulView";
import PengaturanView from "./views/PengaturanView";
import {
  getTheme,
  isAdmin,
  load,
  resetToPublished,
  setTheme,
} from "./lib/store";
import { TYPE_COVER, emptyDraft, HERO_LINES } from "./lib/constants";
import { entryUrl, FONT_KEY, loadFontScale } from "./lib/utils";
import { useSenandika } from "./hooks/useSenandika";

export default function App() {
  const { entries, setEntries, memories, setMemories, capsules, setCapsules } = useSenandika();
  const [view, setView] = useState<View>("landing");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Entry>(emptyDraft);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [query, setQuery] = useState("");
  const [theme, setThemeState] = useState<"light" | "dark">(getTheme());
  const [admin, setAdmin] = useState(isAdmin());
  const [immersive, setImmersive] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [bookList, setBookList] = useState<Entry[]>([]);
  const [bookIdx, setBookIdx] = useState(0);
  const [bookDir, setBookDir] = useState(1);
  const [quoteFor, setQuoteFor] = useState<Entry | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [fontScale, setFontScale] = useState(loadFontScale);
  const [preview, setPreview] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    setTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (view !== "tulis" || !admin) return;
    setSaveState("saving");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setEntries((prev) => {
        const exists = prev.some((e) => e.id === draft.id);
        const next = { ...draft, updatedAt: new Date().toISOString() };
        return exists
          ? prev.map((e) => (e.id === draft.id ? next : e))
          : [next, ...prev];
      });
      setSaveState("saved");
    }, 800);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [draft, view, admin, setEntries]);

  const active = useMemo(
    () => entries.find((e) => e.id === activeId) ?? null,
    [entries, activeId],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries
      .filter((e) => {
        if (!q) return true;
        return [e.title, e.content, e.recipient, e.mood, e.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
  }, [entries, query]);

  const memorySpan = useMemo(() => {
    const years = memories
      .map((m) => new Date(`${m.memoryDate}T00:00:00`).getFullYear())
      .filter((y) => !Number.isNaN(y));
    if (years.length === 0) return "";
    const a = Math.min(...years);
    const b = Math.max(...years);
    return a === b ? ` · sejak ${a}` : ` · ${a}–${b}`;
  }, [memories]);

  const kapsulInfo = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const locked = capsules.filter((k) => new Date(`${k.openDate}T00:00:00`) > today);
    const next = [...locked].sort((a, b) => a.openDate.localeCompare(b.openDate))[0];
    return { locked: locked.length, opened: capsules.length - locked.length, next };
  }, [capsules]);

  function openNew(preset?: EntryType) {
    if (!admin) return;
    if (!preset) {
      setSheetOpen(true);
      return;
    }
    setSheetOpen(false);
    setPreview(false);
    setDraft({ ...emptyDraft(), type: preset });
    setSaveState("idle");
    setView("tulis");
  }

  function openEdit(e: Entry) {
    if (!admin) return;
    setPreview(false);
    setDraft({ ...e });
    setSaveState("idle");
    setView("tulis");
  }

  function finishWriting() {
    if (!admin) return;
    setEntries((prev) =>
      prev.map((e) =>
        e.id === draft.id ? { ...draft, status: "saved", updatedAt: new Date().toISOString() } : e,
      ),
    );
    setActiveId(draft.id);
    setView("baca");
  }

  function removeEntry(id: string) {
    if (!admin) return;
    if (!window.confirm("Hapus tulisan ini?\n\nSetelah dihapus, tulisan ini tidak dapat dikembalikan.")) return;
    setEntries((prev) => prev.filter((e) => e.id !== id));
    if (activeId === id) setActiveId(null);
    setView("senandika");
  }

  function toggleFav(id: string) {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, isFavorite: !e.isFavorite } : e)));
  }

  function shuffle() {
    const pool = view === "favorit" ? favList : filtered;
    if (pool.length === 0) return;
    openEntry(pool[Math.floor(Math.random() * pool.length)].id);
  }

  function openBook() {
    const pool = view === "favorit" ? favList : filtered;
    if (pool.length === 0) return;
    setBookList(pool);
    setBookIdx(0);
    setBookDir(1);
    setView("buku");
  }

  function bookGo(d: number) {
    setBookDir(d);
    setBookIdx((i) => (i + d + bookList.length) % bookList.length);
  }

  function handleReset() {
    if (!admin) return;
    if (!window.confirm("Kembalikan ke konten publikasi? Perubahan lokal yang belum dipublikasikan akan hilang.")) return;
    const fresh = resetToPublished();
    setEntries(fresh.entries);
    setMemories(fresh.memories);
    setCapsules(fresh.capsules);
  }

  function openEntry(id: string, full = false) {
    setActiveId(id);
    setView("baca");
    setImmersive(full);
    try {
      window.history.replaceState(null, "", `#/baca/${id}`);
    } catch {
      /* abaikan */
    }
  }

  useEffect(() => {
    const applyHash = () => {
      const m = window.location.hash.match(/^#\/baca\/([\w-]+)/);
      if (!m) return;
      const exists = load().entries.some((e) => e.id === m[1]);
      if (!exists) return;
      setActiveId(m[1]);
      setView("baca");
      setImmersive(true);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  useEffect(() => {
    if (view !== "baca") {
      setImmersive(false);
      try {
        if (window.location.hash.startsWith("#/baca/")) {
          window.history.replaceState(null, "", window.location.pathname);
        }
      } catch {
        /* abaikan */
      }
    }
  }, [view]);

  function speak(e: Entry) {
    try {
      const synth = window.speechSynthesis;
      if (!synth) return;
      if (speakingId === e.id) {
        synth.cancel();
        setSpeakingId(null);
        return;
      }
      synth.cancel();
      const u = new SpeechSynthesisUtterance(`${e.title}. ${e.content}`);
      u.lang = "id-ID";
      u.rate = 0.95;
      const voice = synth.getVoices().find((x) => x.lang?.toLowerCase().startsWith("id"));
      if (voice) u.voice = voice;
      u.onend = () => setSpeakingId(null);
      u.onerror = () => setSpeakingId(null);
      synth.speak(u);
      setSpeakingId(e.id);
    } catch {
      /* abaikan */
    }
  }

  useEffect(() => {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* abaikan */
    }
    setSpeakingId(null);
  }, [view, activeId]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);


  const sortedAll = useMemo(
    () => [...entries].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)),
    [entries],
  );
  const activeIndex = active ? sortedAll.findIndex((e) => e.id === active.id) : -1;
  const newerEntry = activeIndex > 0 ? sortedAll[activeIndex - 1] : null;
  const olderEntry = activeIndex >= 0 && activeIndex < sortedAll.length - 1 ? sortedAll[activeIndex + 1] : null;

  const favList = filtered.filter((e) => e.isFavorite);

  const drafts = useMemo(() => entries.filter((e) => e.status === "draft"), [entries]);

  const draftStats = useMemo(() => {
    const t = draft.content.trim();
    return {
      words: t ? t.split(/\s+/).length : 0,
      lines: draft.content ? draft.content.split("\n").length : 0,
    };
  }, [draft.content]);

  const padaHariIni = useMemo(() => {
    const now = new Date();
    return entries
      .filter((en) => {
        const d = new Date(en.createdAt);
        return (
          d.getMonth() === now.getMonth() &&
          d.getDate() === now.getDate() &&
          d.getFullYear() < now.getFullYear()
        );
      })
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }, [entries]);

  function changeFontScale(d: number) {
    setFontScale((prev) => {
      const next = Math.min(2, Math.max(-1, prev + d));
      try {
        localStorage.setItem(FONT_KEY, String(next));
      } catch {
        /* abaikan */
      }
      return next;
    });
  }

  const proseStyle = { fontSize: `calc(1.075rem + ${fontScale * 0.125}rem)` };

  const marqueeLines = useMemo(
    () => entries.filter((e) => e.type === "POEM").slice(0, 8).map((e) => e.content.split("\n")[0]),
    [entries],
  );

  if (view === "baca" && active && immersive) {
    return (
      <div className="min-h-screen" style={{ background: "var(--bg)" }}>
        <ReadingProgress />
        {theme === "dark" && <div className="stars" aria-hidden="true" />}
        <div className="no-print mx-auto flex max-w-2xl items-center justify-between gap-2 px-5 py-4">
          <IconBtn label="Kembali" onClick={() => setImmersive(false)}>
            {strokeIcon("M19 12H5M12 19l-7-7 7-7")}
          </IconBtn>
          <span className="flex items-center gap-2" role="group" aria-label="Ukuran huruf">
            <IconBtn label="Perkecil huruf" onClick={() => changeFontScale(-1)}>
              <span className="font-semibold" style={{ fontSize: "11px" }}>A</span>
            </IconBtn>
            <IconBtn label="Perbesar huruf" onClick={() => changeFontScale(1)}>
              <span className="font-semibold" style={{ fontSize: "15px" }}>A</span>
            </IconBtn>
          </span>
          <span className="font-display text-sm opacity-70">
            Senandika<span style={{ color: "var(--accent)" }}>.</span>
          </span>
        </div>
        <article key={active.id} className="fade-in mx-auto max-w-2xl px-5 pb-20 pt-4">
          <h1 className="font-display mt-3 text-center text-4xl font-medium md:text-5xl">
            {active.title || "Tanpa judul"}
          </h1>
          <p className="mt-3 text-center text-sm opacity-60">
            {new Date(active.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
            {" · "}
            {Math.max(1, Math.round((active.content.trim() ? active.content.trim().split(/\s+/).length : 0) / 200))} menit baca
          </p>
          <div className="divider-orn my-8" aria-hidden="true"><span>✦</span></div>
          <div className="prose-read dropcap whitespace-pre-wrap" dir="auto" style={proseStyle}>{active.content}</div>
          <div className="divider-orn my-8" aria-hidden="true"><span>✦</span></div>
          <div className="no-print flex justify-center gap-2">
            <SharePanel entry={active} url={entryUrl(active.id)} icon />
            <IconBtn label="Jadikan gambar" onClick={() => setQuoteFor(active)}>
              {strokeIcon("M3 7h18v12H3zM9 11a1.6 1.6 0 1 0 0 0M3 17l5-4 4 3 4-4 5 5")}
            </IconBtn>
            <IconBtn label={speakingId === active.id ? "Hentikan" : "Dengarkan"} onClick={() => speak(active)}>
              {speakingId === active.id ? (
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />
                </svg>
              ) : (
                strokeIcon("M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14")
              )}
            </IconBtn>
          </div>
          <nav className="no-print mt-10 flex items-center justify-between gap-3 text-sm" aria-label="Tulisan lain">
            {newerEntry ? (
              <button onClick={() => openEntry(newerEntry.id, true)} className="btn-ghost px-4 py-2">
                ← Lebih baru
              </button>
            ) : <span />}
            {olderEntry ? (
              <button onClick={() => openEntry(olderEntry.id, true)} className="btn-ghost px-4 py-2">
                Lebih lama →
              </button>
            ) : <span />}
          </nav>
        </article>
        {quoteFor && <QuoteCardModal entry={quoteFor} onClose={() => setQuoteFor(null)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {["senandika", "favorit", "kenangan", "timeline", "kapsul", "buku"].includes(view) && <PageBackdrop />}
      <SiteHeader
        view={view}
        go={setView}
        theme={theme}
        onTheme={() => setThemeState(theme === "dark" ? "light" : "dark")}
        admin={admin}
        onWrite={() => openNew()}
      />

      {view === "landing" ? (
          <main className="pb-24 md:pb-8">
            <LandingHeader go={setView} lines={marqueeLines} headLines={HERO_LINES} />
            {padaHariIni.length > 0 && (
              <div className="mx-auto max-w-3xl bg-white px-4 py-14">
                <p className="eyebrow text-center">Pada hari ini</p>
                <h2 className="font-display mt-1 text-center text-2xl font-medium md:text-3xl">
                  Tahun-tahun lalu
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {padaHariIni.map((e) => {
                    const years = new Date().getFullYear() - new Date(e.createdAt).getFullYear();
                    return (
                      <button key={e.id} onClick={() => openEntry(e.id)} className="card card-lift flex items-center gap-3 p-3 text-left">
                        {e.cover ? (
                          <img
                            src={`${import.meta.env.BASE_URL}${e.cover}`}
                            alt=""
                            loading="lazy"
                            className="h-14 w-14 flex-none rounded-xl object-cover"
                          />
                        ) : (
                          <span className="mono-thumb" style={{ background: TYPE_COVER[e.type] }} aria-hidden="true">
                            {(e.title || "S").charAt(0)}
                          </span>
                        )}
                        <span>
                          <span className="font-display block leading-snug">{e.title || "Tanpa judul"}</span>
                          <span className="text-xs opacity-60">
                            {years} tahun lalu · {new Date(e.createdAt).getFullYear()}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <LandingFeatures go={setView} />
            <LandingHowItWorks go={setView} />
            <LandingQuotes entries={entries} onOpen={(id) => openEntry(id)} />
            <LandingFooter go={setView} onAdmin={() => setView("pengaturan")} />
          </main>
        ) : (
          <main className="mx-auto max-w-5xl px-4 pb-28 pt-8 md:pb-16">
        {view === "dashboard" && <DashboardView admin={admin} openNew={openNew} entries={entries} openEntry={openEntry} memories={memories} kapsulInfo={kapsulInfo} setView={setView} />}

        {(view === "senandika" || view === "favorit") && <ReadListView view={view} admin={admin} query={query} setQuery={setQuery} favList={favList} filtered={filtered} openEntry={openEntry} toggleFav={toggleFav} openEdit={openEdit} openNew={openNew} shuffle={shuffle} openBook={openBook} setView={setView} />}

        {view === "buku" && <BukuView bookList={bookList} bookIdx={bookIdx} bookDir={bookDir} bookGo={bookGo} setView={setView} />}

        {view === "tulis" && !admin && <WriteGateView setView={setView} />}

        {view === "tulis" && admin && <WriteView saveState={saveState} draft={draft} setDraft={setDraft} draftStats={draftStats} preview={preview} setPreview={setPreview} finishWriting={finishWriting} setView={setView} />}

        {view === "baca" && active && <BacaView active={active} theme={theme} proseStyle={proseStyle} entryUrl={entryUrl} setQuoteFor={setQuoteFor} speakingId={speakingId} speak={speak} setImmersive={setImmersive} changeFontScale={changeFontScale} toggleFav={toggleFav} admin={admin} openEdit={openEdit} removeEntry={removeEntry} openEntry={openEntry} olderEntry={olderEntry} setView={setView} />}

        {view === "baca" && !active && <BacaNotFoundView setView={setView} />}

        {view === "kenangan" && <KenanganView memories={memories} setMemories={setMemories} admin={admin} memorySpan={memorySpan} setView={setView} />}

        {view === "timeline" && <TimelineView entries={entries} openEntry={openEntry} setView={setView} />}

        {view === "kapsul" && <KapsulView capsules={capsules} setCapsules={setCapsules} admin={admin} setView={setView} />}

        {view === "tentang" && <TentangView />}

        {view === "pengaturan" && <PengaturanView admin={admin} setAdmin={setAdmin} setView={setView} openNew={openNew} entries={entries} memories={memories} capsules={capsules} handleReset={handleReset} drafts={drafts} openEdit={openEdit} theme={theme} setThemeState={setThemeState} setEntries={setEntries} setMemories={setMemories} setCapsules={setCapsules} />}
      </main>
      )}

      {["tulis", "baca", "tentang", "pengaturan"].includes(view) && (
      <footer className="mx-auto max-w-5xl px-4 pb-28 md:pb-12">
        <div className="divider-orn" aria-hidden="true"><span>✦</span></div>
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-lg">Senandika<span style={{ color: "var(--accent)" }}>.</span></p>
            <p className="text-xs opacity-60">Tempat kata-kata yang tak sempat terucap menemukan rumah.</p>
          </div>
          <div className="flex gap-2 text-sm">
            <button onClick={() => setView("kapsul")} className="underline underline-offset-4 opacity-70">Kapsul</button>
            <button onClick={() => setView("tentang")} className="underline underline-offset-4 opacity-70">Tentang</button>
            <button onClick={() => setView("favorit")} className="underline underline-offset-4 opacity-70">Favorit</button>
            <button onClick={() => setView("pengaturan")} className="underline underline-offset-4 opacity-70">
              {admin ? "Admin" : "Masuk admin"}
            </button>
          </div>
        </div>
      </footer>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-10 border-t md:hidden" style={{ background: "var(--surface)" }} aria-label="Navigasi seluler">
        <div className="grid grid-cols-4 text-xs">
          {[
            { id: "senandika", label: "Koleksi" },
            ...(admin
              ? [{ id: "tulis", label: "+ Tulis" }]
              : [{ id: "timeline", label: "Timeline" }]),
            { id: "kenangan", label: "Kenangan" },
            { id: "pengaturan", label: "Saya" },
          ].map((n) =>
            n.id === "tulis" ? (
              <button key={n.id} onClick={() => openNew()} className="flex justify-center" aria-label="Tulis baru">
                <span className="fab-center" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14 M5 12h14" />
                  </svg>
                </span>
              </button>
            ) : (
              <button
                key={n.id}
                onClick={() => setView(n.id as View)}
                className={`py-3 ${view === n.id ? "font-bold" : "opacity-70"}`}
              >
                {n.label}
              </button>
            ),
          )}
        </div>
      </nav>

      {sheetOpen && admin && (
        <WriteSheet
          onPick={(t) => openNew(t)}
          onMemory={() => {
            setSheetOpen(false);
            setView("kenangan");
          }}
          onClose={() => setSheetOpen(false)}
        />
      )}
      {quoteFor && <QuoteCardModal entry={quoteFor} onClose={() => setQuoteFor(null)} />}
    </div>
  );
}

