"use client";

import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/6281200008920?text=Halo%20Admin%20RuangTugas%2C%20saya%20ingin%20konsultasi%20jasa%20tugas.";

const NAV_LINKS = [
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Layanan", href: "#services" },
  { label: "Cara Pesan", href: "#process" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-sm"
          : "bg-white border-b border-rose-100/80"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
        <a
          href="#"
          className="flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded-md"
        >
          <span className="flex items-center gap-2.5 text-base font-bold tracking-tight text-burgundy">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cherry to-burgundy text-xs font-extrabold text-white shadow-sm">
              RT
            </span>
            <span>RuangTugas</span>
          </span>
          <span className="text-xs font-medium text-muted leading-tight">
            Muhammad Rajikh Nashirul Khaqqi &bull; NIM: 231240001356
          </span>
        </a>

        <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-cherry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded-md px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-cherry px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cherry-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat Admin
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-rose-200 p-2 text-burgundy transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry lg:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi Mobile"
          className="border-t border-rose-100 bg-white px-6 py-5 lg:hidden"
        >
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-ink hover:text-cherry py-1.5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-rose-100">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cherry px-4 py-2.5 text-sm font-semibold text-white hover:bg-cherry-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat Admin via WhatsApp
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
