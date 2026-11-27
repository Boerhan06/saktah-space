"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/data/content";

type FilterType = "all" | "web" | "social";

export function PortfolioSection() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered =
    filter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="karya" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-full bg-[#0F532A] px-5 py-1.5 text-xs font-semibold text-white">
            Karya
          </span>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter kategori karya"
            className="flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 p-1"
          >
            {(
              [
                { id: "all", label: "Semua" },
                { id: "web", label: "Website" },
                { id: "social", label: "Sosmed" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  filter === tab.id
                    ? "bg-[#9EE815] text-[#111511]"
                    : "text-[#525B52] hover:text-[#111511]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111511]">
            Karya Terpilih &amp; Eksplorasi Studio
          </h2>
          <p className="text-xs sm:text-sm text-[#525B52]">
            Transparan atas status proyek klien maupun studi konsep internal.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="group overflow-hidden rounded-[24px] border border-black/8 bg-white p-5 sm:p-6 shadow-[0_8px_28px_rgba(17,21,17,0.04)] hover:shadow-[0_16px_40px_rgba(17,21,17,0.08)] transition-shadow"
              >
                {/* Visual Preview Canvas */}
                <div
                  className={`relative flex h-48 sm:h-52 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${item.accent} p-5 text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/25 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold">
                      Proyek {item.status}
                    </span>
                    <span className="rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 font-mono text-[11px] font-semibold">
                      {item.metric}
                    </span>
                  </div>

                  {/* Stylized UI Frame Mockup */}
                  <div className="mt-auto flex items-end justify-between gap-4">
                    <div className="w-full max-w-[230px] rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-md">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#9EE815]" />
                        <span className="h-1.5 w-16 rounded-full bg-white/50" />
                      </div>
                      <div className="mt-2.5 space-y-1.5">
                        <div className="h-2 w-3/4 rounded-full bg-white/80" />
                        <div className="h-2 w-1/2 rounded-full bg-white/45" />
                      </div>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm group-hover:bg-[#9EE815] group-hover:text-[#111511] transition-colors">
                      {item.category === "web" ? (
                        <Monitor className="h-4 w-4" />
                      ) : (
                        <Smartphone className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#56BD14]">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#111511]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#525B52]">
                      {item.summary}
                    </p>
                  </div>
                  <a
                    href="#kontak"
                    aria-label={`Diskusikan proyek serupa ${item.title}`}
                    className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#111511] group-hover:border-[#9EE815] group-hover:bg-[#9EE815] transition-colors"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
