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

        <Reveal delay={0.05} className="relative mt-4 grid w-fit grid-cols-[max-content]">
          <p
            aria-hidden="true"
            className="col-start-1 row-start-1 select-none whitespace-nowrap font-impact uppercase leading-[0.78] tracking-tight text-chocolate text-[76px] sm:text-[140px] md:text-[195px] lg:text-[230px]"
          >
            {t("hero.grow")}
          </p>

          <div className="col-start-1 row-start-1 hidden items-end justify-self-center pb-[6%] sm:flex">
            <Parallax amount={10}>
              <div className="relative aspect-[2.2/1] w-[190px] overflow-hidden border border-ink bg-cream-soft md:w-[260px] lg:w-[360px]">
                <Image
                  src="/brand/founder.jpg"
                  alt={t("hero.photoAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 320px, 230px"
                  className="object-cover"
                  style={{ objectPosition: "50% 22%" }}
                />
              </div>
            </Parallax>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-6 sm:hidden">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden border border-ink bg-cream-soft">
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
