"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BookingButton } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { getNav, site } from "@/lib/content";

function hrefFor(linkHref: string, onHome: boolean) {
  return onHome ? linkHref : `/${linkHref}`;
}

const phoneDisplay = site.phone.replace(/^\+420\s*/, "");

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !menuRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        close();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const solid = scrolled || open || !onHome;
  /** Přes zelený hero: světlé logo/menu, dokud nescrolluje. */
  const lightChrome = onHome && !solid;
  const navItems = getNav();

  return (
    <header
      className={`site-bar fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,border-color,color] duration-200 ${
        solid
          ? "border-b border-black/6 bg-cream/92 text-ink shadow-none backdrop-blur-[8px]"
          : "border-b border-transparent bg-transparent text-cream shadow-none"
      }`}
    >
      <div className="wrap flex min-h-[var(--header-h)] items-center justify-between gap-4 py-2">
        <a
          href={onHome ? "#uvod" : "/"}
          className="shrink-0"
          aria-label={site.name}
          onClick={close}
        >
          <Logo
            size={64}
            showWordmark
            tone={lightChrome ? "light" : "dark"}
          />
        </a>

        <nav aria-label="Hlavní navigace" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={hrefFor(item.href, onHome)}
                  className={`rounded-lg px-3 py-2 text-[0.9375rem] font-semibold tracking-[-0.01em] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage ${
                    lightChrome
                      ? "text-cream hover:bg-cream/10"
                      : "text-ink hover:bg-ink/5"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a
                href={site.phoneHref}
                className={`nav-cta btn-press inline-flex items-center gap-2 rounded-[var(--radius)] px-4 py-2.5 text-[0.9375rem] font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage ${
                  lightChrome
                    ? "bg-cream text-forest shadow-[0_6px_18px_rgba(20,28,24,0.25)] hover:bg-mist"
                    : "bg-forest text-cream shadow-[0_6px_18px_rgba(52,68,58,0.28)] hover:bg-forest-hover"
                }`}
              >
                <PhoneIcon />
                <span>Zavolat</span>
                <span
                  className={`hidden font-semibold xl:inline ${
                    lightChrome ? "text-forest/80" : "text-cream/85"
                  }`}
                >
                  {phoneDisplay}
                </span>
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-[10px] border lg:hidden ${
            lightChrome ? "border-cream/40 text-cream" : "border-ink/20 text-ink"
          }`}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <HamburgerIcon open={open} />
        </button>
      </div>

      <div
        ref={menuRef}
        id={menuId}
        className={`border-t border-sage/15 bg-cream lg:hidden ${open ? "block" : "hidden"}`}
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? "Mobilní menu" : undefined}
      >
        <ul className="wrap flex flex-col py-3">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={hrefFor(item.href, onHome)}
                className="block rounded-lg px-3 py-3 text-[var(--text-base)] font-semibold text-ink hover:bg-mist"
                onClick={close}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <BookingButton className="w-full" tone="light" onClick={close} />
          </li>
          <li className="pt-1">
            <a
              href={site.phoneHref}
              className="flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius)] border border-forest/20 px-4 py-3 text-[var(--text-sm)] font-semibold text-forest transition-colors hover:bg-mist"
              onClick={close}
            >
              <PhoneIcon />
              Zavolat {phoneDisplay}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-4 w-4 shrink-0"
      fill="currentColor"
    >
      <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </svg>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-5" aria-hidden>
      <span
        className={`absolute left-0 top-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
          open ? "translate-y-[6px] rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-[6px] block h-0.5 w-full rounded-full bg-current transition-opacity duration-300 ${
          open ? "opacity-0" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-[12px] block h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
          open ? "-translate-y-[6px] -rotate-45" : ""
        }`}
      />
    </span>
  );
}
