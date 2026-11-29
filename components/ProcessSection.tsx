import type { FC } from "react";
import type { Locale } from "@/lib/i18n";

/**
 * Process — Section 04.
 *
 * Four-step engagement: Brief → Sprint → Launch → Operate.
 * Editorial diagram on the left (numerals + hair-thin connectors),
 * narrative on the right. Pull-quote anchors the bottom.
 */

type Step = {
  number: string;
  title: string;
  body: string;
};

const STEPS_EN: Step[] = [
  {
    number: "I",
    title: "Discovery",
    body:
      "A 30-minute call to understand what your company needs, what is holding its work back and where it can grow. Then we pick the layer that fits: a website, automation or AI.",
  },
  {
    number: "II",
    title: "Sprint",
    body:
      "A defined scope and a fixed fee, with a weekly demo of what is done. Specialist engineers deliver the project.",
  },
  {
    number: "III",
    title: "Launch",
    body:
      "We deploy the system on Vercel, hand over full access and train your team to use it once the project is done.",
  },
  {
    number: "IV",
    title: "Operate",
    body:
      "An optional monthly service for those who would rather not think about hosting, edits and keeping up with new AI updates.",
  },
];

const STEPS_AR: Step[] = [
  {
    number: "1",
    title: "الاستكشاف",
    body:
      "مكالمة مدتها 30 دقيقة، نفهم خلالها احتياج شركتكم، وما يعيق عملها، وفرص النمو المتاحة لها، ثم نحدد الطبقة الأنسب لكم: موقع، أو أتمتة، أو ذكاء اصطناعي.",
  },
  {
    number: "2",
    title: "التنفيذ",
    body:
      "نطاق عمل محدد وسعر ثابت، مع عرض توضيحي أسبوعي لما أُنجز. يتولى تنفيذ المشروع مهندسون متخصصون.",
  },
  {
    number: "3",
    title: "الإطلاق",
    body:
      "نطلق النظام على Vercel، ونسلّمكم جميع الصلاحيات، وندرّب فريقكم على استخدامه بعد انتهاء المشروع.",
  },
  {
    number: "4",
    title: "التشغيل",
    body:
      "خدمة اختيارية باشتراك شهري، لمن يفضّل ألا ينشغل بالاستضافة والتعديلات ومواكبة التحديثات الجديدة للذكاء الاصطناعي.",
  },
];

const ProcessSection: FC<{ locale?: Locale }> = ({ locale = "en" }) => {
  const ar = locale === "ar";
  const STEPS = ar ? STEPS_AR : STEPS_EN;
  return (
    <section
      id="process"
      className="relative z-10 bg-paper-deep hairline-top hairline-bottom"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-32">
        <div className="grid lg:grid-cols-[1fr_600px] gap-8 lg:gap-14 mb-14 lg:mb-20 items-end">
          <h2 className="display text-[40px] sm:text-[60px] lg:text-[80px] text-ink-900 leading-[0.95]">
            {ar ? "أربع خطوات واضحة،" : "Four clear steps,"}<br />
            {ar ? "نضعها بين أيديكم قبل أن يبدأ العمل." : "in your hands before work begins."}
          </h2>
          <p className="text-[17px] lg:text-[18px] leading-[1.65] text-ink-700 max-w-reading">
            {ar
              ? "بلا ورش عمل مطوّلة ولا عروض تقديمية. المسار ثابت في كل مشروع، ولا يتغير فيه إلا حجم العمل داخل كل خطوة."
              : "No long workshops, no pitch decks. The path is the same on every project; only the amount of work inside each step changes."}
          </p>
        </div>

        {/* Steps */}
        <ol className="grid gap-4 lg:gap-6 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative hairline border bg-paper-50 p-8 lg:p-9"
            >
              {/* Step numeral */}
              <div className="mb-6">
                <span className="numeral text-[52px] text-copper-500">{step.number}</span>
              </div>

              <h3 className="display text-[28px] text-ink-900 mb-4 leading-[1.05]">
                {step.title}
              </h3>

              <p className="text-[14.5px] leading-[1.6] text-ink-700">{step.body}</p>

              {/* Arrow connector — between items, hidden on last */}
              {i < STEPS.length - 1 && (
                <span
                  className="hidden lg:block absolute top-1/2 -end-3 -translate-y-1/2 z-10 text-ink-500"
                  aria-hidden="true"
                >
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" className="rtl:-scale-x-100">
                    <path
                      d="M0 5h12M9 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </li>
          ))}
        </ol>

        {/* Editorial pull-quote anchor */}
        <figure className="mt-20 lg:mt-24 max-w-[1040px]">
          <blockquote>
            <p className="display text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.12] text-ink-900">
              {ar ? (
                <>
                  نحن لا <span className="display-italic text-copper-500">«نضيف الذكاء الاصطناعي»</span> إلى أعمالكم لمجرد مواكبته، بل نخفف عن فريقكم الأعمال المتكررة التي تستهلك وقته كل أسبوع.
                </>
              ) : (
                <>
                  We don&apos;t <span className="display-italic text-copper-500">&ldquo;add AI&rdquo;</span> to your business just to keep up. We take the repetitive work that eats your team&apos;s time every week off their plate.
                </>
              )}
            </p>
          </blockquote>
          <div className="brass-rule mt-10 mb-6 max-w-md"></div>
          <p className="text-[16px] leading-[1.7] text-ink-700 max-w-reading">
            {ar
              ? "الأدوات اليوم متاحة للجميع، أما حسن الاختيار فليس كذلك: أن تعرف أي ثلاثين بالمئة من العمل تستحق الأتمتة، وأي سبعين بالمئة يجب أن تبقى كما هي."
              : "The tools are available to everyone now. Choosing well is not: knowing which thirty per cent of the work deserves automation, and which seventy per cent should stay as it is."}
          </p>
          <figcaption className="mt-6 flex items-center gap-3 text-[14px] text-ink-500">
            <span className="w-4 h-px bg-ink-400" aria-hidden="true"></span>
            <span>{ar ? "مارات أولاكاييف، المؤسس" : "Marat Ulakaev, founder"}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default ProcessSection;
