"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Play,
  Wifi,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import {
  HERO_PILLS_ROW_1,
  HERO_PILLS_ROW_2,
  STANDARDS_STRIP,
} from "@/data/content";
import { SaktahLogo } from "./SaktahLogo";

const CHART_BARS = [42, 68, 52, 88, 64, 96, 78];

export function HeroSection() {
  return (
    <section id="beranda" className="relative pt-6 pb-16 sm:pt-10 sm:pb-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 z-10"
          >
            <h1 className="text-[2.5rem] sm:text-[3.25rem] lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight text-[#111511]">
              Partner Kreatif untuk{" "}
              <span className="block">
                Hadir{" "}
                <span className="text-[#56BD14]">Digital</span>
              </span>
              <span className="text-[#56BD14]">Lebih Jernih</span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] sm:text-base leading-relaxed text-[#4A534A]">
              Bangun website cepat dan konten media sosial rapi agar bisnis Anda
              mudah dipercaya — jujur, terarah, tanpa kebisingan visual.
            </p>

            {/* CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="#kontak"
                className="inline-flex items-center justify-center rounded-full bg-[#9EE815] px-7 py-3.5 text-sm font-semibold text-[#111511] shadow-[0_10px_28px_rgba(158,232,21,0.35)] hover:bg-[#91DA0E] transition-colors"
              >
                Konsultasi Gratis
              </motion.a>

              <a
                href="#karya"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-[#111511]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F532A] text-white transition-transform group-hover:scale-105">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#9EE815]/80">
                    <Play className="h-3 w-3 fill-white text-white ml-0.5" />
                  </span>
                </span>
                <span className="group-hover:text-[#0F532A] transition-colors">
                  Lihat Karya
                </span>
              </a>
            </div>

            {/* Divider & Pill Tags */}
            <div className="mt-11 max-w-md border-t border-[#111511]/20 pt-5">
              <div className="flex flex-wrap gap-2.5">
                {HERO_PILLS_ROW_1.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#111511]/35 px-4 py-1 text-xs font-medium text-[#111511]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {HERO_PILLS_ROW_2.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#111511]/35 px-4 py-1 text-xs font-medium text-[#111511]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Orbit Rings + Floating Cards */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[390px] sm:min-h-[470px]">
            {/* Soft Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-[radial-gradient(circle,rgba(158,232,21,0.28)_0%,rgba(86,189,20,0.08)_50%,transparent_72%)]"
            />

            {/* Outer & Inner Orbit Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[450px] sm:w-[450px] rounded-full border border-[#7ED925]/35"
            >
              <span className="absolute top-12 left-7 h-2.5 w-2.5 rounded-full bg-[#9EE815]" />
              <span className="absolute bottom-10 right-12 h-2 w-2 rounded-full bg-[#56BD14]" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[340px] sm:w-[340px] rounded-full border border-[#7ED925]/40"
            />

            {/* Cards Stage */}
            <div className="relative w-full max-w-[460px] h-[360px] sm:h-[410px]">
              {/* Floating Mini Statistics Card (Top-Left) */}
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.25 }}
                className="absolute top-0 left-3 sm:left-8 z-30 w-48 sm:w-52 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 shadow-[0_16px_36px_rgba(17,21,17,0.08)] border border-black/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#111511]">
                    Performa Web
                  </span>
                  <span className="text-[10px] font-semibold text-[#56BD14]">
                    99/100
                  </span>
                </div>
                <div className="mt-2.5 flex items-end justify-between gap-2">
                  <div className="space-y-1">
                    <div>
                      <p className="text-[9px] text-[#525B52]">Muat Halaman</p>
                      <p className="text-xs font-bold text-[#111511]">0.8 dtk</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-[#525B52]">Struktur SEO</p>
                      <p className="text-xs font-bold text-[#0F532A]">Optimal</p>
                    </div>
                  </div>
                  {/* Animated Mini Bar Chart */}
                  <div className="flex items-end gap-1.5 h-12">
                    {CHART_BARS.map((height, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ height: 6 }}
                        animate={{ height: `${Math.round(height * 0.45)}px` }}
                        transition={{
                          duration: 0.6,
                          delay: 0.35 + idx * 0.06,
                          ease: "easeOut",
                        }}
                        className={`w-1.5 rounded-full ${
                          idx % 2 === 0 ? "bg-[#15636D]" : "bg-[#56BD14]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Upper-Right Vibrant Lime Card */}
              <motion.div
                initial={{ opacity: 0, x: 24, y: 12 }}
                animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.55, delay: 0.12 },
                  x: { duration: 0.55, delay: 0.12 },
                  y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute top-8 right-0 z-20 w-[265px] sm:w-[305px] rounded-[24px] bg-gradient-to-br from-[#54BE12] via-[#84DF19] to-[#B2F635] p-5 sm:p-6 text-white shadow-[0_24px_48px_rgba(86,189,20,0.28)] overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/90">
                    Saktah Momentum
                  </span>
                  <Wifi className="h-4 w-4 rotate-90 text-white/90" />
                </div>

                <div className="mt-7">
                  <p className="text-[10px] text-white/80">Standar Konten Bulanan</p>
                  <p className="mt-0.5 font-mono text-sm sm:text-[15px] font-semibold tracking-wider text-white">
                    15 FEEDS &bull; 08 REELS
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between">
                  <div className="flex gap-5">
                    <div>
                      <p className="text-[9px] text-white/75">Status</p>
                      <p className="text-xs font-semibold text-white">
                        Terima Beres
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] text-white/75">Prinsip</p>
                      <p className="text-xs font-semibold text-white">
                        100% Halal
                      </p>
                    </div>
                  </div>
                  <div className="flex -space-x-2">
                    <span className="h-6 w-6 rounded-full bg-white/90" />
                    <span className="h-6 w-6 rounded-full bg-white/55" />
                  </div>
                </div>
              </motion.div>

              {/* Lower-Left Deep Forest-Teal Card */}
              <motion.div
                initial={{ opacity: 0, x: -24, y: 20 }}
                animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
                transition={{
                  opacity: { duration: 0.55, delay: 0.2 },
                  x: { duration: 0.55, delay: 0.2 },
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute bottom-4 left-0 z-10 w-[265px] sm:w-[305px] rounded-[24px] bg-gradient-to-br from-[#0B4B40] via-[#126638] to-[#52BC15] p-5 sm:p-6 text-white shadow-[0_24px_50px_rgba(15,83,42,0.28)]"
              >
                <div className="flex items-center justify-between">
                  <SaktahLogo
                    className="h-5 w-5"
                    showWordmark={false}
                    variant="light"
                  />
                  <span className="text-xs font-extrabold tracking-widest uppercase text-white/90">
                    KANVAS WEB
                  </span>
                </div>

                <div className="mt-5 inline-flex h-6 w-9 items-center justify-center rounded-md bg-white/85 text-[#0F532A]">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>

                <p className="mt-3 font-mono text-sm sm:text-[15px] tracking-wider text-white/95">
                  CLEAN UI &bull; MOBILE FIRST
                </p>

                <div className="mt-4 flex items-center justify-between text-[11px] text-white/85">
                  <span>Saktah Space Studio</span>
                  <span className="font-mono">3–14 Hari</span>
                </div>
              </motion.div>

              {/* Floating Glass Pill + Lime Badge (Bottom-Right) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="absolute bottom-14 right-3 sm:right-6 z-30 flex items-center gap-2 rounded-2xl border border-white/60 bg-white/55 px-4 py-2.5 backdrop-blur-md shadow-lg"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0F532A] text-[#9EE815]">
                  <TrendingUp className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-semibold text-[#111511]">
                  Dampak Jelas
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="absolute bottom-1 right-10 sm:right-14 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#9EE815] text-[#111511] shadow-md"
              >
                <ShieldCheck className="h-5 w-5" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Standards Strip (Clean Monochrome Strip Matching Partner Strip Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-16 sm:mt-20 text-center"
        >
          <p className="text-xs font-semibold tracking-wide text-[#15636D]">
            Standar Kualitas &amp; Etika Kerja
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 items-center">
            {STANDARDS_STRIP.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col items-center justify-center py-1 transition-opacity hover:opacity-100 opacity-65"
              >
                <div className="flex items-center gap-2 text-base sm:text-lg font-extrabold tracking-tight text-[#111511]">
                  <CheckCircle2 className="h-4 w-4 text-[#56BD14]" />
                  <span>{item.name}</span>
                </div>
                <span className="text-[11px] text-[#525B52]">{item.detail}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
