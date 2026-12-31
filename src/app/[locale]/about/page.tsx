"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <>
      <section className="mesh-bg section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/julie-full.jpg" alt="Julie Després" fill className="object-cover object-top" priority sizes="(max-width: 768px) 100vw, 45vw" />
              </div>
            </motion.div>
            <motion.div variants={stagger} initial="hidden" animate="visible" className="lg:pt-4">
              <motion.p variants={fadeUp} className="text-sm font-medium text-orange uppercase tracking-wider mb-3">{t("eyebrow")}</motion.p>
              <motion.h1 variants={fadeUp} className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-tight">{t("title")}</motion.h1>
              <motion.div variants={fadeUp} className="mt-6 space-y-4 text-soft-gray leading-relaxed">
                <p>{t("p1")}</p>
                <p>{t("p2")}</p>
                <p>{t("p3")}</p>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-8">
                <Link href="/contact" className="text-sm font-medium text-orange hover:underline">{t("getInTouch")}</Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl font-semibold text-navy">{t("valuesTitle")}</h2>
            <p className="mt-3 text-soft-gray">{t("valuesSubtitle")}</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.raw("values").map((v: { title: string; desc: string }, i: number) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="rounded-2xl border border-black/5 bg-cream/50 p-6 text-center card-3d">
                <h3 className="font-serif text-lg font-semibold text-navy">{v.title}</h3>
                <p className="mt-2 text-sm text-soft-gray">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.h2 variants={fadeUp} className="font-serif text-3xl font-semibold text-navy">{t("expTitle")}</motion.h2>
              <motion.p variants={fadeUp} className="mt-4 text-soft-gray leading-relaxed">{t("expBody")}</motion.p>
              {/* <motion.ul variants={fadeUp} className="mt-6 grid sm:grid-cols-2 gap-3">
                {t.raw("credentials").map((c: string) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-navy">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
                    {c}
                  </li>
                ))}
              </motion.ul> */}
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/julie-headshot.jpg" alt="Julie Després" fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 45vw" />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
