"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { DictKey } from "@/lib/i18n/dictionary";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import Eyebrow from "@/components/Eyebrow";

const PILLARS: { titleKey: DictKey; subKey: DictKey }[] = [
  { titleKey: "about.p1.title", subKey: "about.p1.sub" },
  { titleKey: "about.p2.title", subKey: "about.p2.sub" },
  { titleKey: "about.p3.title", subKey: "about.p3.sub" },
  { titleKey: "about.p4.title", subKey: "about.p4.sub" },
];

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-cream-deep px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-xl">
          <Reveal>
            <Eyebrow>{t("about.eyebrow")}</Eyebrow>
          </Reveal>
          <MaskReveal
            as="h2"
            delay={0.08}
            className="mt-3 font-display text-3xl text-chocolate md:text-4xl"
            html={t("about.headline")}
          />
          <Reveal delay={0.2}>
            <p className="mt-4 text-sm text-chocolate/70">{t("about.body")}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.titleKey} delay={i * 0.08} className="border-t border-ink/15 pt-5">
              <h3 className="font-display text-lg text-chocolate">{t(p.titleKey)}</h3>
              <p className="mt-1 font-display text-sm italic text-chocolate/70">{t(p.subKey)}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-10 border-t border-ink/15 pt-16 md:grid-cols-2 md:gap-16">
          <div>
            <Reveal>
              <Eyebrow>{t("about.philosophy.eyebrow")}</Eyebrow>
            </Reveal>
            <MaskReveal
              as="h3"
              delay={0.06}
              className="mt-3 font-display text-2xl text-chocolate"
              html={t("about.philosophy.headline")}
            />
            <Reveal delay={0.16}>
              <p className="mt-4 text-sm leading-relaxed text-chocolate/70">{t("about.philosophy.body")}</p>
            </Reveal>
          </div>
          <div>
            <Reveal>
              <Eyebrow>{t("about.personal.eyebrow")}</Eyebrow>
            </Reveal>
            <MaskReveal
              as="h3"
              delay={0.06}
              className="mt-3 font-display text-2xl text-chocolate"
              html={t("about.personal.headline")}
            />
            <Reveal delay={0.16}>
              <p className="mt-4 text-sm leading-relaxed text-chocolate/70">{t("about.personal.body")}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
