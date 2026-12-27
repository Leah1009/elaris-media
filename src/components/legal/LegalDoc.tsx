import Eyebrow from "@/components/Eyebrow";

export type LegalSection = { heading: string; body: string[] };

export type LegalDocData = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalDoc({ data }: { data: LegalDocData }) {
  return (
    <main className="bg-cream px-6 pb-28 pt-40 md:pt-48">
      <div className="mx-auto max-w-2xl">
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h1 className="mt-3 font-display text-3xl text-chocolate md:text-4xl">{data.title}</h1>
        <p className="mt-3 text-[12px] uppercase tracking-[0.1em] text-chocolate/45">{data.updated}</p>
        <p className="mt-8 text-sm leading-relaxed text-chocolate/70">{data.intro}</p>

        <div className="mt-12 flex flex-col divide-y divide-ink/10 border-t border-ink/10">
          {data.sections.map((section, i) => (
            <section key={i} className="py-7">
              <h2 className="font-display text-lg text-chocolate">{section.heading}</h2>
              <div className="mt-3 flex flex-col gap-3">
                {section.body.map((p, j) => (
                  <p key={j} className="text-sm leading-relaxed text-chocolate/70">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
