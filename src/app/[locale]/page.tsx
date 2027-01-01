"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Calendly from "@/components/Calendly";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <>
      <section className="relative overflow-hidden mesh-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div variants={stagger} initial="hidden" animate="visible" className="order-2 lg:order-1">
              <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 text-sm font-medium text-orange mb-5">
                <span className="w-8 h-px bg-orange" />
                {t("eyebrow")}
              </motion.p>
              <motion.h1 variants={fadeUp} transition={{ duration: 0.6 }} className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-navy leading-[1.15] tracking-tight text-balance">
                {t("title1")}
                <br />
                <span className="text-orange">{t("title2")}</span>
              </motion.h1>
              <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="mt-6 text-lg text-soft-gray leading-relaxed max-w-lg">
                {t("intro")}
              </motion.p>
              <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-orange text-white font-medium shadow-lg shadow-orange/30 hover:bg-orange-dark hover:-translate-y-0.5 transition-all duration-300">
                  {t("ctaPrimary")}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
                <Link href="/coaching" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-navy/15 text-navy font-medium hover:border-orange hover:text-orange transition-all duration-300">
                  {t("ctaSecondary")}
                </Link>
              </motion.div>
              <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-10 flex items-center gap-6 text-sm text-soft-gray">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-orange" />{t("years")}</div>
                {/* <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-orange" />{t("creds")}</div> */}
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="order-1 lg:order-2 relative">
              <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-2xl shadow-navy/10">
                <Image src="/images/julie-headshot.jpg" alt="Julie Després" fill className="object-cover object-top" priority sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
              </div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.5 }} className="absolute -bottom-4 -left-2 sm:left-4 glass-strong rounded-2xl px-5 py-4 shadow-xl max-w-[220px]">
                <p className="font-serif text-navy font-semibold text-sm">Julie Després</p>
                <p className="text-xs text-soft-gray mt-0.5">{t("badgeRole")}</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/5 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {t.raw("values").map((v: string) => (
              <motion.div key={v} variants={fadeUp} transition={{ duration: 0.45 }} className="text-center">
                <p className="font-serif text-xl text-navy font-medium">{v}</p>
                <div className="mt-2 mx-auto w-8 h-0.5 bg-orange/40 rounded-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl img-reveal">
                <Image src="/images/julie-full.jpg" alt="Julie Després" fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden sm:block w-40 h-40 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <Image src="/images/julie-square.jpg" alt="" fill className="object-cover" sizes="160px" />
              </div>
            </motion.div>
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <motion.p variants={fadeUp} className="text-sm font-medium text-orange uppercase tracking-wider mb-3">{t("aboutEyebrow")}</motion.p>
              <motion.h2 variants={fadeUp} className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-tight">{t("aboutTitle")}</motion.h2>
              <motion.p variants={fadeUp} className="mt-6 text-soft-gray leading-relaxed">{t("aboutBody")}</motion.p>
              <motion.div variants={fadeUp} className="mt-8">
                <Link href="/about" className="inline-flex items-center gap-2 text-orange font-medium hover:gap-3 transition-all">
                  {t("aboutLink")}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-medium text-orange uppercase tracking-wider mb-3">{t("workEyebrow")}</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">{t("workTitle")}</h2>
            <p className="mt-4 text-soft-gray leading-relaxed">{t("workSubtitle")}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="card-3d group rounded-2xl border border-black/5 bg-cream/50 p-8 hover:bg-white hover:border-orange/20">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2">{t("discoveryTitle")}</h3>
              <p className="text-sm text-orange font-medium mb-4">{t("discoveryPrice")}</p>
              <p className="text-soft-gray text-sm leading-relaxed mb-6">{t("discoveryDesc")}</p>
              <Link href="/contact" className="text-sm font-medium text-navy group-hover:text-orange transition-colors inline-flex items-center gap-1.5">{t("discoveryLink")} →</Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="card-3d group rounded-2xl border border-black/5 bg-cream/50 p-8 hover:bg-white hover:border-orange/20">
              <h3 className="font-serif text-xl font-semibold text-navy mb-2">{t("sessionTitle")}</h3>
              <p className="text-sm text-orange font-medium mb-4">{t("sessionPrice")}</p>
              <p className="text-soft-gray text-sm leading-relaxed mb-6">{t("sessionDesc")}</p>
              <Link href="/coaching" className="text-sm font-medium text-navy group-hover:text-orange transition-colors inline-flex items-center gap-1.5">{t("sessionLink")} →</Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding mesh-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy text-balance">{t("ctaTitle")}</h2>
            <p className="mt-4 text-soft-gray max-w-xl mx-auto">{t("ctaBody")}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl overflow-hidden bg-white shadow-xl shadow-navy/5 border border-black/5">
            <Calendly />
          </motion.div>
        </div>
      </section>
    </>
  );
}
