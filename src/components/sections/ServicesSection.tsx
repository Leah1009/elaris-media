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

function ServiceRow({ service, index, isLast }: { service: (typeof SERVICES)[number]; index: number; isLast: boolean }) {
  const { t } = useLanguage();
  return (
    <Reveal
      delay={(index % 6) * 0.05}
      className={`group py-6 ${isLast ? "" : "border-b border-ink/15"}`}
    >
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-baseline gap-5">
          <span className="font-display text-sm text-ink/30 transition-colors duration-300 group-hover:text-pink-deep">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-display text-xl text-ink">{t(service.titleKey)}</h3>
            <p className="mt-1.5 max-w-sm text-sm text-ink/60">{t(service.bodyKey)}</p>
          </div>
        </div>
        <a
          href="#contact"
          className="mt-1 hidden shrink-0 text-[11px] uppercase tracking-[0.1em] text-ink underline decoration-pink-deep decoration-2 underline-offset-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inline-block"
        >
          {t("services.cta")} →
        </a>
      </div>
    </Reveal>
  );
}

export default function ServicesSection() {
  const { t } = useLanguage();
  const left = SERVICES.slice(0, 6);
  const right = SERVICES.slice(6);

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
            className="mt-3 font-display text-3xl text-ink md:text-4xl"
            html={t("services.headline")}
          />
          <Reveal delay={0.2}>
            <p className="mt-4 text-sm text-ink/70">{t("services.body")}</p>
          </Reveal>
        </div>

        <div className="grid border-t border-ink/15 md:grid-cols-2 md:gap-x-16">
          <div>
            {left.map((service, i) => (
              <ServiceRow key={service.id} service={service} index={i} isLast={i === left.length - 1} />
            ))}
          </div>
          <div className="border-t border-ink/15 md:border-t-0 md:border-l md:border-ink/15 md:pl-16">
            {right.map((service, i) => (
              <ServiceRow key={service.id} service={service} index={i + 6} isLast={i === right.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
