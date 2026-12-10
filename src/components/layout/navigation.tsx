"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { RollText } from "@/components/ui/roll-text";
import { LanguageSwitcher } from "./language-switcher";
import { useLanguage } from "./language-provider";
export function Navigation() {
  const { t } = useLanguage();
  const links = [
    { href: "/", label: t("home") },
    { href: "/work", label: t("work") },
    { href: "/about", label: t("about") },
    { href: "/services", label: t("services") },
  ];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  // Pastille qui glisse sous le lien survolé ou focalisé
  const showPill = (event: { currentTarget: HTMLElement }) => {
    const link = event.currentTarget;
    const el = pill.current;
    if (!el) return;
    el.style.setProperty("--x", `${link.offsetLeft}px`);
    el.style.setProperty("--w", `${link.offsetWidth}px`);
    el.dataset.on = "";
  };
  const hidePill = () => {
    delete pill.current?.dataset.on;
  };
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const resize = () => {
      if (window.innerWidth >= 800) setOpen(false);
    };
    window.addEventListener("keydown", close);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("resize", resize);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    document.documentElement.setAttribute("data-scroll-lock", "");
    return () => document.documentElement.removeAttribute("data-scroll-lock");
  }, [open]);
  return (
    <header data-cursor="soft" className="sticky top-0 z-40 border-b border-[var(--portfolio-line)] bg-[#faf9f6ed] backdrop-blur-[16px] dark:bg-[#17141ced]">
      <nav className="relative mx-auto flex min-h-[92px] shell items-center justify-between gap-6 max-[799px]:min-h-[76px]" aria-label="Navigation principale">
        <Link href="/" className="text-[30px] font-bold tracking-[-1.8px] text-[#24232a] dark:text-[#f0edf5]" onClick={() => setOpen(false)}>
          <RollText text="landry." />
          <span className="wordmark-caption">DEV & CREATIVE</span>
        </Link>
        <div className="desktop-nav" onPointerLeave={hidePill} onBlur={hidePill}>
          <span ref={pill} className="nav-pill" aria-hidden="true" />
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onPointerEnter={showPill}
              onFocus={showPill}
              aria-current={
                (
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href)
                )
                  ? "page"
                  : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link href="/contact" className="btn-sheen inline-flex min-h-12 items-center gap-3 rounded-md bg-[#27252e] px-5 text-xs font-medium text-white dark:bg-[#eeedf3] dark:text-[#202027] max-[799px]:hidden">
            {t("contact")} <ArrowUpRight size={16} />
          </Link>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="mobile-nav">
            {[...links, { href: "/contact", label: t("contactShort") }].map(
              (link) => (
                <Link
                  href={link.href}
                  key={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
