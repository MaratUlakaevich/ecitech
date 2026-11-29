import Link from "next/link";
import MastheadHeader from "../MastheadHeader";
import EditorialFooter from "../EditorialFooter";
import FinalCTA from "../FinalCTA";
import BreadcrumbsLd from "../seo/BreadcrumbsLd";
import { book } from "@/lib/site";
import { href, type Locale } from "@/lib/i18n";

type Layer = {
  slug: string;
  title: string;
  lead: string;
  deliverables: string[];
  duration: string;
};

const T = {
  en: {
    crumbs: ["Home", "Practice"],
    h1a: "Three layers,",
    h1b: "from website to AI.",
    lead:
      "Most web development companies stop at delivering the website. We start there, then automate the operations behind it, then add AI wherever it brings clear value. Moving to the next layer is entirely optional, and the decision is yours.",
    auditLink: "How the audit works",
    auditTitle: ["AI Readiness", "Audit"],
    auditBody:
      "Five days led by specialist engineers. You get three pilots scoped with expected ROI, in a fifteen-page report written for the people who sign off. Fixed fee, agreed before the work starts, no obligation to continue.",
    timeline: "Typical timeline",
    priceA: "Pricing is ",
    priceB: "per project, not per hour",
    priceBody:
      "We price every project as a fixed amount, not by the hour, and name the exact sum before work starts. Every engagement begins with the fixed-fee audit, and the plan stays in your hands whether or not you continue. Delivery in Arabic and English is included where needed.",
    tiers: [] as { name: string; what: string; price: string; time: string }[],
    extras: "",
    appsEyebrow: "Also",
    appsTitle: "Web and mobile apps",
    appsBody: "We build client portals, internal systems and apps for iOS and Android as standalone projects.",
    appsLink: "How we build apps",
    layers: [
      {
        slug: "sites",
        title: "Sites",
        lead:
          "We build custom Next.js websites for businesses that ready-made templates don’t suit. From a single landing page to a multilingual catalog, on a foundation that can carry growth after launch.",
        deliverables: [
          "Design built around each brand’s identity",
          "Next.js on Vercel, with a 100/100 Lighthouse target",
          "Full support for Arabic, English and Russian",
          "Search engine optimisation, with sitemap and structured data",
          "GA4, Tag Manager and Search Console setup",
        ],
        duration: "2–10 weeks",
      },
      {
        slug: "automation",
        title: "Automation",
        lead:
          "Once the site is live, we automate the work behind it: we route WhatsApp Business conversations, connect the site to your CRM, and automate repeating processes.",
        deliverables: [
          "WhatsApp Business with lead routing to your team",
          "HubSpot or Zoho CRM set up and connected to the site",
          "Leads from portals such as Bayut and Property Finder in one inbox",
          "Repeating tasks automated with n8n and Make",
          "SEO and content management on a monthly retainer",
        ],
        duration: "4–8 weeks",
      },
      {
        slug: "integration",
        title: "AI",
        lead:
          "We build AI agents, a system that answers questions from your company’s documents (RAG), and custom CRM workflows. Your site becomes a working system and saves your team hours of work.",
        deliverables: [
          "A system that answers questions from your own documents (RAG)",
          "Text and voice conversational agents (Claude and GPT)",
          "Custom CRM extensions and account dashboards",
          "Semantic search across your documents, with access control",
          "Bilingual delivery in English and Arabic",
        ],
        duration: "6–16 weeks",
      },
    ] as Layer[],
  },
  ar: {
    crumbs: ["الرئيسية", "الخدمات"],
    h1a: "ثلاث طبقات،",
    h1b: "من الموقع الإلكتروني إلى الذكاء الاصطناعي.",
    lead:
      "تكتفي معظم شركات تطوير المواقع بتسليم الموقع الإلكتروني. أما نحن فنبدأ به، ثم نؤتمت العمليات التي تقف خلفه، ثم نضيف الذكاء الاصطناعي حيثما تتحقق منه فائدة واضحة. والانتقال إلى الطبقة التالية اختياري تمامًا، ويعود قراره إليكم.",
    auditLink: "كيف يتم التقييم",
    auditTitle: ["تقييم الجاهزية", "للذكاء الاصطناعي"],
    auditBody:
      "خمسة أيام بإشراف مهندسين متخصصين. تحصلون على ثلاثة مشاريع تجريبية محددة النطاق مع العائد المتوقع، في تقرير من خمس عشرة صفحة مكتوب لأصحاب القرار. بسعر ثابت يُحدَّد قبل بدء العمل، ودون التزام بالمتابعة.",
    timeline: "المدة المعتادة",
    priceA: "التسعير ",
    priceB: "لكل مشروع، لا بالساعة",
    priceBody:
      "نسعّر كل مشروع بمبلغ ثابت، لا بالساعة، ونحدد المبلغ الدقيق قبل بدء العمل. يبدأ كل مشروع بتقييم بسعر ثابت، وتبقى الخطة بين أيديكم سواء أكملتم معنا أم لا. ويشمل السعر التسليم باللغتين العربية والإنجليزية عند الحاجة.",
    tiers: [] as { name: string; what: string; price: string; time: string }[],
    extras: "",
    appsEyebrow: "أيضًا",
    appsTitle: "تطبيقات الويب والجوال",
    appsBody: "نبني بوابات العملاء، والأنظمة الداخلية، وتطبيقات iOS وAndroid، كمشروع قائم بذاته.",
    appsLink: "كيف نبني التطبيقات",
    layers: [
      {
        slug: "sites",
        title: "المواقع",
        lead:
          "نبني مواقع مخصصة بتقنية Next.js للشركات التي لا تناسبها القوالب الجاهزة. من صفحة هبوط واحدة إلى كتالوج متعدد اللغات، وبأساس يتحمّل النمو بعد الإطلاق.",
        deliverables: [
          "تصميم مخصص لهوية كل علامة تجارية",
          "Next.js على Vercel، بهدف 100/100 في Lighthouse",
          "دعم كامل للعربية والإنجليزية والروسية",
          "تهيئة الموقع لمحركات البحث، مع خريطة الموقع والبيانات المنظمة",
          "إعداد GA4 وTag Manager وSearch Console",
        ],
        duration: "2–10 أسابيع",
      },
      {
        slug: "automation",
        title: "الأتمتة",
        lead:
          "بعد إطلاق الموقع نؤتمت العمل خلفه: نوجّه محادثات واتساب للأعمال، ونربط الموقع بنظام إدارة العملاء، ونؤتمت العمليات المتكررة.",
        deliverables: [
          "واتساب للأعمال (WhatsApp Business) مع توجيه العملاء المحتملين إلى فريقكم",
          "إعداد HubSpot أو Zoho CRM وربطهما بالموقع",
          "العملاء المحتملون من بوابات مثل Bayut وProperty Finder في صندوق وارد واحد",
          "أتمتة المهام المتكررة عبر n8n وMake",
          "تحسين محركات البحث وإدارة المحتوى باشتراك شهري",
        ],
        duration: "4–8 أسابيع",
      },
      {
        slug: "integration",
        title: "الذكاء الاصطناعي",
        lead:
          "نبني وكلاء بالذكاء الاصطناعي، ونظامًا يجيب عن الأسئلة من وثائق شركتكم (RAG)، وسير عمل مخصصًا لإدارة العملاء. وهكذا يصبح موقعكم نظامًا يعمل، ويوفّر على فريقكم ساعات من العمل.",
        deliverables: [
          "نظام يجيب عن الأسئلة من مستنداتكم الخاصة (RAG)",
          "وكلاء محادثة بالنص والصوت (Claude وGPT)",
          "إضافات مخصصة لنظام إدارة العملاء، ولوحات متابعة الحسابات",
          "بحث دلالي في وثائقكم مع التحكم بالصلاحيات",
          "تسليم باللغتين العربية والإنجليزية",
        ],
        duration: "6–16 أسبوعًا",
      },
    ] as Layer[],
  },
};

export default function ServicesContent({ locale }: { locale: Locale }) {
  const t = T[locale];
  const b = book(locale);
  return (
    <>
      <BreadcrumbsLd
        items={[
          { name: t.crumbs[0], url: href(locale, "/") },
          { name: t.crumbs[1], url: href(locale, "/services") },
        ]}
      />

      <MastheadHeader locale={locale} />

      <main id="main" className="relative">
        {/* Page hero */}
        <section className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 pb-16 lg:pt-20 lg:pb-28">
          <h1 className="display text-[44px] sm:text-[68px] lg:text-[96px] text-ink-900 leading-[0.98] max-w-hero">
            {t.h1a}<br />
            <span className="display-italic text-copper-500">{t.h1b}</span>
          </h1>
          <p className="mt-10 max-w-reading text-[19px] lg:text-[21px] leading-[1.6] text-ink-700">
            {t.lead}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
            <Link href={b.href} className="btn-primary">
              <span>{b.label}</span>
              <span className="arrow" aria-hidden="true"></span>
            </Link>
            <Link href="#audit" className="link-editorial">
              {t.auditLink}
            </Link>
          </div>
        </section>

        {/* Audit tripwire */}
        <section id="audit" className="hairline-top hairline-bottom bg-paper-soft scroll-mt-6">
          <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-14 lg:py-20 grid lg:grid-cols-[280px_1fr_220px] gap-6 lg:gap-12 items-start lg:items-center">
            <h2 className="display text-[32px] sm:text-[40px] lg:text-[44px] text-ink-900 leading-[1.02]">
              {t.auditTitle[0]}<br className="hidden lg:block" /> {t.auditTitle[1]}
            </h2>
            <p className="text-[16px] leading-[1.65] text-ink-700 max-w-measure">
              {t.auditBody}
            </p>
            <Link
              href={b.href}
              className="group inline-flex items-center gap-3 min-h-11 text-ink-900 hover:text-copper-ink transition-colors"
            >
              <span className="smallcaps whitespace-nowrap">{b.label}</span>
              <span className="w-12 h-px bg-current origin-left rtl:origin-right scale-x-[0.6] transition-transform duration-200 ease-out group-hover:scale-x-100"></span>
            </Link>
          </div>
        </section>

        {/* Three layers — long form */}
        <section className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-16 lg:py-28 space-y-16 lg:space-y-28">
          {t.layers.map((layer) => (
            <article
              key={layer.slug}
              id={layer.slug}
              className="grid lg:grid-cols-[200px_1fr] gap-4 lg:gap-16 scroll-mt-6"
            >
              <div className="lg:pt-5">
                <div className="mono-eyebrow mb-1">{t.timeline}</div>
                <div className="text-[15px] text-ink-800">{layer.duration}</div>
              </div>

              <div>
                <h2 className="display text-[40px] sm:text-[60px] lg:text-[72px] text-ink-900 leading-[0.98] mb-6">
                  {layer.title}
                </h2>
                <p className="text-[17px] lg:text-[18px] leading-[1.65] text-ink-700 max-w-reading mb-10">
                  {layer.lead}
                </p>
                <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-3">
                  {layer.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-[15px] leading-[1.55] text-ink-800">
                      <span className="mt-[0.7em] w-3 h-px bg-copper-500 shrink-0" aria-hidden="true"></span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        {/* Apps: a separate practice with its own page */}
        <section id="apps" className="hairline-top scroll-mt-6">
          <Link
            href={href(locale, "/services/apps")}
            className="group block max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-14 lg:py-20 grid lg:grid-cols-[200px_1fr_auto] gap-4 lg:gap-16 lg:items-center"
          >
            <div className="mono-eyebrow">{t.appsEyebrow}</div>
            <div>
              <h2 className="display text-[36px] sm:text-[48px] lg:text-[56px] text-ink-900 leading-[1] group-hover:text-copper-ink transition-colors">
                {t.appsTitle}
              </h2>
              <p className="mt-4 max-w-reading text-[16px] leading-[1.65] text-ink-700">{t.appsBody}</p>
            </div>
            <span className="inline-flex items-center gap-3 min-h-11 text-ink-900 group-hover:text-copper-ink transition-colors">
              <span className="smallcaps whitespace-nowrap">{t.appsLink}</span>
              <span className="w-12 h-px bg-current origin-left rtl:origin-right scale-x-[0.6] transition-transform duration-200 ease-out group-hover:scale-x-100"></span>
            </span>
          </Link>
        </section>

        {/* Pricing note */}
        <section className="hairline-top bg-paper-soft">
          <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-14 lg:py-20">
            <h2 className="display text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.1] text-ink-900 max-w-[920px]">
              {t.priceA}<span className="display-italic text-copper-500">{t.priceB}</span>.
            </h2>
            <p className="mt-6 max-w-reading text-[16px] leading-[1.65] text-ink-700">
              {t.priceBody}
            </p>
            {t.tiers.length > 0 && (
              <ul className="mt-12 hairline-top">
                {t.tiers.map((tier) => (
                  <li
                    key={tier.name}
                    className="hairline-bottom py-6 grid gap-2 md:grid-cols-[200px_1fr_220px_140px] md:gap-8 md:items-baseline"
                  >
                    <span className="display text-[26px] text-ink-900 leading-[1.1]">{tier.name}</span>
                    <span className="text-[15px] leading-[1.55] text-ink-700">{tier.what}</span>
                    <span className="text-[17px] text-ink-900 tabular-nums">{tier.price}</span>
                    <span className="text-[14px] text-ink-500">{tier.time}</span>
                  </li>
                ))}
              </ul>
            )}
            {t.extras && (
              <p className="mt-8 max-w-reading text-[15px] leading-[1.65] text-ink-700">{t.extras}</p>
            )}
          </div>
        </section>
      </main>

      <FinalCTA locale={locale} />
      <EditorialFooter locale={locale} />
    </>
  );
}
