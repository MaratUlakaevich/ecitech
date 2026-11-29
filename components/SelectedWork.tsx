import type { FC } from "react";
import CaseCard from "./CaseCard";
import { CASES } from "@/lib/cases";
import type { Locale } from "@/lib/i18n";

/**
 * Selected Work — Section 02.
 *
 * Editorial portfolio grid of 6 cases built by the founder and partner
 * team. Each card shows a capture of the live site under a dark scrim
 * (brand gradient when there is no capture): niche + name + story + stack.

 *
 * Click-through points to live URL on Vercel/custom domain.
 */

const T = {
  en: {
    h2a: "Six projects live today,",
    h2b: "in six different",
    h2c: " markets.",
    lead:
      "We have launched projects for a floral boutique, a perfume house, a B2B software product, a medical clinic, a construction firm in Saudi Arabia, and a museum that hosts cultural events.",
    bridgeA: "Every one of these projects started with a website. ",
    bridgeB: "And the next layer",
    bridgeC: " is the automation and systems that run behind it.",
    more: "See the three layers",
  },
  ar: {
    h2a: "ستة مشاريع تعمل اليوم،",
    h2b: "في ستة أسواق",
    h2c: " مختلفة.",
    lead:
      "أطلقنا مشاريع لمتجر زهور، ودار عطور، ومنتج برمجي للشركات، وعيادة طبية، وشركة مقاولات في السعودية، ومتحف يقدّم فعاليات ثقافية.",
    bridgeA: "كل مشروع منها بدأ بموقع. ",
    bridgeB: "والطبقة التالية",
    bridgeC: " هي الأتمتة والأنظمة التي تعمل خلفه.",
    more: "اطّلع على الطبقات الثلاث",
  },
};

const SelectedWork: FC<{ locale?: Locale }> = ({ locale = "en" }) => {
  const t = T[locale];
  return (
    <section
      id="work"
      className="relative z-10 hairline-top hairline-bottom bg-paper-soft"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-32">
        {/* Section header */}
        <div className="grid lg:grid-cols-[1fr_600px] gap-8 lg:gap-14 mb-14 lg:mb-20 items-end">
          <h2 className="display text-[40px] sm:text-[60px] lg:text-[80px] text-ink-900 leading-[0.95]">
            {t.h2a}<br />
            <span className="display-italic text-copper-500">{t.h2b}</span>{t.h2c}
          </h2>
          <p className="text-[17px] lg:text-[18px] leading-[1.65] text-ink-700 max-w-reading">
            {t.lead}
          </p>
        </div>

        {/* Case grid */}
        <ol className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CASES.filter((c) => c.featured).map((c) => (
            <li key={c.brand}>
              <CaseCard c={c} locale={locale} />
            </li>
          ))}
        </ol>

        {/* Footer line — bridge to practice */}
        <div className="mt-16 lg:mt-24 hairline-top pt-10 flex flex-col lg:flex-row gap-6 lg:items-end lg:justify-between">
          <p className="display text-[26px] lg:text-[34px] text-ink-900 leading-[1.15] max-w-[680px]">
            {t.bridgeA}<span className="display-italic text-copper-500">{t.bridgeB}</span>{t.bridgeC}
          </p>
          <a href="#practice" className="link-editorial whitespace-nowrap self-start lg:self-auto">
            {t.more}
          </a>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
