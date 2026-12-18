import { Reveal } from '@/components/marketing/Reveal';

interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalPageProps {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200/70">
        <div className="relative mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
          <Reveal>
            <p className="eyebrow">Legal</p>
            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.12] text-brand-600 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-700/75 sm:text-lg">{intro}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="space-y-10">
          {sections.map((section, index) => (
            <Reveal key={section.heading} delay={index * 40}>
              <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
                <h2 className="font-display text-xl font-semibold tracking-tight text-brand-600">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-relaxed text-ink-700/80 sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
