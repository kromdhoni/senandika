import { Lock, MailOpen } from "lucide-react";
import type { Capsule, View } from "../types";
import PageHero from "../components/PageHero";
import CapsuleForm from "../components/CapsuleForm";
import { daysUntilOpen, formatDateLong, isCapsuleOpen } from "../lib/utils";
import LandingFooter from "../components/landing/LandingFooter";

export default function KapsulView({ capsules, setCapsules, admin, setView }: {
  capsules: Capsule[];
  setCapsules: (updater: Capsule[] | ((prev: Capsule[]) => Capsule[])) => void;
  admin: boolean;
  setView: (v: View) => void;
}) {
  return (
    <>
    <section className="fade-in mx-auto max-w-5xl">
      <PageHero
        tone="dark"
        pill="Kapsul waktu"
        title={<>Surat masa <em className="font-playfair italic opacity-60">depan</em></>}
        sub="Tulis pesan untuk dirimu di masa depan. Dibuka kembali saat waktunya tiba. Kapsul tersimpan di peramban ini saja."
      />
      {admin && (
        <div className="mx-auto mt-6 max-w-2xl">
          <CapsuleForm onAdd={(k) => setCapsules((p) => [k, ...p])} />
        </div>
      )}
      <div className="band mx-auto mt-6 grid max-w-2xl gap-3 p-4 sm:p-6">
        {[...capsules]
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .map((k) =>
            isCapsuleOpen(k) ? (
              <article key={k.id} className="card card-lift p-5">
                <p className="eyebrow">Dibuka {formatDateLong(`${k.openDate}T00:00:00`)}</p>
                <span className="sheet-icon mb-3 mt-3" aria-hidden="true">
                  <MailOpen className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="font-onest mt-1 text-xl font-semibold tracking-[-0.8px]">{k.title}</h3>
                <p className="prose-read mt-2 whitespace-pre-wrap text-[1rem]" dir="auto">{k.message}</p>
                {admin && (
                  <button onClick={() => setCapsules((p) => p.filter((x) => x.id !== k.id))} className="btn-mini mt-3">
                    Hapus
                  </button>
                )}
              </article>
            ) : (
              <div key={k.id} className="card p-5 opacity-90">
                <p className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-60">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Terkunci · dibuka {formatDateLong(`${k.openDate}T00:00:00`)}
                </p>
                <h3 className="font-onest mt-1 text-xl font-semibold tracking-[-0.8px]">{k.title}</h3>
                <p className="mt-1 text-sm opacity-70">
                  {daysUntilOpen(k) <= 0 ? "Waktunya hampir tiba." : `${daysUntilOpen(k)} hari lagi.`} Ada pesan dari masa lalu menunggumu.
                </p>
              </div>
            ),
          )}
        {capsules.length === 0 && (
          <p className="opacity-70">
            {admin ? "Belum ada kapsul. Tulis pesan pertamamu untuk masa depan di atas." : "Belum ada kapsul waktu di sini."}
          </p>
        )}
      </div>
    </section>
      <LandingFooter go={setView} onAdmin={() => setView("pengaturan")} />
      </>
  );
}
