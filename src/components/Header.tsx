import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Mail, Menu, X } from "lucide-react";
import Brand from "./Brand";
import NavDropdown from "./NavDropdown";
import { getNavItems } from "../Langue";
import { useI18n } from "../Langue";

export default function Header() {
  const { locale, setLocale, t } = useI18n();
  const navItems = getNavItems(locale);
  const flatNavItems = navItems.flatMap((item) =>
    Array.isArray(item) ? [item] : item.items.map(({ label, href }) => [label, href])
  );
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header
      className={`fixed z-30 inset-x-0 top-0 transition-[background,color,box-shadow,padding] duration-200 ${
        scrolled
          ? "text-ink bg-white/95 shadow-[0_1px_0_rgba(11,31,58,0.08)] backdrop-blur-xl"
          : "text-white"
      }`}
    >
      {open && (
        <button
          type="button"
          aria-label={t("nav.close")}
          onClick={() => setOpen(false)}
          className="lg:hidden fixed inset-0 z-[1] bg-[#023167]/20 backdrop-blur-md mobile-menu-backdrop-enter"
        />
      )}
      <div
        className={`relative z-[2] w-[min(1180px,calc(100%-48px))] mx-auto flex items-center justify-between gap-[30px] transition-[min-height] duration-300 ease-out-smooth ${
          scrolled ? "min-h-[64px]" : "min-h-[78px]"
        }`}
      >
        <Brand />

        <nav
          aria-label={t("nav.main")}
          className="hidden lg:flex items-center gap-6 ml-auto"
        >
          {navItems.map((item) =>
            Array.isArray(item) ? (
              <Link
                key={item[1]}
                href={item[1]}
                className={`relative text-xs font-semibold transition-opacity duration-200 ${
                  location === item[1]
                    ? "opacity-100 after:content-[''] after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-0.5 after:bg-coral after:scale-x-100"
                    : "opacity-80 hover:opacity-100 after:content-[''] after:absolute after:-bottom-2 after:left-0 after:right-0 after:h-0.5 after:bg-coral after:scale-x-0 after:origin-left after:transition-transform after:duration-200"
                }`}
              >
                {item[0]}
              </Link>
            ) : (
              <NavDropdown key={item.label} label={item.label} items={item.items} footer={"footer" in item ? item.footer : null} />
            )
          )}
        </nav>

        <Link
          href="/contact"
          className="hidden lg:inline-flex items-center gap-2 py-2.5 px-[15px] ml-[26px] border border-current rounded-full text-xs font-bold opacity-95 transition duration-200 ease-out-smooth hover:opacity-100 hover:bg-coral hover:border-coral hover:text-white active:scale-[0.97]"
        >
          <Mail size={14} /> {t("nav.contact")}
        </Link>

        <div className="hidden lg:flex items-center rounded-full border border-current/30 p-1" aria-label="Langue">
          <button
            type="button"
            aria-pressed={locale === "fr"}
            onClick={() => setLocale("fr")}
            className={`px-2 py-1 rounded-full text-[10px] font-bold transition ${locale === "fr" ? "bg-coral text-white" : "opacity-70 hover:opacity-100"}`}
          >
            FR
          </button>
          <button
            type="button"
            aria-pressed={locale === "mg"}
            onClick={() => setLocale("mg")}
            className={`px-2 py-1 rounded-full text-[10px] font-bold transition ${locale === "mg" ? "bg-coral text-white" : "opacity-70 hover:opacity-100"}`}
          >
            MG
          </button>
        </div>

        <button
          className="lg:hidden grid w-[42px] h-[42px] place-items-center text-current bg-transparent"
          aria-label={open ? t("nav.close") : t("nav.open")}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label={t("nav.mobile")}
          className="lg:hidden absolute z-[2] top-[78px] right-[18px] left-[18px] grid gap-1 p-3 border border-line rounded-2xl text-ink bg-white shadow-[0_20px_45px_rgba(11,31,58,0.22)] max-h-[calc(100dvh-100px)] overflow-y-auto mobile-menu-enter"
        >
          {flatNavItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`py-[13px] px-3 rounded-[9px] text-[13px] font-bold hover:bg-mist hover:text-cobalt ${
                location === href ? "text-cobalt bg-mist" : ""
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-[5px] py-[13px] px-3 rounded-[9px] text-[13px] font-bold text-center text-white bg-cobalt inline-flex items-center justify-center gap-2 transition duration-200 ease-out-smooth hover:bg-cobalt-dark active:scale-[0.97]"
          >
            {t("nav.contact")} <ArrowRight size={14} />
          </Link>
          <div className="mt-1 grid grid-cols-2 gap-1" aria-label="Langue">
            <button type="button" aria-pressed={locale === "fr"} onClick={() => setLocale("fr")} className={`py-2.5 rounded-[9px] text-xs font-bold ${locale === "fr" ? "bg-coral text-white" : "bg-mist text-ink"}`}>
              Français
            </button>
            <button type="button" aria-pressed={locale === "mg"} onClick={() => setLocale("mg")} className={`py-2.5 rounded-[9px] text-xs font-bold ${locale === "mg" ? "bg-coral text-white" : "bg-mist text-ink"}`}>
              Malagasy
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
