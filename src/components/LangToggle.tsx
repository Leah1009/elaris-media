"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Lang } from "@/lib/i18n/dictionary";

export default function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] ${className}`}
      role="group"
      aria-label="Language"
    >
      {(["en", "es"] as Lang[]).map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span className="text-chocolate/20">/</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`relative pb-[3px] transition after:absolute after:inset-x-0 after:-bottom-px after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-gold-deep after:transition-transform after:duration-300 ${
              lang === l ? "text-chocolate after:scale-x-100" : "text-chocolate/45 hover:text-chocolate/80"
            }`}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
