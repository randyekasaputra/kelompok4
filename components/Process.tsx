import { MessageCircle, FileUp, Wallet } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const STEPS = [
  {
    number: "Langkah 1",
    icon: MessageCircle,
    title: "Hubungi Kami",
    description:
      "Klik tombol Chat Admin via WhatsApp atau isi formulir kontak untuk memulai konsultasi.",
  },
  {
    number: "Langkah 2",
    icon: FileUp,
    title: "Kirim Tugas & Diskusi",
    description:
      "Kirimkan deskripsi tugas, rubrik penilaian, format yang diminta, dan batas deadline.",
  },
  {
    number: "Langkah 3",
    icon: Wallet,
    title: "Estimasi Biaya & Pengerjaan",
    description:
      "Setelah estimasi biaya disepakati, tim langsung mengerjakan tugas hingga selesai tepat waktu.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-rose-100 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <p className="text-xs font-bold tracking-[0.2em] text-cherry uppercase">
              Cara Memesan
            </p>
            <h2
              id="process-heading"
              className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Bagaimana Cara Memesan Jasa Tugas?
            </h2>
            <p className="text-base text-muted">
              Tiga langkah praktis dari konsultasi awal hingga hasil tugas siap
              dikumpulkan.
            </p>
          </div>
        </ScrollReveal>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <ScrollReveal key={step.number} delayMs={idx * 100} variant="up">
                <li className="group h-full rounded-2xl border border-rose-100 bg-surface/70 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-cherry/30 hover:bg-white hover:shadow-xl hover:shadow-burgundy/10">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-cherry px-3 py-1 text-xs font-bold text-white transition-transform duration-300 group-hover:scale-105">
                      {step.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-burgundy transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </li>
              </ScrollReveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
