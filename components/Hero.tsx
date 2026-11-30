import { ArrowRight, CheckCircle2, MessageCircle, Star, ShieldCheck } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const WHATSAPP_URL =
  "https://wa.me/6281200008920?text=Halo%20Admin%20RuangTugas%2C%20saya%20ingin%20konsultasi%20pengerjaan%20tugas%20kuliah.";

const MAJORS = [
  "Manajemen",
  "Teknik & Informatika",
  "Hukum",
  "Akuntansi & Ekonomi",
  "Kedokteran & Kesehatan",
  "Ilmu Komunikasi",
  "Statistika",
  "Psikologi",
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-rose-100 bg-gradient-to-b from-white via-[#FFF7F9] to-surface"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-blush/70 px-3.5 py-1 text-xs font-semibold text-burgundy">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cherry opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cherry" />
            </span>
            <ShieldCheck className="h-3.5 w-3.5 text-cherry" aria-hidden="true" />
            Jasa Tugas Kuliah Terpercaya • Layanan 24 Jam
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]"
          >
            Jasa Tugas Kuliah{" "}
            <span className="text-cherry">Cepat, Rapi &amp; Profesional.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Solusi pengerjaan tugas kuliah, KTI, olah data, presentasi, hingga
            pemrograman untuk berbagai jurusan. Hasil orisinal, bebas plagiasi,
            dan tepat deadline.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {MAJORS.map((major) => (
              <span
                key={major}
                className="rounded-md border border-rose-200/80 bg-white px-2.5 py-1 text-xs font-medium text-burgundy"
              >
                {major}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cherry px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-cherry/20 transition-all hover:bg-cherry-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat Admin Sekarang
            </a>

            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-white px-6 py-3.5 text-sm font-semibold text-burgundy transition-colors hover:bg-blush/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 sm:w-auto"
            >
              Lihat Layanan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="animate-float-slow rounded-2xl border border-rose-200 bg-white p-6 shadow-xl shadow-burgundy/10">
            <div className="flex items-center justify-between border-b border-rose-100 pb-4">
              <div>
                <p className="text-sm font-bold text-ink">
                  Estimasi &amp; Kualitas Terjamin
                </p>
                <p className="text-xs text-muted">
                  Dipercaya mahasiswa dari berbagai kampus
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-blush px-2.5 py-1 text-xs font-bold text-cherry">
                <Star className="h-3.5 w-3.5 fill-cherry text-cherry" aria-hidden="true" />
                4.9/5
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-rose-100 bg-surface p-4">
                <p className="text-2xl font-extrabold text-burgundy">
                  <AnimatedCounter target={1500} suffix="+" />
                </p>
                <p className="mt-0.5 text-xs text-muted">Tugas Terselesaikan</p>
              </div>
              <div className="rounded-xl border border-rose-100 bg-surface p-4">
                <p className="text-2xl font-extrabold text-cherry">24 Jam</p>
                <p className="mt-0.5 text-xs text-muted">Siap Deadline Mepet</p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-xs text-ink">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cherry" aria-hidden="true" />
                <span>Bebas plagiasi &amp; format sitasi rapi (APA, IEEE, dll)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cherry" aria-hidden="true" />
                <span>Privasi identitas &amp; dokumen 100% aman</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cherry" aria-hidden="true" />
                <span>Gratis konsultasi &amp; garansi revisi sesuai arahan</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
