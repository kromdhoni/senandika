import type { Entry, View } from "../types";
import PageHero from "../components/PageHero";
import TimelineList from "../components/TimelineList";
import LandingFooter from "../components/landing/LandingFooter";

export default function TimelineView({ entries, openEntry, setView }: {
  entries: Entry[];
  openEntry: (id: string, full?: boolean) => void;
  setView: (v: View) => void;
}) {
  return (
    <>
    <section className="fade-in mx-auto max-w-5xl">
      <PageHero
        tone="dark"
        pill="Jejak waktu"
        title={<>Linimasa <em className="font-playfair italic opacity-60">cerita</em></>}
        sub="Perjalanan cerita berdasarkan waktu."
      />
      <div className="band mt-6 p-4 sm:p-6">
      <div className="mx-auto max-w-2xl">
      <TimelineList entries={entries} onOpen={(id) => openEntry(id)} />
      </div>
      </div>
    </section>
      <LandingFooter go={setView} onAdmin={() => setView("pengaturan")} />
      </>
  );
}
