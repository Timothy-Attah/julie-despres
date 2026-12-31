"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const year = new Date().getFullYear();

  const links = [
    { href: "/" as const, label: tNav("home") },
    { href: "/coaching" as const, label: tNav("coaching") },
    { href: "/about" as const, label: tNav("about") },
    { href: "/contact" as const, label: tNav("contactBook") },
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10 lg:gap-14 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 bg-white rounded-full p-1.5">
                <Image
                  src="/images/logo-jd.png"
                  alt="JD"
                  fill
                  className="object-contain p-1"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="font-serif font-semibold text-lg">Julie Després</p>
                <p className="text-xs text-white/60 tracking-wide uppercase">
                  {t("role")}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              {t("tagline")}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
              {t("explore")}
            </h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-orange-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
              {t("connect")}
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href="mailto:juliedespres5@gmail.com"
                  className="hover:text-orange-light transition-colors"
                >
                  juliedespres5@gmail.com
                </a>
              </li>
              <li>{t("location")}</li>
              <li className="pt-1">
                <a
                  href="https://www.linkedin.com/in/julied2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-orange transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-t border-white/10 pt-10"
        >
          <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">
            {t("ackTitle")}
          </h3>
          <p className="text-sm text-white/65 leading-relaxed text-center max-w-3xl mx-auto">
            {t("ack1")}
          </p>
          <p className="text-sm text-white/65 leading-relaxed text-center max-w-3xl mx-auto mt-3">
            {t("ack2")}
          </p>
        </motion.div>

        <div className="mt-10 text-center text-xs text-white/45">
          <p>{t("copyright", { year })}</p>
        </div>
      </div>
    </footer>
  );
}
