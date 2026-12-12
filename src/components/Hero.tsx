import { BookingButton } from "@/components/Button";
import { SiteImage } from "@/components/SiteImage";
import { copy, facts, site } from "@/lib/content";
import { images } from "@/lib/images";

const phoneDisplay = site.phone.replace(/^\+420\s*/, "");

export function Hero() {
  return (
    <section
      id="uvod"
      aria-labelledby="hero-heading"
      className="hero"
    >
      <div className="hero-media">
        <SiteImage
          src={images.hero.src}
          alt={images.hero.alt}
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          quality={100}
          className="hero-photo object-cover"
        />
      </div>
      <div className="hero-overlay lg:hidden" aria-hidden />
      <div className="hero-text-scrim lg:hidden" aria-hidden />

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-enter hero-enter-1 hero-kicker kicker">
            {copy.hero.kicker}
          </p>
          <h1 id="hero-heading" className="hero-enter hero-enter-2 hero-title">
            {copy.hero.title}
          </h1>
          <p className="hero-enter hero-enter-3 hero-subtitle">
            {copy.hero.subtitle}
          </p>

          <div className="hero-enter hero-enter-4 hero-actions">
            <div className="contents lg:hidden">
              <BookingButton tone="dark" className="px-7 py-3.5" />
              <a
                href="#procedury"
                className="btn-press inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius)] border border-cream/60 bg-transparent px-7 py-3.5 text-[var(--text-sm)] font-semibold tracking-[0.02em] text-cream no-underline transition-colors hover:border-cream hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-light"
              >
                {copy.hero.ctaSecondary} →
              </a>
            </div>
            <div className="hidden lg:contents">
              <BookingButton
                tone="dark"
                className="h-[52px] min-h-[52px] w-full px-7 py-3 lg:h-auto lg:min-h-12 lg:w-auto"
              />
              <a
                href={site.phoneHref}
                className="btn-press inline-flex h-[52px] min-h-[52px] w-full items-center justify-center rounded-[var(--radius)] border-2 border-cream/70 px-7 py-3 text-[var(--text-sm)] font-semibold tracking-[0.02em] text-cream no-underline transition-colors hover:border-cream hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-light lg:h-auto lg:min-h-12 lg:w-auto"
              >
                Zavolat {phoneDisplay}
              </a>
            </div>
          </div>

          <ul aria-label="Základní informace" className="hero-enter hero-enter-5 hero-facts">
            {facts.map((item) => (
              <li key={`${item.value}-${item.label}`}>
                <span className="hero-tick" aria-hidden>
                  ✓
                </span>
                <span className="nums leading-none tracking-[0.01em]">
                  {item.value}
                  <span className="hero-fact-label"> · {item.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
