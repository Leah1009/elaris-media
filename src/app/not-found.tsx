"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Eyebrow from "@/components/Eyebrow";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
      <Eyebrow>{t("notFound.eyebrow")}</Eyebrow>
      <h1
        className="mt-5 max-w-xl font-display text-4xl leading-[1.1] text-chocolate md:text-5xl"
        dangerouslySetInnerHTML={{ __html: t("notFound.headline") }}
      />
      <p className="mt-5 max-w-sm text-sm text-chocolate/70">{t("notFound.body")}</p>
      <a
        href="/"
        className="mt-8 inline-block rounded-full border border-chocolate bg-chocolate px-7 py-3 text-[12px] uppercase tracking-[0.14em] text-cream-soft transition hover:bg-gold hover:text-chocolate"
      >
        {t("notFound.cta")}
      </a>
    </main>
  );
}
