"use client";

import Image from "next/image";
import { useState, useEffect, useTransition } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function Header() {
  const t = useTranslations("nav");
  const tLang = useTranslations("lang");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { href: "/coaching" as const, label: t("coaching") },
    { href: "/about" as const, label: t("about") },
    { href: "/contact" as const, label: t("contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const switchLocale = (next: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="border-b border-black/5 bg-navy text-white/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-3.5 h-3.5 text-orange-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{t("location")}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:juliedespres5@gmail.com"
              className="flex items-center gap-2 hover:text-orange-light transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-orange-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="hidden sm:inline">juliedespres5@gmail.com</span>
              <span className="sm:hidden">{t("emailShort")}</span>
            </a>
            {/* Language switcher */}
            <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5" role="group" aria-label={tLang("switchTo")}>
              {routing.locales.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  disabled={isPending}
                  onClick={() => switchLocale(loc)}
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors ${
                    locale === loc
                      ? "bg-orange text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {tLang(loc)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          <Link href="/" className="flex items-center shrink-0 group">
            <div className="relative w-14 h-14 md:w-16 md:h-16 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo-jd.png"
                alt="Julie Després"
                fill
                className="object-contain"
                priority
                sizes="64px"
              />
            </div>
            <div className="ml-2 hidden sm:block">
              <p className="font-serif text-navy text-sm md:text-base font-semibold leading-tight">
                Julie Després
              </p>
              <p className="text-[10px] md:text-xs text-soft-gray tracking-wide uppercase">
                Leadership & Performance
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? "text-orange bg-orange/10"
                      : "text-navy/80 hover:text-orange hover:bg-orange/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange text-white text-sm font-medium shadow-lg shadow-orange/25 hover:bg-orange-dark hover:shadow-orange/35 hover:-translate-y-0.5 transition-all duration-300"
            >
              {t("bookCta")}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-navy hover:bg-black/5 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t("closeMenu") : t("openMenu")}
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-black/5 bg-white/95 backdrop-blur-xl"
          >
            <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive ? "bg-orange/10 text-orange" : "text-navy hover:bg-cream"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="mt-2 px-4 py-3 rounded-xl bg-orange text-white text-center font-medium"
              >
                {t("bookCta")}
              </Link>
              <div className="mt-3 flex gap-2 px-2">
                {routing.locales.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => switchLocale(loc)}
                    className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
                      locale === loc ? "bg-orange text-white" : "bg-cream text-navy"
                    }`}
                  >
                    {tLang(loc)}
                  </button>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
