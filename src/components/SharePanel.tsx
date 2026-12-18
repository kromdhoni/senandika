import { useState } from "react";
import type { Entry } from "../types";
import { IconBtn } from "./IconBtn";

/** Tombol bagikan: Web Share API bila ada, opsi manual (WA/TG/X/salin) bila tidak. */
export default function SharePanel({ entry, url, icon }: { entry: Entry; url: string; icon?: boolean }) {
  const [showOptions, setShowOptions] = useState(false);
  const [copied, setCopied] = useState(false);
  const title = entry.title || "Tanpa judul";
  const excerpt = entry.content.split("\n").slice(0, 4).join("\n");
  const text = `“${title}” · Senandika\n\n${excerpt}\n\nBaca selengkapnya: ${url}`;

  async function nativeShare() {
    const nav = navigator as Navigator & {
      share?: (d: { title?: string; text?: string; url?: string }) => Promise<void>;
    };
    if (nav.share) {
      try {
        await nav.share({ title: `${title} · Senandika`, text, url });
        return;
      } catch {
        /* dibatalkan / gagal → tampilkan opsi manual */
      }
    }
    setShowOptions((v) => !v);
  }

  async function copyLink() {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* abaikan */
    }
  }

  const wa = `https://wa.me/?text=${encodeURIComponent(text)}`;
  const tg = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`“${title}” · Senandika`)}`;
  const x = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`“${title}” · Senandika`)}&url=${encodeURIComponent(url)}`;

  return (
    <div>
      {icon ? (
        <IconBtn label="Bagikan" onClick={nativeShare}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" />
          </svg>
        </IconBtn>
      ) : (
        <button onClick={nativeShare} className="btn-primary px-5 py-2 text-sm">
          Bagikan
        </button>
      )}
      {showOptions && (
        <div className="card mt-2 flex flex-wrap gap-2 p-3 text-sm">
          <a href={wa} target="_blank" rel="noreferrer" className="btn-ghost px-4 py-2">WhatsApp</a>
          <a href={tg} target="_blank" rel="noreferrer" className="btn-ghost px-4 py-2">Telegram</a>
          <a href={x} target="_blank" rel="noreferrer" className="btn-ghost px-4 py-2">X</a>
          <button onClick={copyLink} className="btn-ghost px-4 py-2">
            {copied ? "Tautan disalin." : "Salin tautan"}
          </button>
        </div>
      )}
    </div>
  );
}