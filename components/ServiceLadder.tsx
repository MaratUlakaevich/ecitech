import type { FC } from "react";

/**
 * Service Ladder — Section 03.
 *
 * The studio's structural moat: Sites → Automation → Integration as a
 * single product trajectory. Three editorial rows + an entry-tier
 * tripwire ("AI Readiness Audit") featured at top. Each row is a
 * horizontal composition: roman numeral, big serif tier name, body
 * copy, included list, "Read more" link.
 *
 * Pricing is intentionally NOT shown anywhere on the site (no amounts in copy
 * or metadata); the price is named per project before work starts.
 */
import { book } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";

type Tier = {
  slug: string;
  title: string;
  body: string;
  meta: string[];
};

const COPY = {
  en: {
    audit: {
      slug: "audit",
      title: "AI Readiness Audit",
      body:
        "Five days led by specialist engineers. You get three pilots scoped with expected ROI, in a fifteen-page report written for the people who sign off.",
      meta: ["5 days", "Fixed fee", "No obligation to continue"],
    },
    auditTitle: ["AI Readiness", "Audit"],
    tiers: [
      {
        slug: "sites",
        title: "Sites",
        body:
          "We build custom Next.js websites for businesses that ready-made templates don’t suit. From a single landing page to a multilingual catalog, on a foundation that can carry growth after launch.",
        meta: ["2–10 weeks", "Next.js on Vercel", "English, Arabic, Russian"],
      },
      {
        slug: "automation",
        title: "Automation",
        body:
          "Once the site is live, we automate the work behind it: we route WhatsApp Business conversations, connect the site to HubSpot and Zoho CRM, take in leads from portals and online platforms, and run a monthly service that improves your search visibility.",
        meta: ["4–8 weeks", "WhatsApp, CRM, portals", "Retainer option"],
      },
      {
        slug: "integration",
        title: "AI",
        body:
          "We build AI agents, a system that answers questions from your company’s documents (RAG), and custom CRM workflows. Your site becomes a working system and saves your team hours of work.",
        meta: ["6–16 weeks", "Agents, RAG, custom builds", "Bilingual delivery"],
      },
    ] as Tier[],
    apps: {
      slug: "apps",
      title: "Web and mobile apps",
      body:
        "We build the apps and systems that help your team get its work done and make it easy for clients to deal with you: iOS and Android apps, client portals and internal systems, as a standalone project. We start with a first version that solves one real problem, launch it, then grow it around what its users actually do.",
      meta: ["8–20 weeks", "Web, iOS, Android", "Fixed price per project"],
    },
    appsLabel: "Alongside the layers",
    appsCta: "See apps",
    entry: "Entry point, before the layers",
    auditCta: "How the audit works",
    tierCta: "See what's included",
    h2a: "Three layers,",
    h2b: "from website to AI",
    lead:
      "Most web development companies stop at delivering the website. We start there, then automate the operations behind it, then add AI wherever it brings clear value. Moving to the next layer is entirely optional, and the decision is yours.",
    footA: "Not sure which layer fits? ",
    footB: "Start with the audit.",
    footC: " Five days, fixed fee, and the plan stays in your hands whether or not you continue.",
  },
  ar: {
    audit: {
      slug: "audit",
      title: "تقييم الجاهزية للذكاء الاصطناعي",
      body:
        "خمسة أيام بإشراف مهندسين متخصصين. تحصلون على ثلاثة مشاريع تجريبية محددة النطاق مع العائد المتوقع، في تقرير من خمس عشرة صفحة مكتوب لأصحاب القرار.",
      meta: ["5 أيام", "سعر ثابت", "دون التزام بالمتابعة"],
    },
    auditTitle: ["تقييم الجاهزية", "للذكاء الاصطناعي"],
    tiers: [
      {
        slug: "sites",
        title: "المواقع",
        body:
          "نبني مواقع مخصصة بتقنية Next.js للشركات التي لا تناسبها القوالب الجاهزة. من صفحة هبوط واحدة إلى كتالوج متعدد اللغات، وبأساس يتحمّل النمو بعد الإطلاق.",
        meta: ["2–10 أسابيع", "Next.js على Vercel", "العربية والإنجليزية والروسية"],
      },
      {
        slug: "automation",
        title: "الأتمتة",
        body:
          "بعد إطلاق الموقع نؤتمت العمل خلفه: نوجّه محادثات واتساب للأعمال، ونربط الموقع بـ HubSpot وZoho CRM، ونستقبل العملاء المحتملين من البوابات والمنصات الإلكترونية، ونقدّم خدمة شهرية لتحسين ظهور الموقع في محركات البحث.",
        meta: ["4–8 أسابيع", "واتساب، CRM، البوابات", "خيار الاشتراك الشهري"],
      },
      {
        slug: "integration",
        title: "الذكاء الاصطناعي",
        body:
          "نبني وكلاء بالذكاء الاصطناعي، ونظامًا يجيب عن الأسئلة من وثائق شركتكم (RAG)، وسير عمل مخصصًا لإدارة العملاء. وهكذا يصبح موقعكم نظامًا يعمل، ويوفّر على فريقكم ساعات من العمل.",
        meta: ["6–16 أسبوعًا", "وكلاء، RAG، تطوير مخصص", "تسليم بلغتين"],
      },
    ] as Tier[],
    apps: {
      slug: "apps",
      title: "تطبيقات الويب والجوال",
      body:
        "نبني التطبيقات والأنظمة التي تساعد فريقكم على إنجاز عمله، وتساعد عملاءكم على التعامل معكم بسهولة: تطبيقات iOS وAndroid، وبوابات العملاء، والأنظمة الداخلية، كمشروع قائم بذاته. نبدأ بنسخة أولى تحل مشكلة حقيقية واحدة، ونطلقها، ثم نطوّرها بحسب ما يفعله مستخدموها فعلًا.",
      meta: ["8–20 أسبوعًا", "ويب، iOS، Android", "سعر ثابت لكل مشروع"],
    },
    appsLabel: "إلى جانب الطبقات",
    appsCta: "اطّلع على التطبيقات",
    entry: "نقطة البداية، قبل الطبقات",
    auditCta: "كيف يتم التقييم",
    tierCta: "ماذا يشمل",
    h2a: "ثلاث طبقات،",
    h2b: "من الموقع الإلكتروني إلى الذكاء الاصطناعي",
    lead:
      "تكتفي معظم شركات تطوير المواقع بتسليم الموقع الإلكتروني. أما نحن فنبدأ به، ثم نؤتمت العمليات التي تقف خلفه، ثم نضيف الذكاء الاصطناعي حيثما تتحقق منه فائدة واضحة. والانتقال إلى الطبقة التالية اختياري تمامًا، ويعود قراره إليكم.",
    footA: "لستم متأكدين أي طبقة تناسبكم؟ ",
    footB: "ابدأوا بالتقييم.",
    footC: " خمسة أيام، بسعر ثابت، والخطة تبقى بين أيديكم سواء أكملتم معنا أم لا.",
  },
};

const TierRow: FC<{
  tier: Tier;
  locale: Locale;
  cta: string;
  featuredTitle?: string[];
  entryLabel?: string;
  path?: string;
}> = ({ tier, locale, cta, featuredTitle, entryLabel, path }) => (
  <a
    href={href(locale, path ?? `/services#${tier.slug}`)}
    className={`group relative isolate block hairline-bottom py-10 lg:py-14 before:absolute before:inset-y-0 before:-inset-x-4 lg:before:-inset-x-10 before:-z-10 before:transition-colors hover:before:bg-paper-100 ${
      featuredTitle ? "hairline-top" : ""
    }`}
  >
    {/* Hairlines stay on the page gutter; only the hover wash bleeds. */}
    <div className="grid lg:grid-cols-[340px_1fr_180px] gap-5 lg:gap-12 items-start lg:items-center">
      <h3 className="display text-[32px] sm:text-[38px] lg:text-[42px] text-ink-900 leading-[1.02] text-balance">
        {entryLabel && <span className="block mono-eyebrow mb-3">{entryLabel}</span>}
        {featuredTitle ? (
          <>
            {featuredTitle[0]}<br className="hidden lg:block" /> {featuredTitle[1]}
          </>
        ) : (
          tier.title
        )}
      </h3>
      <div>
        <p className="text-[16px] leading-[1.65] text-ink-700 max-w-measure">
          {tier.body}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[13.5px] text-ink-500">
          {tier.meta.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
      <div className="flex items-center lg:justify-end gap-3 text-ink-700 transition-colors group-hover:text-copper-ink">
        <span className="smallcaps whitespace-nowrap">{cta}</span>
        <span className="w-12 h-px bg-current origin-left rtl:origin-right scale-x-[0.6] transition-transform duration-200 ease-out group-hover:scale-x-100"></span>
      </div>
    </div>
  </a>
);

const ServiceLadder: FC<{ locale?: Locale }> = ({ locale = "en" }) => {
  const t = COPY[locale];
  const b = book(locale);
  return (
    <section
      id="practice"
      className="relative z-10 max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-32"
    >
      {/* Header */}
      <div className="grid lg:grid-cols-[1fr_600px] gap-8 lg:gap-14 mb-14 lg:mb-20 items-end">
        <h2 className="display text-[40px] sm:text-[60px] lg:text-[80px] text-ink-900 leading-[0.95]">
          {t.h2a}<br />
          <span className="display-italic text-copper-500">{t.h2b}</span>.
        </h2>
        <p className="text-[17px] lg:text-[18px] leading-[1.65] text-ink-700 max-w-reading">
          {t.lead}
        </p>
      </div>

      {/* Tripwire row — featured */}
      <TierRow tier={t.audit} locale={locale} cta={t.auditCta} featuredTitle={t.auditTitle} entryLabel={t.entry} />

      {/* Three core tiers */}
      {t.tiers.map((tier) => (
        <TierRow key={tier.slug} tier={tier} locale={locale} cta={t.tierCta} />
      ))}

      {/* Apps — a separate service, outside the three-layer ladder */}
      <TierRow tier={t.apps} locale={locale} cta={t.appsCta} entryLabel={t.appsLabel} path="/services/apps" />

      {/* Footer affordance */}
      <div className="mt-14 lg:mt-20 hairline-top pt-10 flex flex-col lg:flex-row gap-6 lg:items-end lg:justify-between">
        <p className="text-[16px] leading-[1.65] text-ink-700 max-w-reading">
          {t.footA}<span className="text-ink-900">{t.footB}</span>{t.footC}
        </p>
        <a href={b.href} className="link-editorial whitespace-nowrap self-start lg:self-auto">
          {b.label}
        </a>
      </div>
    </section>
  );
};

export default ServiceLadder;
