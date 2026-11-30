import { Quote, Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const TESTIMONIALS = [
  {
    name: "Aulia R.",
    major: "Mahasiswa Manajemen",
    quote:
      "Makalahnya rapi banget, daftar pustaka sesuai format APA dan selesai sehari sebelum deadline. Adminnya juga fast response.",
  },
  {
    name: "Dimas P.",
    major: "Mahasiswa Teknik Informatika",
    quote:
      "Bantu banget pas tugas web & basis data numpuk barengan UTS. Kodenya bersih dan dikasih penjelasan singkat alurnya.",
  },
  {
    name: "Nadia K.",
    major: "Mahasiswa Psikologi",
    quote:
      "Olah data SPSS dan interpretasi Bab 4 jelas dan mudah dipahami. Privasi juga aman, rekomended buat yang lagi kejar deadline.",
  },
];

export default function About() {
  return (
    <section
      id="testimoni"
      aria-labelledby="testimoni-heading"
      className="border-b border-rose-100 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <p className="text-xs font-bold tracking-[0.2em] text-cherry uppercase">
              Testimoni Pelanggan
            </p>
            <h2
              id="testimoni-heading"
              className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Dipercaya Mahasiswa Berbagai Jurusan
            </h2>
            <p className="text-base text-muted">
              Ulasan nyata dari klien yang telah menggunakan layanan RuangTugas.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <ScrollReveal key={item.name} delayMs={idx * 90}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-rose-100 bg-white p-7 shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-cherry">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-cherry text-cherry"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-rose-200" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-relaxed text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-rose-100 pt-4">
                  <p className="text-sm font-bold text-burgundy">{item.name}</p>
                  <p className="text-xs text-muted">{item.major}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
