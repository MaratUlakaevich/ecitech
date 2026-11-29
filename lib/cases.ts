/**
 * Portfolio cases — single source for the home "Selected work" grid
 * (featured only) and the /portfolio page (all). Work by the founder
 * and partner team; framed as "our team", not as studio clients.
 */
export type Case = {
  niche: string;
  brand: string;
  /** Optional part of the brand set upright; the rest renders italic. */
  emphasis?: string;
  story: string;
  stack: string;
  /** Arabic copy for the /ar site. */
  ar: { niche: string; story: string; stack?: string };
  href: string;
  plate: keyof typeof PLATES;
  /** First-screen capture of the live site in /public/img/work (1440x1080). */
  shot?: string;
  featured?: boolean;
};

// Light at the top (ink niche label), dark across the bottom third
// (white display title). Every stop pair keeps both labels >= 4.5:1.
export const PLATES = {
  "plate-rose":   "linear-gradient(180deg, #F5E0D9 0%, #D89B89 42%, #5B2E26 100%)",
  "plate-bone":   "linear-gradient(180deg, #E8E4DC 0%, #B5B1A8 42%, #2E2C28 100%)",
  "plate-amber":  "linear-gradient(180deg, #E4C892 0%, #A47935 42%, #2E1F0C 100%)",
  "plate-night":  "linear-gradient(180deg, #DCDEE6 0%, #6B7186 42%, #1A1D2E 100%)",
  "plate-sand":   "linear-gradient(180deg, #ECDEC1 0%, #B7986A 42%, #4A3618 100%)",
  "plate-walnut": "linear-gradient(180deg, #E8DAC8 0%, #A07A57 42%, #3C281B 100%)",
  "plate-slate":  "linear-gradient(180deg, #DCE0E6 0%, #7E8BA1 42%, #1F2A3E 100%)",
  "plate-moss":   "linear-gradient(180deg, #DDE2C8 0%, #88996B 42%, #2E3722 100%)",
  "plate-paper":  "linear-gradient(180deg, #FAFAF8 0%, #C4C0B5 42%, #07070A 100%)",
  "plate-oud":    "linear-gradient(180deg, #EEDCCB 0%, #A8705A 42%, #3A1A17 100%)",
  "plate-ink":    "linear-gradient(180deg, #DEE3EA 0%, #6F8399 42%, #13202F 100%)",
} as const;

export const CASES: Case[] = [
  {
    niche: "Floral boutique, Dubai",
    brand: "Pompon",
    emphasis: "Pompon",
    story:
      "E-commerce site for a Dubai flower shop: a catalog in English, Arabic and Russian, several sizes per bouquet, Stripe payment and an order dashboard for the team.",
    stack: "Next.js, Supabase, Stripe",
    ar: {
      niche: "متجر زهور، دبي",
      story:
        "موقع تجارة إلكترونية لمتجر زهور في دبي: كتالوج بالإنجليزية والعربية والروسية، وأحجام متعددة لكل باقة، ودفع عبر Stripe، ولوحة لإدارة الطلبات للفريق.",
    },
    href: "https://www.pompon.ae/",
    shot: "/img/work/pompon.jpg",
    plate: "plate-rose",
    featured: true,
  },
  {
    niche: "Perfume house, Dubai",
    brand: "Bait Al Choki",
    emphasis: "Choki",
    story:
      "E-commerce site for a Dubai perfume house: body creams and oud. A video at the top of the home page, three languages (English, Arabic and Russian) with full right-to-left support, Stripe or cash on delivery, and an admin dashboard for the owner.",
    stack: "Next.js, Supabase, Stripe",
    ar: {
      niche: "دار عطور، دبي",
      story:
        "موقع تجارة إلكترونية لدار عطور في دبي: كريمات للجسم وعود. فيديو في أعلى الصفحة الرئيسية، وثلاث لغات (الإنجليزية والعربية والروسية) مع دعم كامل للكتابة من اليمين إلى اليسار، ودفع عبر Stripe أو عند الاستلام، ولوحة إدارة للمالكة.",
    },
    href: "https://bait-al-choki.vercel.app/",
    shot: "/img/work/bait-al-choki.jpg",
    plate: "plate-oud",
    featured: true,
  },
  {
    niche: "B2B SaaS, ERP",
    brand: "Relate Business",
    emphasis: "Business",
    story:
      "ERP for service companies that brings tasks, time tracking, invoicing and CRM into one database, so every task is tied to its client, its hours and its cost.",
    stack: "Next.js, NestJS, Postgres",
    ar: {
      niche: "نظام ERP سحابي",
      story:
        "نظام ERP لشركات الخدمات يجمع المهام وتتبّع الوقت والفواتير وإدارة العملاء في قاعدة بيانات واحدة، فترتبط كل مهمة بعميلها وساعاتها وتكلفتها.",
    },
    href: "https://business.relate-verse.tech/",
    plate: "plate-ink",
    featured: true,
  },
  {
    niche: "Medical practice",
    brand: "Aida Isaeva",
    story:
      "A calm introductory site for a medical clinic: elegant type and black-and-white photography.",
    stack: "Next.js, Vercel",
    ar: {
      niche: "عيادة طبية",
      story:
        "موقع تعريفي لعيادة طبية بتصميم هادئ: خطوط أنيقة وصور بالأبيض والأسود، دون مؤثرات حركية.",
    },
    href: "https://aida-isaeva.vercel.app/",
    shot: "/img/work/aida-isaeva.jpg",
    plate: "plate-bone",
    featured: true,
  },
  {
    niche: "Construction, KSA",
    brand: "Investment Floors",
    story:
      "A landing page in English and Arabic for a Saudi contracting company: a gallery of key projects and services organised in language that speaks to enterprise clients.",
    stack: "Next.js, Vercel, EN/AR",
    ar: {
      niche: "مقاولات، السعودية",
      story:
        "صفحة هبوط بالإنجليزية والعربية لشركة مقاولات سعودية: معرض لأبرز المشاريع، وخدمات مصنّفة بلغة تخاطب عملاء الشركات الكبرى.",
    },
    href: "https://www.tawabekalistithmar.com/",
    shot: "/img/work/tawabek.jpg",
    plate: "plate-sand",
    featured: true,
  },
  {
    niche: "Cultural space",
    brand: "Zerno",
    story:
      "A site for a museum, restaurant and workshops under one roof: a long home page on the history of bread, an introduction to the three halls, and a single path to buy tickets.",
    stack: "Next.js, Vercel",
    ar: {
      niche: "مساحة ثقافية",
      story:
        "موقع لمتحف ومطعم وورش عمل تحت سقف واحد: صفحة رئيسية مطوّلة عن تاريخ الخبز، وتعريف بالقاعات الثلاث، ومسار واحد لشراء التذاكر.",
    },
    href: "https://zerno-sigma.vercel.app/",
    shot: "/img/work/zerno.jpg",
    plate: "plate-amber",
    featured: true,
  },
  {
    niche: "Real estate, UAE",
    brand: "Soléva",
    story:
      "A sales page for a beachfront residential project on Al Marjan Island, Ras Al Khaimah: unit types, starting prices and the payment plan, with every enquiry going to WhatsApp or a quote request.",
    stack: "Next.js, Vercel",
    ar: {
      niche: "عقارات، الإمارات",
      story:
        "صفحة مبيعات لمشروع سكني على الشاطئ في جزيرة المرجان برأس الخيمة: أنواع الوحدات والأسعار الابتدائية وخطة الدفع، ويصل كل استفسار إلى واتساب أو كطلب عرض سعر.",
    },
    href: "https://www.solevaresidence.com/",
    shot: "/img/work/soleva.jpg",
    plate: "plate-sand",
  },
  {
    niche: "Marketing agency, KSA",
    brand: "OGP Digital",
    story:
      "A site in Arabic, with an English version, for a Riyadh performance-marketing agency: services, method and results, an interactive growth calculator, and leads straight into WhatsApp.",
    stack: "Next.js, AR/EN",
    ar: {
      niche: "وكالة تسويق، السعودية",
      story:
        "موقع بالعربية، مع نسخة إنجليزية، لوكالة تسويق بالأداء في الرياض: الخدمات والمنهجية والنتائج، وحاسبة نمو تفاعلية، وطلبات تصل مباشرة إلى واتساب.",
    },
    href: "https://www.ogpdigital.com/",
    shot: "/img/work/ogp-digital.jpg",
    plate: "plate-moss",
  },
  {
    niche: "DJ portfolio",
    brand: "DJ Tallamie",
    emphasis: "Tallamie",
    story:
      "A personal site for a touring DJ: a booking form, a set archive with audio players, and a press kit.",
    stack: "Next.js, Vercel, custom domain",
    ar: {
      niche: "موقع منسّق موسيقي",
      story:
        "موقع شخصي لمنسّق موسيقي يجول العالم: نموذج حجز، وأرشيف للعروض مع مشغّلات صوتية، وملف صحفي.",
      stack: "Next.js, Vercel, اسم نطاق خاص",
    },
    href: "https://www.tallamie.com/",
    shot: "/img/work/tallamie.jpg",
    plate: "plate-night",
  },
  {
    niche: "Design service",
    brand: "48/лого",
    emphasis: "48",
    story:
      "A site for a logo design service: AI-made logos under a designer's supervision, delivered in 48 hours, with prices shown from the start.",
    stack: "Next.js, Vercel",
    ar: {
      niche: "خدمة تصميم",
      story:
        "موقع لخدمة تصميم الشعارات: شعار بالذكاء الاصطناعي بإشراف مصمم، يُسلَّم خلال 48 ساعة، وبأسعار معلنة من البداية.",
    },
    href: "https://logo48.vercel.app/",
    shot: "/img/work/logo48.jpg",
    plate: "plate-walnut",
  },
  {
    niche: "Strategy consulting",
    brand: "GBS",
    story:
      "A multi-page corporate site for a strategy consultancy: a clear service structure, the partner team, and case studies on request.",
    stack: "Next.js, Vercel",
    ar: {
      niche: "استشارات استراتيجية",
      story:
        "موقع مؤسسي متعدد الصفحات لشركة استشارات استراتيجية: تصنيف واضح للخدمات، وفريق الشركاء، ودراسات حالة عند الطلب.",
    },
    href: "https://gbs-beta.vercel.app/",
    shot: "/img/work/gbs.jpg",
    plate: "plate-slate",
  },
  {
    niche: "Beverage producer",
    brand: "ERA",
    emphasis: "ERA",
    story:
      "A site for a beverage manufacturer with a bilingual catalog, a distributor portal, and enquiries routed to the sales team.",
    stack: "Next.js, Vercel, custom domain",
    ar: {
      niche: "مصنع مشروبات",
      story:
        "موقع لمصنع مشروبات بكتالوج ثنائي اللغة، وبوابة للموزعين، وتوجيه الطلبات إلى فريق المبيعات.",
      stack: "Next.js, Vercel, اسم نطاق خاص",
    },
    href: "https://era-zavod.ru/",
    shot: "/img/work/era.jpg",
    plate: "plate-moss",
  },
];
