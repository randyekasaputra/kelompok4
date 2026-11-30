"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

type LegalDoc = "privacy" | "terms" | null;

const WHATSAPP_URL =
  "https://wa.me/6281200008920?text=Halo%20Admin%20RuangTugas%2C%20saya%20ingin%20konsultasi%20pengerjaan%20tugas.";

const FOOTER_NAV = [
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Layanan", href: "#services" },
  { label: "Cara Pesan", href: "#process" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#contact" },
];

export default function Footer() {
  const [activeLegal, setActiveLegal] = useState<LegalDoc>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveLegal(null);
    };
    if (activeLegal) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLegal]);

  return (
    <>
      <footer className="border-t border-rose-200 bg-wine text-rose-100">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-base font-bold text-white">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cherry text-xs font-extrabold text-white">
                  RT
                </span>
                <span>RuangTugas</span>
              </div>
              <p className="text-xs text-rose-200/80">
                Jasa tugas kuliah, KTI, olah data, presentasi, dan coding —
                cepat, rapi &amp; terpercaya.
              </p>
            </div>

            <nav aria-label="Navigasi Footer" className="flex flex-wrap items-center gap-5">
              {FOOTER_NAV.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-rose-100/80 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-rose-200"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </nav>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-rose-200/75 sm:flex-row sm:items-center">
            <p>&copy; 2026 RuangTugas. Hak cipta dilindungi.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setActiveLegal("privacy")}
                className="hover:text-white"
              >
                Kebijakan Privasi
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal("terms")}
                className="hover:text-white"
              >
                Syarat &amp; Ketentuan
              </button>
            </div>
          </div>
        </div>

        {activeLegal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-wine/70 p-4 backdrop-blur-sm"
            onClick={() => setActiveLegal(null)}
          >
            <div
              className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-ink shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-rose-100 pb-3">
                <h3 id="legal-modal-title" className="text-base font-bold text-burgundy">
                  {activeLegal === "privacy"
                    ? "Kebijakan Privasi"
                    : "Syarat & Ketentuan"}
                </h3>
                <button
                  type="button"
                  aria-label="Tutup jendela"
                  onClick={() => setActiveLegal(null)}
                  className="rounded-md p-1 text-muted hover:bg-surface hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {activeLegal === "privacy" ? (
                  <p>
                    RuangTugas menjaga kerahasiaan data pengguna. Halaman ini
                    adalah proyek frontend demo sehingga tidak mengirim atau
                    menyimpan data pribadi ke server eksternal.
                  </p>
                ) : (
                  <p>
                    Estimasi waktu pengerjaan dan revisi mengikuti kesepakatan
                    awal sebelum tugas mulai dikerjakan. Halaman ini berfungsi
                    sebagai antarmuka demo.
                  </p>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveLegal(null)}
                  className="rounded-lg bg-cherry px-4 py-2 text-xs font-semibold text-white hover:bg-cherry-dark"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Admin RuangTugas via WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-cherry px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-burgundy/30 transition-transform hover:scale-105 hover:bg-cherry-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Chat Admin WA</span>
      </a>
    </>
  );
}
