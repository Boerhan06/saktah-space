"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { PRICING_TIERS } from "@/data/content";

interface PricingSectionProps {
  onSelectTier?: (tierId: string) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  return (
    <section id="harga" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Row Matching Reference Pricing Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-full bg-[#0F532A] px-5 py-1.5 text-xs font-semibold text-white">
            Harga
          </span>
          <p className="text-xs sm:text-sm font-medium text-[#111511]/80">
            Transparan di awal. Upgrade kapan saja.
          </p>
        </div>

        <div className="mt-6 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111511]">
            Investasi Terukur Sesuai Fase Bisnis
          </h2>
          <p className="mt-2 text-sm text-[#525B52]">
            Pilih pengelolaan konten sosial media, pembuatan website cepat, atau
            paket lengkap terima beres.
          </p>
        </div>

        {/* 4-Column Pricing Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier, index) => {
            const isFeatured = Boolean(tier.featured);

            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className={`relative flex flex-col justify-between rounded-[24px] p-6 transition-transform hover:-translate-y-1 ${
                  isFeatured
                    ? "bg-[#171A17] text-white shadow-[0_24px_50px_rgba(17,21,17,0.22)]"
                    : "bg-white text-[#111511] border border-black/8 shadow-[0_8px_24px_rgba(17,21,17,0.04)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isFeatured
                          ? "bg-[#9EE815] text-[#111511]"
                          : "bg-[#F1F3EE] text-[#0F532A]"
                      }`}
                    >
                      {tier.tag}
                    </span>
                    {isFeatured && (
                      <Sparkles className="h-4 w-4 text-[#9EE815]" />
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-bold">{tier.name}</h3>

                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold tracking-tight">
                      {tier.price}
                    </span>
                    <span
                      className={`text-xs ${
                        isFeatured ? "text-white/60" : "text-[#525B52]"
                      }`}
                    >
                      {tier.period}
                    </span>
                  </div>

                  <p
                    className={`mt-2.5 text-xs leading-relaxed ${
                      isFeatured ? "text-white/75" : "text-[#525B52]"
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-current/10 pt-5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-snug"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? "bg-[#9EE815] text-[#111511]"
                              : "bg-[#56BD14]/20 text-[#0F532A]"
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span
                          className={
                            isFeatured ? "text-white/90" : "text-[#111511]/85"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#kontak"
                  onClick={() => onSelectTier?.(tier.id)}
                  className={`mt-7 inline-flex w-full items-center justify-center rounded-full py-3 text-xs font-bold transition-colors ${
                    isFeatured
                      ? "bg-[#9EE815] text-[#111511] hover:bg-[#8FD60E]"
                      : "border border-[#111511]/20 bg-transparent text-[#111511] hover:border-[#9EE815] hover:bg-[#9EE815]"
                  }`}
                >
                  Pilih {tier.name.replace("Saktah ", "")}
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
