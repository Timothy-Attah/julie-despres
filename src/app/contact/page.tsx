"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Calendly from "@/components/Calendly";

const bookingOptions = [
  {
    title: "Discovery Call",
    duration: "30 min",
    price: "Free",
    color: "bg-orange",
    description:
      "Our opportunity to discuss what working together can look like. Bring any questions about process, style, and fit.",
  },
  {
    title: "Coaching Session",
    duration: "60 min",
    price: "$150",
    color: "bg-navy",
    description:
      "For existing clients who have completed a discovery call. Deep, structured coaching focused on your leadership and goals.",
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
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
      setErrorMsg(
        "Form is not configured yet. Please email Julie@jfyfeconsulting.ca directly.",
      );
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          // Must match your EmailJS template variables exactly
          name: formState.name,
          email: formState.email,
          message: formState.message,
        },
        publicKey,
      );
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setErrorMsg(
        "Something went wrong sending your message. Please try again or email Julie@jfyfeconsulting.ca.",
      );
    }
  };

  return (
    <>
      {/* Intro */}
      <section className="mesh-bg pt-16 pb-10 lg:pt-24 lg:pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-orange uppercase tracking-wider mb-3"
          >
            Connect
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-serif text-4xl sm:text-5xl font-semibold text-navy"
          >
            Let&apos;s start a conversation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-soft-gray max-w-xl mx-auto"
          >
            If you don&apos;t see a time that works, email me and we&apos;ll
            find something that fits.
          </motion.p>
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            href="mailto:Julie@jfyfeconsulting.ca"
            className="inline-block mt-3 text-orange font-medium hover:underline"
          >
            Julie@jfyfeconsulting.ca
          </motion.a>
        </div>
      </section>

      {/* Booking cards */}
      <section className="pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-5">
            {bookingOptions.map((opt, i) => (
              <motion.div
                key={opt.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm card-3d"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${opt.color}`} />
                  <h3 className="font-semibold text-navy">{opt.title}</h3>
                </div>
                <p className="text-sm text-orange font-medium mb-2">
                  {opt.duration} · {opt.price}
                </p>
                <p className="text-sm text-soft-gray leading-relaxed">
                  {opt.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendly */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden bg-white shadow-xl border border-black/5">
            <Calendly />
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="section-padding bg-white border-t border-black/5">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
              Or send a message
            </h2>
            <p className="mt-2 text-sm text-soft-gray">
              I typically respond within 1–2 business days.
            </p>
          </motion.div>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl bg-cream border border-orange/20 p-8 text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-orange"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p className="font-medium text-navy">
                Thank you for reaching out.
              </p>
              <p className="mt-2 text-sm text-soft-gray">
                Your message has been sent. I&apos;ll be in touch soon. You can
                also book a discovery call above.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-medium text-orange hover:underline"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-navy mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    disabled={status === "loading"}
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-black/10 bg-cream/30 focus:bg-white focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-navy disabled:opacity-60"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-navy mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    disabled={status === "loading"}
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-black/10 bg-cream/30 focus:bg-white focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-navy disabled:opacity-60"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  disabled={status === "loading"}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-black/10 bg-cream/30 focus:bg-white focus:border-orange focus:ring-2 focus:ring-orange/20 outline-none transition-all text-navy resize-y min-h-[120px] disabled:opacity-60"
                  placeholder="How can I support you?"
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange text-white font-medium shadow-lg shadow-orange/20 hover:bg-orange-dark hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-wait"
              >
                {status === "loading" ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </>
                )}
              </button>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
