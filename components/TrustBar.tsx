import {
  Layers,
  Lock,
  Clock,
  Users,
  CheckCircle2,
  BadgePercent,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const FEATURES = [
  {
    icon: Layers,
    title: "Serba Bisa",
    description:
      "Melayani berbagai jurusan dari Manajemen, Hukum, Teknik, Kedokteran, Komunikasi, hingga Statistika.",
  },
  {
    icon: Lock,
    title: "Privasi dan Keamanan",
    description:
      "Identitas klien, file tugas, dan riwayat konsultasi dijaga sepenuhnya rahasia dan aman.",
  },
  {
    icon: Clock,
    title: "Layanan Cepat 24 Jam",
    description:
      "Siap membantu pengerjaan tugas dengan tenggat waktu mepet agar selesai sebelum deadline.",
  },
  {
    icon: Users,
    title: "Tim Profesional",
    description:
      "Dikerjakan oleh tim berpengalaman sesuai bidang ilmu masing-masing dengan hasil tertata.",
  },
  {
    icon: CheckCircle2,
    title: "Bebas Plagiasi",
    description:
      "Penulisan orisinal dengan struktur argumentasi jelas, sitasi rapi, dan pengecekan kualitas.",
  },
  {
    icon: BadgePercent,
    title: "Harga Terjangkau",
    description:
      "Estimasi biaya bersahabat untuk mahasiswa dan transparan sejak awal sebelum pengerjaan.",
  },
];

export default function TrustBar() {
  return (
    <section
      id="keunggulan"
      aria-labelledby="keunggulan-heading"
      className="border-b border-rose-100 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <p className="text-xs font-bold tracking-[0.2em] text-cherry uppercase">
              Keunggulan Kami
            </p>
            <h2
              id="keunggulan-heading"
              className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Mengapa Memilih Kami?
            </h2>
            <p className="text-base text-muted">
              Kombinasi kecepatan, kerapian hasil, dan keamanan privasi untuk
              mendukung kebutuhan akademik Anda.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delayMs={idx * 70} variant="scale">
                <div className="group h-full rounded-2xl border border-rose-100 bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-cherry/30 hover:bg-white hover:shadow-xl hover:shadow-burgundy/10">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blush text-cherry transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
