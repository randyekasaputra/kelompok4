"use client";

import { useState } from "react";
import { ChevronDown, Tag, MessageCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const WHATSAPP_URL =
  "https://wa.me/6281200008920?text=Halo%20Admin%20RuangTugas%2C%20saya%20ingin%20tanya%20daftar%20harga%20jasa%20tugas.";

const FAQ_ITEMS = [
  {
    id: "confidentiality",
    question: "Apakah privasi dan data tugas saya aman?",
    answer:
      "Ya. Identitas klien, file tugas, dan riwayat diskusi dijaga kerahasiaannya sepenuhnya serta tidak pernah dibagikan kepada pihak mana pun.",
  },
  {
    id: "deadline",
    question: "Berapa lama waktu pengerjaan tugas?",
    answer:
      "Durasi pengerjaan menyesuaikan tingkat kesulitan dan panjang tugas, mulai dari layanan kilat 24 jam hingga pengerjaan terjadwal beberapa hari.",
  },
  {
    id: "revisions",
    question: "Apakah tersedia garansi revisi?",
    answer:
      "Tersedia. Jika ada bagian yang belum sesuai dengan instruksi atau rubrik awal yang Anda kirimkan, tim kami siap melakukan revisi.",
  },
  {
    id: "pricing",
    question: "Bagaimana sistem penentuan harga jasa tugas?",
    answer:
      "Biaya dihitung transparan berdasarkan jenis tugas, tingkat kerumitan, jumlah halaman/fitur, dan tenggat waktu. Estimasi harga disepakati sebelum pengerjaan dimulai.",
  },
  {
    id: "subjects",
    question: "Jurusan atau bidang apa saja yang dilayani?",
    answer:
      "Kami melayani berbagai jurusan seperti Manajemen, Akuntansi, Ekonomi, Hukum, Teknik, Informatika, Kedokteran, Psikologi, Komunikasi, Statistika, dan lainnya.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-rose-100 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5 space-y-6">
          <ScrollReveal>
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-[0.2em] text-cherry uppercase">
                Informasi &amp; Harga
              </p>
              <h2
                id="faq-heading"
                className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Frequently Asked Questions
              </h2>
              <p className="text-base text-muted">
                Jawaban atas pertanyaan umum seputar privasi, deadline, dan
                estimasi harga jasa tugas.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={120}>
            <div className="rounded-2xl border border-rose-200 bg-surface p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blush text-cherry">
                  <Tag className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-ink">
                  Harga Jasa Tugas
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Tarif fleksibel ramah mahasiswa. Kirimkan instruksi tugas Anda
                untuk mendapatkan penawaran harga terbaik sesuai tingkat
                kesulitan dan deadline.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-cherry hover:text-burgundy"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Cek Estimasi Harga via WhatsApp
              </a>
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-7">
          <ScrollReveal delayMs={100}>
            <div className="divide-y divide-rose-100 rounded-2xl border border-rose-200 bg-white px-6 shadow-sm">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-bold text-ink transition-colors hover:text-cherry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry sm:text-base"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-cherry" : ""
                          }`}
                        />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-5 pr-6"
                    >
                      <p className="text-sm leading-relaxed text-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
