import type { Entry, View } from "../types";
import BookView from "../components/BookView";
import LandingFooter from "../components/landing/LandingFooter";

export default function BukuView({ bookList, bookIdx, bookDir, bookGo, setView }: {
  bookList: Entry[];
  bookIdx: number;
  bookDir: number;
  bookGo: (d: number) => void;
  setView: (v: View) => void;
}) {
  return (
    <>
    <section className="fade-in mx-auto w-full max-w-4xl">
      <BookView
        list={bookList}
        idx={bookIdx}
        dir={bookDir}
        onPrev={() => bookGo(-1)}
        onNext={() => bookGo(1)}
        onClose={() => setView("senandika")}
      />
    </section>
    <LandingFooter go={setView} onAdmin={() => setView("pengaturan")} />
    </>
  );
}
