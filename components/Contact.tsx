"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const WHATSAPP_URL =
  "https://wa.me/6281200008920?text=Halo%20Admin%20RuangTugas%2C%20saya%20tertarik%20menggunakan%20jasa%20tugas%20kuliah.";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = "Masukkan nama lengkap (minimal 2 karakter).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = "Masukkan alamat email yang valid.";
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = "Masukkan jenis tugas atau subjek singkat.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message =
        "Tuliskan detail tugas dan deadline minimal 10 karakter.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedDemo(false);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 650));

    setIsSubmitting(false);
    setSubmittedDemo(true);
    setForm(INITIAL_FORM);
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-14">
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-wine via-burgundy to-cherry p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Tertarik Menggunakan Jasa Tugas Kuliah Kami?
              </h2>
              <p className="text-sm text-rose-100 sm:text-base">
                Hubungi admin sekarang untuk konsultasi gratis dan estimasi
                pengerjaan tercepat.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-burgundy shadow-sm transition-transform hover:scale-[1.02] hover:bg-rose-50 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-cherry" aria-hidden="true" />
              Hubungi Admin via WA
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <ScrollReveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-[0.2em] text-cherry uppercase">
                Formulir Konsultasi
              </p>
              <h3
                id="contact-heading"
                className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Kirim Detail Tugas Anda
              </h3>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Atau kirimkan detail tugas beserta tenggat waktu melalui
                formulir di samping.
              </p>
            </div>

            <div className="space-y-4 border-t border-rose-200 pt-6 text-sm text-muted">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blush text-cherry">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-muted">Email</p>
                  <p className="font-semibold text-ink">
                    halo@ruangtugas.example
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blush text-cherry">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-muted">Jam Operasional</p>
                  <p className="font-semibold text-ink">
                    24 Jam (Respon Cepat Admin)
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm sm:p-8">
              {submittedDemo && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-blush/60 p-4 text-ink"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-cherry"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5 text-sm">
                    <p className="font-bold text-burgundy">
                      Permintaan demo berhasil divalidasi
                    </p>
                    <p className="text-muted">
                      Formulir ini hanya pratinjau antarmuka (demo). Untuk
                      konsultasi langsung, gunakan tombol Hubungi Admin via WA.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-sm font-semibold text-ink"
                    >
                      Nama lengkap
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "contact-full-name-error" : undefined
                      }
                      placeholder="Muhammad Rajikh"
                      className="mt-1.5 w-full rounded-lg border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 transition-colors focus:border-cherry focus:outline-none focus:ring-2 focus:ring-cherry/20"
                    />
                    {errors.fullName && (
                      <p
                        id="contact-full-name-error"
                        className="mt-1 text-xs font-medium text-cherry"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      placeholder="rajikh@example.com"
                      className="mt-1.5 w-full rounded-lg border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 transition-colors focus:border-cherry focus:outline-none focus:ring-2 focus:ring-cherry/20"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1 text-xs font-medium text-cherry"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-ink"
                  >
                    Jenis tugas
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                    placeholder="Contoh: Makalah Manajemen / Olah Data SPSS"
                    className="mt-1.5 w-full rounded-lg border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 transition-colors focus:border-cherry focus:outline-none focus:ring-2 focus:ring-cherry/20"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1 text-xs font-medium text-cherry"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-ink"
                  >
                    Detail &amp; deadline
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    placeholder="Tuliskan deskripsi singkat tugas, jumlah halaman/fitur, dan tanggal deadline."
                    className="mt-1.5 w-full resize-y rounded-lg border border-rose-200 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 transition-colors focus:border-cherry focus:outline-none focus:ring-2 focus:ring-cherry/20"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1 text-xs font-medium text-cherry"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                  <p className="text-xs text-muted">
                    Formulir demo — validasi sisi klien.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cherry px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cherry-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Memvalidasi...
                      </>
                    ) : (
                      "Kirim Detail Tugas"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
