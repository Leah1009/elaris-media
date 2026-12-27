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

        <Reveal delay={0.04} className="mt-5 hidden items-center gap-5 sm:flex">
          <span className="font-body text-[13px] uppercase tracking-[0.14em] text-chocolate md:text-sm">
            {t("form.chip.social")}
          </span>
          <span className="h-1 w-1 rounded-full bg-gold-deep" />
          <span className="font-body text-[13px] uppercase tracking-[0.14em] text-chocolate md:text-sm">
            {t("form.chip.web")}
          </span>
          <span className="h-1 w-1 rounded-full bg-gold-deep" />
          <span className="font-body text-[13px] uppercase tracking-[0.14em] text-chocolate md:text-sm">
            {t("form.chip.ads")}
          </span>
          <span className="h-1 w-1 rounded-full bg-gold-deep" />
          <span className="font-body text-[13px] uppercase tracking-[0.14em] text-chocolate md:text-sm">
            {t("form.chip.branding")}
          </span>
        </Reveal>

        <Reveal delay={0.08} className="relative mt-3 grid w-fit grid-cols-[max-content] sm:mt-5">
          <p
            aria-hidden="true"
            className="col-start-1 row-start-1 select-none whitespace-nowrap font-impact uppercase leading-[0.78] tracking-tight text-chocolate text-[76px] sm:text-[140px] md:text-[195px] lg:text-[230px]"
          >
            {t("hero.grow")}
          </p>

          <div className="col-start-1 row-start-1 hidden items-end justify-self-center pb-[8%] sm:flex">
            <Parallax amount={10}>
              <div className="relative aspect-[2/1] w-[170px] overflow-hidden border border-ink bg-cream-soft shadow-[0_24px_48px_-12px_rgba(20,17,16,0.4)] md:w-[220px] lg:w-[300px]">
                <Image
                  src="/brand/founder.jpg"
                  alt={t("hero.photoAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 220px, 170px"
                  className="object-cover"
                  style={{ objectPosition: "50% 38%" }}
                />
              </div>
            </Parallax>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="mt-6 sm:hidden">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden border border-ink bg-cream-soft shadow-[0_20px_40px_-12px_rgba(20,17,16,0.35)]">
            <Image
              src="/brand/founder.jpg"
              alt={t("hero.photoAlt")}
              fill
              priority
              sizes="260px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.2} className="relative z-10 mt-10 max-w-2xl">
          <MaskReveal
            as="h1"
            delay={0.25}
            className="font-display text-[34px] font-medium leading-[1.08] text-chocolate sm:text-[42px] md:text-[52px]"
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
      </div>
    </section>
  );
}
