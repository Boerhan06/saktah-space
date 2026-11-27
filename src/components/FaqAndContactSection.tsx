"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  Mail,
  Copy,
  Check,
  Send,
  Clock,
} from "lucide-react";
import { FAQ_ITEMS, OFFICIAL_EMAIL, PRICING_TIERS } from "@/data/content";

interface FaqAndContactProps {
  selectedTierId?: string;
}

export function FaqAndContactSection({ selectedTierId }: FaqAndContactProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [service, setService] = useState(selectedTierId || "kaffah");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedTierId) {
      setService(selectedTierId);
    }
  }, [selectedTierId]);

  const selectedLabel =
    PRICING_TIERS.find((t) => t.id === service)?.name || "Custom Proyek";

  const buildBriefText = () =>
    `Assalamu'alaikum Saktah Space,\n\nNama: ${name || "-"}\nBrand/Usaha: ${
      brand || "-"
    }\nPaket Diminati: ${selectedLabel}\nCatatan Kebutuhan: ${
      notes || "-"
    }\n\nMohon info jadwal diskusi lebih lanjut.`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Konsultasi Proyek — ${brand || name || "Mitra Baru"} (${selectedLabel})`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 border-t border-black/5">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-[#0F532A] px-5 py-1.5 text-xs font-semibold text-white">
                FAQ
              </span>
              <h2 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111511]">
                Pertanyaan Umum
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#525B52]">
                Jawaban ringkas terkait batasan etika syariah, kepemilikan aset,
                dan durasi kerja.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-2xl border border-black/8 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm sm:text-[15px] font-semibold text-[#111511]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#9EE815] text-[#111511]"
                            : "bg-[#F1F3EE] text-[#111511]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-[#525B52]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Consultation Section */}
      <section id="kontak" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-[32px] bg-[#171A17] p-7 sm:p-12 text-white shadow-[0_28px_60px_rgba(17,21,17,0.18)]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              {/* Left Pitch */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center rounded-full bg-[#9EE815] px-4 py-1 text-xs font-bold text-[#111511]">
                  Mulai Diskusi
                </span>
                <h2 className="mt-5 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  Siap Merapikan Ruang Digital Brand Anda?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Ceritakan kebutuhan singkat Anda. Kami balas dengan saran
                  paket dan estimasi jadwal paling realistis.
                </p>

                <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-xs text-white/80">
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="inline-flex items-center gap-2.5 font-semibold text-[#9EE815] hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    {OFFICIAL_EMAIL}
                  </a>
                  <div className="flex items-center gap-2.5 text-white/65">
                    <Clock className="h-4 w-4 text-[#56BD14]" />
                    <span>Senin – Jumat, 09.00 – 17.00 WIB</span>
                  </div>
                </div>
              </div>

              {/* Right Compact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-7 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="clientName"
                        className="block text-xs font-medium text-white/75 mb-1.5"
                      >
                        Nama Anda
                      </label>
                      <input
                        id="clientName"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama lengkap"
                        className="w-full rounded-xl border border-white/15 bg-[#111511] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#9EE815] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="clientBrand"
                        className="block text-xs font-medium text-white/75 mb-1.5"
                      >
                        Nama Usaha / Brand
                      </label>
                      <input
                        id="clientBrand"
                        type="text"
                        required
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder="Contoh: Hijab Al-Fath"
                        className="w-full rounded-xl border border-white/15 bg-[#111511] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#9EE815] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="serviceSelect"
                      className="block text-xs font-medium text-white/75 mb-1.5"
                    >
                      Pilih Paket
                    </label>
                    <select
                      id="serviceSelect"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#111511] px-4 py-2.5 text-sm text-white focus:border-[#9EE815] focus:outline-none"
                    >
                      {PRICING_TIERS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} — {t.price} ({t.tag})
                        </option>
                      ))}
                      <option value="custom">Kebutuhan Khusus / Custom</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectNotes"
                      className="block text-xs font-medium text-white/75 mb-1.5"
                    >
                      Target Singkat Proyek
                    </label>
                    <textarea
                      id="projectNotes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Apa yang ingin dicapai dalam 1 bulan ke depan?"
                      className="w-full rounded-xl border border-white/15 bg-[#111511] px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#9EE815] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9EE815] px-6 py-3 text-xs sm:text-sm font-bold text-[#111511] hover:bg-[#8FD60E] transition-colors"
                    >
                      <Send className="h-4 w-4" />
                      Kirim Brief via Email
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white hover:border-[#9EE815] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#9EE815]" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Salin Brief
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
