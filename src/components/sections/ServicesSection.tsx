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

const FOLDER_COLORS = [
  { tab: "bg-chocolate-soft", body: "bg-chocolate" },
  { tab: "bg-gold", body: "bg-gold-deep" },
  { tab: "bg-chocolate", body: "bg-chocolate-soft" },
];

const INDENT = [0, 14, 28, 42];

function ServiceFolder({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const { t } = useLanguage();
  const color = FOLDER_COLORS[index % FOLDER_COLORS.length];

  return (
    <details
      className="group relative"
      style={{ marginLeft: `${INDENT[index % INDENT.length]}px`, marginTop: index === 0 ? 0 : "-10px" }}
    >
      <summary className="relative block cursor-pointer list-none marker:content-none">
        <span
          className={`absolute -top-4 left-0 h-5 w-[42%] max-w-[210px] rounded-t-md ${color.tab}`}
        />
        <span
          className={`relative z-10 flex items-center justify-between gap-4 rounded-md rounded-tl-none px-5 py-4 shadow-[0_10px_20px_-10px_rgba(20,17,16,0.5)] transition-shadow group-open:ring-2 group-open:ring-gold sm:px-6 ${color.body}`}
        >
          <span className="flex items-baseline gap-3">
            <span className="font-display text-xs text-cream-soft/40">{String(index + 1).padStart(2, "0")}</span>
            <span className="font-display text-base text-cream-soft sm:text-lg">{t(service.titleKey)}</span>
          </span>
          <span className="shrink-0 text-xl leading-none text-cream-soft transition-transform duration-200 group-open:rotate-45">
            +
          </span>
        </span>
      </summary>

      <div className="relative z-10 -mt-px rounded-b-md border border-t-0 border-chocolate/15 bg-cream-soft px-5 py-5 sm:px-6">
        <p className="max-w-xl text-[13px] leading-relaxed text-chocolate/75 sm:text-sm">{t(service.bodyKey)}</p>
        <a
          href="#contact"
          className="mt-4 inline-block rounded-full border border-chocolate px-5 py-2.5 text-[11px] uppercase tracking-[0.1em] text-chocolate transition hover:bg-chocolate hover:text-cream-soft"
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
      <div className="mx-auto max-w-3xl">
        <div className="mb-14">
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
            <p className="mt-4 max-w-xl text-sm text-chocolate/70">{t("services.body")}</p>
          </Reveal>
        </div>

        <div className="pt-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={0.03 * i}>
              <ServiceFolder service={service} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
