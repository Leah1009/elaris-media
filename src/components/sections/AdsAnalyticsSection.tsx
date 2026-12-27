"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { DictKey } from "@/lib/i18n/dictionary";
import Eyebrow from "@/components/Eyebrow";

export default function AdsAnalyticsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap.from("[data-reveal]", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-cream px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div data-reveal className="mb-14 max-w-xl">
          <Eyebrow>{t("ads.eyebrow")}</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-chocolate md:text-4xl">{t("ads.headline")}</h2>
          <p className="mt-4 text-sm text-chocolate/70">{t("ads.body")}</p>
        </div>

        <div className="grid gap-10 border-t border-ink/15 pt-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink/15">
          {(
            [
              { titleKey: "ads.meta.title", bodyKey: "ads.meta.body" },
              { titleKey: "ads.google.title", bodyKey: "ads.google.body" },
              { titleKey: "ads.analytics.title", bodyKey: "ads.analytics.body" },
            ] satisfies { titleKey: DictKey; bodyKey: DictKey }[]
          ).map((card) => (
            <div key={card.titleKey} data-reveal className="sm:px-10 sm:first:pl-0 sm:last:pr-0">
              <h3 className="font-display text-lg text-chocolate">{t(card.titleKey)}</h3>
              <p className="mt-2 text-sm text-chocolate/70">{t(card.bodyKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
