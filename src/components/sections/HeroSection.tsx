"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import Eyebrow from "@/components/Eyebrow";

const BAR_HEIGHTS = [40, 65, 30, 80, 50, 90, 35, 70, 45, 85, 55, 25, 75, 40, 95, 60, 30, 70];

function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`absolute whitespace-nowrap rounded-sm bg-cream-soft/85 px-1.5 py-0.5 font-body text-[9px] uppercase tracking-[0.1em] text-chocolate md:text-[11px] ${className}`}
    >
      {children}
    </span>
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

        <Reveal delay={0.08} className="relative mt-5 hidden h-[260px] w-full sm:flex md:h-[340px] lg:h-[420px]">
          <div className="relative flex min-w-0 flex-[1.4] items-center overflow-hidden">
            <p
              aria-hidden="true"
              className="select-none whitespace-nowrap font-impact uppercase leading-[0.78] tracking-tight text-chocolate sm:text-[140px] md:text-[195px] lg:text-[230px]"
            >
              {t("hero.grow")}
            </p>

            <div className="absolute inset-0 flex w-full items-end justify-center pb-[8%]">
              <div className="flex h-[40px] w-[70%] items-end justify-between opacity-70 md:h-[55px] lg:h-[70px]">
                {BAR_HEIGHTS.slice(0, 9).map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] bg-gold-deep/70 md:w-[4px] lg:w-[5px]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <Label className="left-[1%] top-[10%]">{t("form.chip.social")}</Label>
            <Label className="left-[3%] top-[42%]">{t("services.s2.title")}</Label>
            <Label className="left-[0%] top-[76%]">{t("services.s5.title")}</Label>
          </div>

          <div className="relative min-w-0 flex-1 overflow-hidden">
            <Image
              src="/brand/founder.jpg"
              alt={t("hero.photoAlt")}
              fill
              priority
              sizes="40vw"
              className="object-cover"
              style={{ objectPosition: "50% 42%" }}
            />
            <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-cream to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-5 sm:hidden">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap font-impact uppercase leading-[0.78] tracking-tight text-chocolate text-[76px]"
          >
            {t("hero.grow")}
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-6 sm:hidden">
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

        <p
          aria-hidden="true"
          className="mt-1 select-none font-impact uppercase leading-[0.9] tracking-tight text-chocolate text-[32px] sm:mt-2 sm:text-[46px] md:text-[62px] lg:text-[76px]"
        >
          {t("hero.subheadline")}
        </p>

        <Reveal delay={0.16} className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          <div className="border border-ink/15 bg-cream-soft px-5 py-4">
            <p className="font-display text-base text-chocolate">{t("hero.stat1.label")}</p>
            <p className="mt-1 text-[12px] leading-snug text-chocolate/65">{t("hero.stat1.desc")}</p>
          </div>
          <div className="border border-ink/15 bg-cream-soft px-5 py-4">
            <p className="font-display text-base text-chocolate">{t("hero.stat2.label")}</p>
            <p className="mt-1 text-[12px] leading-snug text-chocolate/65">{t("hero.stat2.desc")}</p>
          </div>
          <div className="border border-ink/15 bg-cream-soft px-5 py-4">
            <p className="font-display text-base text-chocolate">{t("hero.stat3.label")}</p>
            <p className="mt-1 text-[12px] leading-snug text-chocolate/65">{t("hero.stat3.desc")}</p>
          </div>
        </Reveal>

        <Reveal delay={0.22} className="relative z-10 mt-12 max-w-md">
          <MaskReveal
            as="h1"
            delay={0.28}
            className="font-display text-xl leading-snug text-chocolate sm:text-[22px]"
            html={t("hero.headline")}
          />
          <p className="mt-4 text-[14px] leading-relaxed text-chocolate/70">{t("hero.body")}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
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
