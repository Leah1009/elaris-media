"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { DictKey } from "@/lib/i18n/dictionary";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import Eyebrow from "@/components/Eyebrow";

const SERVICES: { id: string; titleKey: DictKey; bodyKey: DictKey }[] = [
  { id: "s1", titleKey: "services.s1.title", bodyKey: "services.s1.body" },
  { id: "s2", titleKey: "services.s2.title", bodyKey: "services.s2.body" },
  { id: "s3", titleKey: "services.s3.title", bodyKey: "services.s3.body" },
  { id: "s4", titleKey: "services.s4.title", bodyKey: "services.s4.body" },
  { id: "s5", titleKey: "services.s5.title", bodyKey: "services.s5.body" },
  { id: "s6", titleKey: "services.s6.title", bodyKey: "services.s6.body" },
  { id: "s7", titleKey: "services.s7.title", bodyKey: "services.s7.body" },
  { id: "s8", titleKey: "services.s8.title", bodyKey: "services.s8.body" },
  { id: "s9", titleKey: "services.s9.title", bodyKey: "services.s9.body" },
  { id: "s10", titleKey: "services.s10.title", bodyKey: "services.s10.body" },
  { id: "s11", titleKey: "services.s11.title", bodyKey: "services.s11.body" },
  { id: "s12", titleKey: "services.s12.title", bodyKey: "services.s12.body" },
];

const OFFSETS = [0, 28, 10, 34, 4, 22];

function ServiceFolder({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const { t } = useLanguage();

  return (
    <details
      className="group w-[164px] shrink-0 snap-start"
      style={{ marginTop: `${OFFSETS[index % OFFSETS.length]}px` }}
    >
      <summary className="flex min-h-[150px] cursor-pointer list-none flex-col border border-ink/15 bg-cream-soft px-4 py-5 marker:content-none transition-colors group-open:border-chocolate">
        <span className="block h-[3px] w-8 bg-gold-deep" />
        <span className="mt-4 font-display text-xl text-chocolate/15">{String(index + 1).padStart(2, "0")}</span>
        <span className="mt-auto pt-4 font-display text-[15px] leading-tight text-chocolate">
          {t(service.titleKey)}
        </span>
      </summary>

      <div className="border border-t-0 border-chocolate bg-chocolate px-4 py-5">
        <p className="text-[13px] leading-relaxed text-cream-soft/80">{t(service.bodyKey)}</p>
        <a
          href="#contact"
          className="mt-4 inline-block rounded-full border border-gold-deep px-4 py-2 text-[11px] uppercase tracking-[0.1em] text-gold transition hover:bg-gold hover:text-chocolate"
        >
          {t("services.cta")} →
        </a>
      </div>
    </details>
  );
}

export default function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-cream px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-xl">
          <Reveal>
            <Eyebrow>{t("services.eyebrow")}</Eyebrow>
          </Reveal>
          <MaskReveal
            as="h2"
            delay={0.08}
            className="mt-3 font-display text-3xl text-chocolate md:text-4xl"
            html={t("services.headline")}
          />
          <Reveal delay={0.2}>
            <p className="mt-4 text-sm text-chocolate/70">{t("services.body")}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="-mx-6 overflow-x-auto px-6 pb-4">
          <div className="flex w-fit snap-x gap-4">
            {SERVICES.map((service, i) => (
              <ServiceFolder key={service.id} service={service} index={i} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
