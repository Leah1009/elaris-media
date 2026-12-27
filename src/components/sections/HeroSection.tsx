"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import Parallax from "@/components/Parallax";
import Eyebrow from "@/components/Eyebrow";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative overflow-hidden bg-cream px-6 pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
        </Reveal>

        <Reveal delay={0.05}>
          <p
            aria-hidden="true"
            className="mt-3 select-none whitespace-nowrap font-display text-[64px] leading-[0.82] tracking-tight text-chocolate sm:text-[96px] md:text-[130px] lg:text-[180px]"
          >
            {t("hero.grow")}
          </p>
        </Reveal>

        <div className="relative z-10 mt-8 grid gap-10 lg:mt-[-3.5rem] lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-14">
          <Reveal delay={0.15} className="lg:pb-6">
            <MaskReveal
              as="h1"
              delay={0.2}
              className="max-w-md font-display text-2xl leading-snug text-chocolate sm:text-[28px]"
              html={t("hero.headline")}
            />
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-chocolate/70">{t("hero.body")}</p>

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

          <Reveal delay={0.1} className="mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:mx-0 lg:ml-auto lg:max-w-[360px]">
            <Parallax amount={14}>
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-ink bg-cream-soft">
                <Image
                  src="/brand/founder.jpg"
                  alt={t("hero.photoAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 360px, 70vw"
                  className="object-cover"
                />
              </div>
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
