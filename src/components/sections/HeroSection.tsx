"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import Parallax from "@/components/Parallax";
import Eyebrow from "@/components/Eyebrow";

function FounderPhoto({ alt, className = "" }: { alt: string; className?: string }) {
  return (
    <div className={`relative aspect-[3/4] overflow-hidden border border-ink bg-cream-soft ${className}`}>
      <Image
        src="/brand/founder.jpg"
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 320px, (min-width: 640px) 220px, 260px"
        className="object-cover"
      />
    </div>
  );
}

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden bg-cream px-6 pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
        </Reveal>

        <Reveal delay={0.05} className="mt-4 grid w-fit grid-cols-[max-content]">
          <p
            aria-hidden="true"
            className="col-start-1 row-start-1 select-none whitespace-nowrap font-impact uppercase leading-[0.78] tracking-tight text-chocolate text-[76px] sm:text-[140px] md:text-[195px] lg:text-[230px]"
          >
            {t("hero.grow")}
          </p>

          <div className="col-start-1 row-start-1 hidden items-center justify-self-end pr-2 sm:flex sm:pr-3 lg:pr-4">
            <Parallax amount={14}>
              <FounderPhoto alt={t("hero.photoAlt")} className="w-[140px] sm:w-[190px] md:w-[220px] lg:w-[320px]" />
            </Parallax>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-6 sm:hidden">
          <FounderPhoto alt={t("hero.photoAlt")} className="mx-auto w-full max-w-[260px]" />
        </Reveal>

        <Reveal delay={0.2} className="relative z-10 mt-12 max-w-md">
          <MaskReveal
            as="h1"
            delay={0.25}
            className="font-display text-2xl leading-snug text-chocolate sm:text-[28px]"
            html={t("hero.headline")}
          />
          <p className="mt-5 text-[15px] leading-relaxed text-chocolate/70">{t("hero.body")}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full border border-chocolate bg-chocolate px-7 py-3.5 text-[12px] uppercase tracking-[0.14em] text-cream-soft transition hover:bg-gold hover:text-chocolate"
            >
              {t("hero.ctaPrimary")}
            </a>
            <a
              href="#portfolio"
              className="rounded-full border border-ink/15 px-7 py-3.5 text-[12px] uppercase tracking-[0.14em] text-chocolate transition hover:border-ink/40"
            >
              {t("hero.ctaSecondary")}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
