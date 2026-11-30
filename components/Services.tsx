import {
  FileText,
  BookOpen,
  BarChart3,
  Code2,
  ArrowUpRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import AnimatedCounter from "./AnimatedCounter";

const WHATSAPP_URL =
  "https://wa.me/6281200008920?text=Halo%20Admin%20RuangTugas%2C%20saya%20ingin%20tanya%20layanan%20dan%20biaya%20tugas.";

const SERVICES = [
  {
    icon: FileText,
    title: "Jasa Tugas Kuliah",
    description:
      "Makalah, esai, resume buku, studi kasus, review jurnal, dan laporan praktikum berbagai jurusan.",
    tag: "Mulai 24 Jam",
  },
  {
    icon: BookOpen,
    title: "Jasa Tugas KTI",
    description:
      "Pendampingan penyusunan proposal, artikel ilmiah, tinjauan pustaka, hingga tugas akhir terstruktur.",
    tag: "Sitasi Rapi",
  },
  {
    icon: BarChart3,
    title: "Jasa Tugas Olah Data",
    description:
      "Pengolahan data statistik SPSS, Excel, uji validitas, regresi, serta interpretasi hasil Bab 4.",
    tag: "Akurat & Jelas",
  },
  {
    icon: Code2,
    title: "Jasa Tugas Lainnya",
    description:
      "Pembuatan program web, Python, basis data SQL, diagram UML, dan desain slide PowerPoint.",
    tag: "Siap Presentasi",
  },
];

export default function Services() {
  return (
    <>
      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-b border-rose-100 bg-surface py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="text-xs font-bold tracking-[0.2em] text-cherry uppercase">
                Kategori Layanan
              </p>
              <h2
                id="services-heading"
                className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Layanan Jasa Tugas Lengkap
              </h2>
              <p className="text-base text-muted">
                Pilih kategori tugas yang Anda butuhkan dan konsultasikan
                detailnya langsung bersama admin.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <ScrollReveal key={service.title} delayMs={idx * 90} variant="scale">
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-rose-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cherry/40 hover:shadow-xl hover:shadow-burgundy/10">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blush text-cherry transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-burgundy border border-rose-100">
                          {service.tag}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-rose-100 pt-4">
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-cherry transition-colors hover:text-burgundy"
                      >
                        Pesan via WhatsApp
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-label="Milestone Pencapaian"
        className="bg-gradient-to-r from-wine via-burgundy to-cherry py-14 text-white"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            <ScrollReveal delayMs={0} variant="scale">
              <div className="space-y-1">
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter target={1500} suffix="+" />
                </p>
                <p className="text-xs font-medium text-rose-100 sm:text-sm">
                  Tugas Terselesaikan
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80} variant="scale">
              <div className="space-y-1">
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter target={98} suffix="%" />
                </p>
                <p className="text-xs font-medium text-rose-100 sm:text-sm">
                  Tepat Waktu Deadline
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={160} variant="scale">
              <div className="space-y-1">
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter target={4.9} decimals={1} suffix="/5" />
                </p>
                <p className="text-xs font-medium text-rose-100 sm:text-sm">
                  Rating Kepuasan Klien
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={240} variant="scale">
              <div className="space-y-1">
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  24/7
                </p>
                <p className="text-xs font-medium text-rose-100 sm:text-sm">
                  Admin Siap Merespon
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
