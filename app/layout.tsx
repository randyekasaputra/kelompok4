import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RuangTugas — Jasa Tugas Kuliah Cepat, Rapi & Profesional",
  description:
    "Penyedia jasa tugas kuliah, KTI, olah data, presentasi, dan coding dengan hasil rapi, bebas plagiasi, dan layanan 24 jam. Oleh Muhammad Rajikh Nashirul Khaqqi (231240001356).",
  keywords: [
    "jasa tugas kuliah",
    "joki tugas",
    "jasa makalah",
    "jasa olah data",
    "jasa kti",
    "RuangTugas",
  ],
  openGraph: {
    title: "RuangTugas — Jasa Tugas Kuliah Cepat, Rapi & Profesional",
    description:
      "Layanan bantuan tugas kuliah, KTI, olah data, dan pemrograman oleh tim profesional.",
    type: "website",
    locale: "id_ID",
    siteName: "RuangTugas",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FFFBFC] text-ink selection:bg-cherry selection:text-white">
        {children}
      </body>
    </html>
  );
}
