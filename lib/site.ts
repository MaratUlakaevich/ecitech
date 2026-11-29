import type { Locale } from "./i18n";

/**
 * Site-wide copy constants shared by server and client components.
 * One label per intent: every "book a call" CTA uses BOOK_LABEL.
 */
export const BOOK_HREF = "/contact#book";
export const BOOK_LABEL = "Book a discovery call";
export const CONTACT_EMAIL = "hello@ecitech.online";
/** Working Telegram account for enquiries (both locales). */
export const TELEGRAM = { handle: "@maratulakaev", href: "https://t.me/maratulakaev" } as const;

const BOOK = {
  en: { href: BOOK_HREF, label: BOOK_LABEL },
  ar: { href: "/ar/contact#book", label: "احجز مكالمة استكشافية" },
} as const;

export const book = (locale: Locale) => BOOK[locale];
