import React from "react";
import { NAV_ITEMS, OFFICIAL_EMAIL } from "@/data/content";
import { SaktahLogo } from "./SaktahLogo";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#EAECE6] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <SaktahLogo className="h-7 w-7" />
            <p className="mt-2 text-xs text-[#525B52]">
              Clean Space, Clear Impact &mdash; Studio Kreatif Digital Beretika.
            </p>
          </div>

          <nav
            aria-label="Navigasi Footer"
            className="flex flex-wrap items-center gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-[#111511]/75 hover:text-[#0F532A] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-black/8 pt-6 text-xs text-[#525B52] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Saktah Space. Hak cipta dilindungi.</p>
          <p className="flex items-center gap-4">
            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className="font-semibold text-[#111511] hover:text-[#0F532A]"
            >
              {OFFICIAL_EMAIL}
            </a>
            <span>&bull;</span>
            <span>Ethical &bull; Clear &bull; Modern</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
