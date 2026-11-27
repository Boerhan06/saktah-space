"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Sparkles,
  ShieldCheck,
  LayoutGrid,
  ArrowUpRight,
  Plus,
  Eye,
} from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/content";

const STUDIO_MODES = [
  {
    id: "web",
    badge: "Website & Landing Page",
    label: "Target Waktu Pengerjaan",
    value: "3–14 Hari Kerja",
    note: "Gratis Domain .com/.id + Hak Milik Penuh",
  },
  {
    id: "social",
    badge: "Manajemen Konten IG",
    label: "Output Terjadwal Bulanan",
    value: "15 Feeds + 8 Reels",
    note: "Desain Rapi + Caption + Admin Upload",
  },
] as const;

export function StepsBannerSection() {
  const [modeIndex, setModeIndex] = useState<0 | 1>(0);
  const activeMode = STUDIO_MODES[modeIndex];

  const renderStepIcon = (icon: "compass" | "sparkles" | "shield") => {
    if (icon === "compass") return <Compass className="h-4 w-4" />;
    if (icon === "sparkles") return <Sparkles className="h-4 w-4" />;
    return <ShieldCheck className="h-4 w-4" />;
  };

  return (
    <section
      id="cara-kerja"
      className="relative overflow-hidden bg-[#9EE815] py-16 sm:py-24"
    >
      {/* Giant Subtle Watermark Across Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-8 left-1/2 -translate-x-1/2 text-[6.5rem] sm:text-[11rem] lg:text-[14.5rem] font-black leading-none tracking-tighter text-[#82CB0B]/45 whitespace-nowrap"
      >
        SAKTAH SPACE
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Matte Dark Interactive Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="rounded-[28px] bg-[#171A17] p-6 sm:p-8 text-white shadow-[0_28px_60px_rgba(17,21,17,0.32)] border border-white/10">
              {/* Top Controls */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/90">
                  <span className="h-2 w-2 rounded-full bg-[#9EE815]" />
                  {activeMode.badge}
                </span>

                <button
                  type="button"
                  onClick={() => setModeIndex((prev) => (prev === 0 ? 1 : 0))}
                  aria-label="Ganti tampilan ringkasan layanan"
                  title="Ganti ringkasan layanan"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 hover:text-white hover:border-white/30 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>

              {/* Main Metric Display */}
              <div className="mt-12 sm:mt-16 min-h-[88px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="text-xs text-white/65">{activeMode.label}</p>
                    <p className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      {activeMode.value}
                    </p>
                    <p className="mt-1.5 text-xs text-[#9EE815]">
                      {activeMode.note}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Action Pills */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModeIndex((prev) => (prev === 0 ? 1 : 0))}
                    aria-label="Beralih kategori"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#222622] text-white/85 hover:border-[#9EE815] transition-colors"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setModeIndex(0)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                      modeIndex === 0
                        ? "border-[#9EE815] bg-[#9EE815]/15 text-white"
                        : "border-white/15 bg-[#222622] text-white/75 hover:text-white"
                    }`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    Web Studio
                  </button>

                  <button
                    type="button"
                    onClick={() => setModeIndex(1)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                      modeIndex === 1
                        ? "border-[#9EE815] bg-[#9EE815]/15 text-white"
                        : "border-white/15 bg-[#222622] text-white/75 hover:text-white"
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Sosmed
                  </button>
                </div>

                <a
                  href="#kontak"
                  aria-label="Mulai proyek sekarang"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9EE815] text-[#111511] hover:scale-105 transition-transform"
                >
                  <Plus className="h-5 w-5 stroke-[2.4]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Easy Steps */}
          <div className="lg:col-span-6">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-[#111511]"
            >
              Mulai Proyek Digital
              <span className="block">dalam 3 Langkah Mudah</span>
            </motion.h2>

            <div className="mt-8 space-y-6">
              {WORKFLOW_STEPS.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#58C314]/35">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2E8B0E] text-white">
                      {renderStepIcon(step.icon)}
                    </span>
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-[#111511]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13.5px] leading-relaxed text-[#111511]/80">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
