"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useTranslations } from "next-intl";
import Calendly from "@/components/Calendly";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setErrorMsg(t("errorConfig"));
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, {
        name: formState.name,
        email: formState.email,
        message: formState.message,
      }, publicKey);
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setErrorMsg(t("errorGeneric"));
    }
  };

  return (
    <>
      <section className="mesh-bg pt-16 pb-10 lg:pt-24 lg:pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-medium text-orange uppercase tracking-wider mb-3">
            {t("eyebrow")}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="font-serif text-4xl sm:text-5xl font-semibold text-navy">
            {t("title")}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-4 text-soft-gray max-w-xl mx-auto">
            {t("subtitle")}
          </motion.p>
          <motion.a initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} href="mailto:juliedespres5@gmail.com" className="inline-block mt-3 text-orange font-medium hover:underline">
            juliedespres5@gmail.com
          </motion.a>
        </div>
      </section>

      <section className="pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { title: t("discoveryTitle"), meta: t("discoveryMeta"), desc: t("discoveryDesc"), color: "bg-orange" },
              { title: t("sessionTitle"), meta: t("sessionMeta"), desc: t("sessionDesc"), color: "bg-navy" },
            ].map((opt, i) => (
              <motion.div key={opt.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm card-3d">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${opt.color}`} />
                  <h3 className="font-semibold text-navy">{opt.title}</h3>
                </div>
                <p className="text-sm text-orange font-medium mb-2">{opt.meta}</p>
                <p className="text-sm text-soft-gray leading-relaxed">{opt.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white shadow-xl border border-black/5">
            <Calendly />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white border-t border-black/5">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">{t("formTitle")}</h2>
            <p className="mt-2 text-sm text-soft-gray">{t("formSubtitle")}</p>
          </motion.div>

          {status === "success" ? (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-cream border border-orange/20 p-8 text-center">
              <p className="font-medium text-navy">{t("successTitle")}</p>
              <p className="mt-2 text-sm text-soft-gray">{t("successBody")}</p>
              <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-medium text-orange hover:underline">
                {t("sendAnother")}
              </button>
            </motion.div>
          ) : (
            <motion.form initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-navy mb-1.5">{t("name")}</label>
                  <input id="name" name="name" type="text" required disabled={status === "loading"} value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-cream/30 focus:bg-white focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-navy disabled:opacity-60" placeholder={t("namePlaceholder")} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">{t("email")}</label>
                  <input id="email" name="email" type="email" required disabled={status === "loading"} value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-cream/30 focus:bg-white focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-navy disabled:opacity-60" placeholder={t("emailPlaceholder")} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-navy mb-1.5">{t("message")}</label>
                <textarea id="message" name="message" required rows={5} disabled={status === "loading"} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-cream/30 focus:bg-white focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-navy resize-y min-h-[120px] disabled:opacity-60" placeholder={t("messagePlaceholder")} />
              </div>
              {status === "error" && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{errorMsg}</p>
              )}
              <button type="submit" disabled={status === "loading"} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange text-white font-medium shadow-lg shadow-orange/20 hover:bg-orange-dark hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-wait">
                {status === "loading" ? t("sending") : t("submit")}
              </button>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
