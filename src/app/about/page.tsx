"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const credentials = [
  "MBA",
  "PMP – Project Management Professional",
  "CHE – Certified Health Executive (CCHL)",
  "MA Leadership, Theology & Society – Regent College",
  "Indigenous Cultural Safety (San’yas)",
  "LEADS Inspired Leadership",
  "LEAN Greenbelt",
  "Public Engagement (IAP2)",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="mesh-bg section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/julie-portrait.jpg"
                  alt="Julie Després"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="lg:pt-4"
            >
              <motion.p
                variants={fadeUp}
                className="text-sm font-medium text-orange uppercase tracking-wider mb-3"
              >
                About
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-tight"
              >
                Hello, I&apos;m Julie
              </motion.h1>
              <motion.div
                variants={fadeUp}
                className="mt-6 space-y-4 text-soft-gray leading-relaxed"
              >
                <p>
                  I am a leadership and performance coach based in Vancouver.
                  I partner with people who care about the health and beauty of
                  their communities—and who want to grow as leaders in the
                  process.
                </p>
                <p>
                  With more than 20 years in non-profit and health care
                  settings, including a decade dedicated to complex operational
                  initiatives, I bring a practical, people-centred lens to
                  every coaching conversation.
                </p>
                <p>
                  I love collaborating on work that is meaningful. Coaching, for
                  me, is a space to build skill, confidence, and resilience so
                  you can contribute more fully to what matters most.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0A66C2] text-white hover:opacity-90 transition-opacity"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <Link
                  href="/contact"
                  className="text-sm font-medium text-orange hover:underline"
                >
                  Get in touch →
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="font-serif text-3xl font-semibold text-navy">
              What guides the work
            </h2>
            <p className="mt-3 text-soft-gray">
              These values shape how I show up with clients and how I design
              every engagement.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Service", desc: "Leadership in service of people and place." },
              { title: "Generosity", desc: "Sharing knowledge, time, and presence freely." },
              { title: "Accessibility", desc: "Making growth available beyond privilege." },
              { title: "Caring for Creation", desc: "Honouring the systems and communities we inhabit." },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-black/5 bg-cream/50 p-6 text-center card-3d"
              >
                <h3 className="font-serif text-lg font-semibold text-navy">{v.title}</h3>
                <p className="mt-2 text-sm text-soft-gray">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.h2
                variants={fadeUp}
                className="font-serif text-3xl font-semibold text-navy"
              >
                Experience & formation
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="mt-4 text-soft-gray leading-relaxed"
              >
                My coaching practice is informed by formal credentials and by
                years of hands-on leadership in complex environments. I continue
                to learn so I can better serve those I partner with.
              </motion.p>
              <motion.ul
                variants={fadeUp}
                className="mt-6 grid sm:grid-cols-2 gap-3"
              >
                {credentials.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2.5 text-sm text-navy"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
                    {c}
                  </li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
            >
              <Image
                src="/images/julie-headshot.jpg"
                alt="Julie Després"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-cream border border-black/5 p-6 sm:p-8"
          >
            <p className="text-sm text-soft-gray leading-relaxed italic">
              <span className="font-medium text-navy not-italic">
                A note on the journey:
              </span>{" "}
              I recognize that organizations and individuals are striving to make
              their communities healthier and more beautiful—and that perfection
              in this arena is unattainable. The work is still worth pursuing.
              I am on that same journey, continually refining my practice in
              relation to the values of Generosity, Service, Accessibility, and
              Caring for Creation.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
