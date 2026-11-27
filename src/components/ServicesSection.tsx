"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Globe, Layers, Video } from "lucide-react";
import { SERVICE_CARDS } from "@/data/content";
import { SaktahLogo } from "./SaktahLogo";

export function ServicesSection() {
  return (
    <section id="layanan" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Row: Pill + Right Caption */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-full bg-[#0F532A] px-5 py-1.5 text-xs font-semibold text-white">
            Layanan
          </span>
          <p className="text-xs sm:text-sm font-medium text-[#111511]/80">
            Semua yang esensial, tanpa kebisingan.
          </p>
        </div>

        {/* Multi-Tone Editorial Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mt-7 max-w-4xl text-2xl sm:text-3xl lg:text-[2.35rem] font-bold leading-[1.22] tracking-tight text-[#111511]"
        >
          Wujudkan{" "}
          <span className="text-[#56BD14]">kejelasan visual</span> dan bangun
          kredibilitas bisnis dengan website cepat serta konten rapi yang
          memperkuat{" "}
          <span className="text-[#15636D]">kehadiran digital</span> — dalam satu
          studio beretika.
        </motion.h2>

        {/* 4-Column Vibrant Bento Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Visual Studio Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#D9EF5B] p-6"
          >
            {/* Floating Orbs */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center justify-between"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F89B] text-[#0F532A] shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[#111511]/10 px-3 py-1 text-[11px] font-semibold text-[#111511]">
                Saktah = Jeda Bermakna
              </span>
            </motion.div>

            {/* Center Translucent Emerald Glass Card */}
            <div className="my-auto flex flex-col items-center justify-center py-4">
              <motion.div
                whileHover={{ rotate: -3, scale: 1.04 }}
                className="relative z-10 flex h-24 w-32 -rotate-6 flex-col justify-between rounded-2xl bg-[#1A6B24]/90 p-3.5 text-white shadow-[0_18px_32px_rgba(15,83,42,0.3)] backdrop-blur-md border border-white/25"
              >
                <div className="flex items-center justify-between">
                  <SaktahLogo
                    className="h-5 w-5"
                    showWordmark={false}
                    variant="light"
                  />
                  <span className="h-2 w-2 rounded-full bg-[#9EE815]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/75">
                    Clean Space
                  </p>
                  <p className="text-xs font-bold text-[#BDFA52]">
                    Clear Impact
                  </p>
                </div>
              </motion.div>

              {/* Decorative Diagonal Ribbon */}
              <div className="mt-4 -rotate-3 rounded-xl bg-[#E8F679] px-4 py-1.5 text-[11px] font-bold tracking-wide text-[#111511] shadow-sm">
                WEB &bull; SOSMED &bull; BRAND
              </div>
            </div>

            <p className="text-xs font-medium text-[#111511]/80">
              Menyaring distraksi agar pesan utama brand langsung tertangkap.
            </p>
          </motion.div>

          {/* Cards 2, 3, 4: Service Pillars */}
          {SERVICE_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (index + 1) * 0.08 }}
              whileHover={{ y: -4 }}
              className={`relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[24px] p-6 transition-shadow hover:shadow-xl ${card.bgClass}`}
            >
              {/* Subtle Oversized Background Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-18"
              >
                {card.watermark === "bolt" && (
                  <Globe className="h-48 w-48 stroke-[1.4]" />
                )}
                {card.watermark === "ring" && (
                  <Layers className="h-48 w-48 stroke-[1.4]" />
                )}
                {card.watermark === "grid" && (
                  <Video className="h-48 w-48 stroke-[1.4]" />
                )}
              </div>

              <h3 className="relative z-10 max-w-[190px] text-lg font-bold leading-snug">
                {card.title}
              </h3>

              <p className="relative z-10 text-xs sm:text-[13px] leading-relaxed opacity-85">
                {card.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
