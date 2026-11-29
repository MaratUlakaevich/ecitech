import type { FC } from "react";
import Link from "next/link";
import { book } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

/**
 * Section 06 — Begin.
 *
 * Tonal close-out: site body is Paper (white + black + hot orange);
 * this final section inverts into Copper warm aesthetic (warm dark
 * navy ink #1A1D2E background + cream text + warm copper accent).
 *
 * Editorial logic: cool informative body → warm hospitable closing.
 * Small copper text uses --copper-light (6.2:1 on navy); the large
 * italic keeps --copper-warm.
 */
const FinalCTA: FC<{ locale?: Locale }> = ({ locale = "en" }) => {
  const ar = locale === "ar";
  const b = book(locale);
  return (
    <section
      id="begin"
      className="relative z-10"
      style={{ backgroundColor: "var(--ink-warm)", color: "var(--cream)" }}
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 py-24 lg:py-36">
        <div>
          {/* Left — final statement */}
          <div>
            <h2
              className="display text-[44px] sm:text-[72px] lg:text-[104px] leading-[0.95] mb-12 lg:mb-16"
              style={{ color: "var(--cream)" }}
            >
              {ar ? "هل تريدون معرفة" : "Want to know"}<br />
              {ar ? "الطبقة الأنسب" : "which layer fits"}<br />
              <span
                className="display-italic"
                style={{ color: "var(--copper-warm)" }}
              >
                {ar ? "لشركتكم؟" : "your company?"}
              </span>
            </h2>

            <Link href={b.href} className="btn-primary-warm">
              <span>{b.label}</span>
              <span className="arrow" aria-hidden="true"></span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
