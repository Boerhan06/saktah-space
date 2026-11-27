"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/content";
import { SaktahLogo } from "./SaktahLogo";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F1F3EE]/85 backdrop-blur-md border-b border-black/5 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#beranda" aria-label="Saktah Space Beranda">
          <SaktahLogo className="h-7 w-7" />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[#111511]/80 hover:text-[#0F532A] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#karya"
            className="text-[13px] font-semibold text-[#3C9A10] hover:text-[#0F532A] transition-colors"
          >
            Portofolio
          </a>
          <a
            href="#kontak"
            className="rounded-full border border-[#58C314] px-5 py-2 text-[13px] font-semibold text-[#236B0B] hover:bg-[#9EE815] hover:border-[#9EE815] hover:text-[#111511] transition-all"
          >
            Mulai Proyek
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-[#111511]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-b border-black/10 bg-[#F1F3EE] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#111511] hover:bg-black/5"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 pt-3 border-t border-black/10 flex items-center gap-3">
                <a
                  href="#kontak"
                  onClick={() => setMobileOpen(false)}
                  className="w-full rounded-full bg-[#9EE815] py-2.5 text-center text-sm font-semibold text-[#111511]"
                >
                  Mulai Proyek
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
