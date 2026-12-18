import type { Entry, View } from "../types";
import { HERO_LINES, TYPE_COVER } from "../lib/constants";
import LandingFeatures from "../components/landing/LandingFeatures";
import LandingFooter from "../components/landing/LandingFooter";
import LandingHeader from "../components/landing/LandingHeader";
import LandingHowItWorks from "../components/landing/LandingHowItWorks";
import LandingQuotes from "../components/landing/LandingQuotes";

export default function LandingView({ setView, marqueeLines, padaHariIni, entries, openEntry }: {
  setView: (v: View) => void;
  marqueeLines: string[];
  padaHariIni: Entry[];
  entries: Entry[];
  openEntry: (id: string, full?: boolean) => void;
}) {
  return (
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
  );
}
