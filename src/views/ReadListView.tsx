import { Search } from "lucide-react";
import type { Entry, View } from "../types";
import { IconBtn } from "../components/IconBtn";
import { strokeIcon } from "../components/strokeIcon";
import { TYPE_COVER, TYPE_ICON } from "../lib/constants";
import PageHero from "../components/PageHero";
import LandingFooter from "../components/landing/LandingFooter";

export default function ReadListView({ view, admin, query, setQuery, favList, filtered, openEntry, toggleFav, openEdit, openNew, shuffle, openBook, setView }: {
  view: View;
  admin: boolean;
  query: string;
  setQuery: (v: string) => void;
  favList: Entry[];
  filtered: Entry[];
  openEntry: (id: string, full?: boolean) => void;
  toggleFav: (id: string) => void;
  openEdit: (e: Entry) => void;
  openNew: () => void;
  shuffle: () => void;
  openBook: () => void;
  setView: (v: View) => void;
}) {
  return (
    <>
    <section className="fade-in mx-auto max-w-5xl">
      <PageHero
        tone="dark"
        pill={view === "favorit" ? "Penanda pribadi" : "Senandika"}
        title={
          view === "favorit" ? (
            <>Favorit <em className="font-playfair italic opacity-60">pilihan</em></>
          ) : (
            <>Koleksi <em className="font-playfair italic opacity-60">tulisan</em></>
          )
        }
        sub={
          view === "favorit"
            ? "Tulisan yang kamu tandai di peramban ini."
            : "Cari cerita, kenangan, atau kata yang pernah tertulis di sini."
        }
      />
      {admin && view !== "favorit" && (
        <div className="mt-4 text-center">
          <button onClick={() => openNew()} className="btn-primary px-5 py-2 text-sm">+ Tulis</button>
        </div>
      )}
      <div className="band mt-6 p-4 sm:p-6">
      <div className="searchbar">
        <Search className="h-5 w-5 flex-none opacity-50" aria-hidden="true" />
        <input
          className="searchinput"
          placeholder='Cari "ibu"'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Pencarian tulisan"
        />
        <IconBtn label="Kocok: buka tulisan acak" onClick={shuffle}>
          {strokeIcon("M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5")}
        </IconBtn>
        <IconBtn label="Mode buku" onClick={openBook}>
          {strokeIcon("M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5z")}
        </IconBtn>
      </div>
      <div className="stagger mt-6 grid gap-4 sm:grid-cols-2">
        {(view === "favorit" ? favList : filtered).map((e, i) => {
          const featured = i === 0;
          const limit = featured ? 200 : 120;
          const Icon = TYPE_ICON[e.type];
          return (
          <article key={e.id} className={`card card-lift overflow-hidden${featured ? " sm:col-span-2" : ""}`} style={{ ["--i" as string]: Math.min(i, 6) }}>
            {e.cover ? (
              <img
                src={`${import.meta.env.BASE_URL}${e.cover}`}
                alt=""
                loading="lazy"
                className={featured ? "h-56 w-full object-cover transition-transform duration-700 hover:scale-[1.03] sm:h-72" : "h-36 w-full object-cover transition-transform duration-700 hover:scale-[1.04]"}
              />
            ) : (
              <div className="cover-band" style={{ background: TYPE_COVER[e.type] }} aria-hidden="true" />
            )}
            <div className={featured ? "p-6 md:p-8" : "p-5"}>
            <span className="sheet-icon mb-4" aria-hidden="true">
              <Icon className="h-5 w-5" strokeWidth={2} />
            </span>
            <button className="block w-full text-left" onClick={() => openEntry(e.id)}>
              <span className={featured ? "font-onest mt-1 block text-2xl font-semibold tracking-[-0.8px] md:text-3xl" : "font-onest mt-1 block text-xl font-semibold tracking-[-0.8px]"}>{e.title || "Tanpa judul"}</span>
              <span className="mt-1 block text-sm opacity-70">{e.content.slice(0, limit)}{e.content.length > limit ? "…" : ""}</span>
              {admin && e.status === "draft" && (
                <span className="chip mt-2">Draft · tersimpan otomatis</span>
              )}
            </button>
            <div className="mt-3 flex gap-2 text-sm">
              <button onClick={() => toggleFav(e.id)} className="btn-mini" aria-label="Tandai favorit">
                {e.isFavorite ? "★ Favorit" : "☆ Tandai"}
              </button>
              {admin && <button onClick={() => openEdit(e)} className="btn-mini">Ubah</button>}
            </div>
            </div>
          </article>
          );
        })}
        {(view === "favorit" ? favList : filtered).length === 0 && (
          <div className="card p-8 text-center">
            <p className="font-display text-xl">Belum ada cerita di sini.</p>
            <p className="mt-1 text-sm opacity-70">
              {admin ? "Mungkin ada sesuatu yang ingin kamu tuliskan hari ini." : "Koleksi ini masih disiapkan pemiliknya. Kembali lagi nanti."}
            </p>
            {admin && <button onClick={() => openNew()} className="btn-primary mt-4">Mulai Menulis</button>}
          </div>
        )}
      </div>
      </div>
    </section>
      <LandingFooter go={setView} onAdmin={() => setView("pengaturan")} />
      </>
  );
}
