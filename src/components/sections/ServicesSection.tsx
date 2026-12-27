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

const ROTATIONS = [-2.5, 1.5, -1.5, 2.5, -2, 1.8];

function ServiceCard({
  service,
  rowIndex,
  displayIndex,
}: {
  service: (typeof SERVICES)[number];
  rowIndex: number;
  displayIndex: number;
}) {
  const { t } = useLanguage();
  const rotation = ROTATIONS[rowIndex % ROTATIONS.length];

  return (
    <a
      href="#contact"
      style={{ transform: `rotate(${rotation}deg)`, marginLeft: rowIndex === 0 ? 0 : "-3.25rem" }}
      className="group relative z-0 flex h-[310px] w-[188px] shrink-0 flex-col overflow-hidden border border-ink/15 bg-cream-soft p-4 transition-all duration-300 hover:z-30 hover:-translate-y-2 hover:rotate-0 hover:border-chocolate md:h-[320px] md:w-[200px]"
    >
      <span className="block h-[3px] w-10 bg-gold-deep" />
      <span className="mt-4 font-display text-3xl text-chocolate/15">{String(displayIndex + 1).padStart(2, "0")}</span>
      <h3 className="mt-3 max-w-[7rem] font-display text-[15px] leading-tight text-chocolate transition-[max-width] duration-300 group-hover:max-w-none">
        {t(service.titleKey)}
      </h3>
      <p className="mt-2 line-clamp-2 max-w-[7rem] text-[12px] leading-relaxed text-chocolate/60 transition-[max-width] duration-300 group-hover:max-w-none">
        {t(service.bodyKey)}
      </p>
      <span className="mt-auto pt-3 text-[11px] uppercase tracking-[0.1em] text-chocolate/40 transition group-hover:text-gold-deep">
        {t("services.cta")} →
      </span>
    </a>
  );
}

export default function ServicesSection() {
  const { t } = useLanguage();
  const rowOne = SERVICES.slice(0, 6);
  const rowTwo = SERVICES.slice(6);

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

        <div className="hidden md:block">
          <Reveal className="flex pl-[3.25rem] pt-4">
            {rowOne.map((service, i) => (
              <ServiceCard key={service.id} service={service} rowIndex={i} displayIndex={i} />
            ))}
          </Reveal>
          <Reveal delay={0.08} className="mt-12 flex pl-[3.25rem] pt-4">
            {rowTwo.map((service, i) => (
              <ServiceCard key={service.id} service={service} rowIndex={i} displayIndex={i + 6} />
            ))}
          </Reveal>
        </div>

        <div className="flex flex-col divide-y divide-ink/15 border-t border-ink/15 md:hidden">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={(i % 6) * 0.05} className="py-5">
              <a href="#contact" className="flex items-start gap-4">
                <span className="font-display text-sm text-chocolate/30">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-lg text-chocolate">{t(service.titleKey)}</h3>
                  <p className="mt-1 text-sm text-chocolate/60">{t(service.bodyKey)}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
