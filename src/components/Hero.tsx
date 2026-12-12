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
      className="hero bg-cream text-ink"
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

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-enter hero-enter-1 hero-kicker kicker">
            {copy.hero.kicker}
          </p>
          <h1
            id="hero-heading"
            className="hero-enter hero-enter-2 mt-2.5 font-[family-name:var(--font-display)] text-[clamp(2rem,9vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink lg:mt-2.5 lg:text-[clamp(2.25rem,4.4vw,3.625rem)] lg:leading-[1.12]"
          >
            {copy.hero.title}
          </h1>
          <p className="hero-enter hero-enter-3 hero-subtitle mt-3 max-w-[36em] text-[1rem] leading-[1.6] text-ink/70 lg:mt-4 lg:max-w-[480px] lg:text-[clamp(0.95rem,1.6vw,1.125rem)] lg:text-ink/80">
            {copy.hero.subtitle}
          </p>

          <div className="hero-enter hero-enter-4 hero-actions mt-5 flex w-full flex-col items-stretch gap-3 lg:mt-6 lg:w-auto lg:flex-row lg:flex-wrap lg:items-center">
            <BookingButton
              tone="light"
              className="h-[52px] min-h-[52px] w-full px-7 py-3 lg:h-auto lg:min-h-12 lg:w-auto"
            />
            <a
              href={site.phoneHref}
              className="btn-press inline-flex h-[52px] min-h-[52px] w-full items-center justify-center rounded-[var(--radius)] border-[1.5px] border-ink px-7 py-3 text-[var(--text-sm)] font-semibold tracking-[0.02em] text-ink no-underline transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage lg:h-auto lg:min-h-12 lg:w-auto lg:border-2"
            >
              Zavolat {phoneDisplay}
            </a>
          </div>

          <ul
            aria-label="Základní informace"
            className="hero-enter hero-enter-5 mt-5 flex flex-col items-start gap-2.5 lg:flex-row lg:flex-wrap lg:gap-x-8 lg:gap-y-3.5"
          >
            {facts.map((item) => (
              <li
                key={`${item.value}-${item.label}`}
                className="flex items-center gap-2.5 text-[0.875rem] font-semibold text-ink lg:text-[0.9375rem]"
              >
                <span
                  aria-hidden
                  className="inline-flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink text-[10px] leading-none"
                >
                  ✓
                </span>
                <span className="nums leading-none tracking-[0.01em]">
                  {item.value}
                  <span className="font-medium text-ink/70">
                    {" "}
                    · {item.label}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
