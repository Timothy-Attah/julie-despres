"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Calendly from "@/components/Calendly";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const outcomes = [
  {
    title: "Clear direction",
    body: "Name what matters now and design a path that fits your life and leadership.",
  },
  {
    title: "Stronger presence",
    body: "Lead conversations and decisions with more confidence and less noise.",
  },
  {
    title: "Sustainable growth",
    body: "Build habits and capacity that last beyond a single goal or role.",
  },
  {
    title: "Community impact",
    body: "Connect your development to the health and flourishing of the people you serve.",
  },
];

export default function CoachingPage() {
  return (
    <>
      {/* Hero */}
      <section className="mesh-bg section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.p
                variants={fadeUp}
                className="text-sm font-medium text-orange uppercase tracking-wider mb-3"
              >
                Leadership Coaching
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-tight"
              >
                A structured space to grow the leader you want to be
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="mt-4 text-lg text-orange font-medium"
              >
                60-minute sessions · $150
              </motion.p>
              <motion.div
                variants={fadeUp}
                className="mt-6 space-y-4 text-soft-gray leading-relaxed"
              >
                <p>
                  Our personal and professional lives shape each other. Coaching
                  gives you a focused conversational environment to explore
                  where you are, where you want to go, and how you&apos;ll get
                  there— with intention.
                </p>
                <p>
                  Whether you are a student, volunteer, manager, or senior
                  leader, coaching is a transformational practice that can level
                  up your leadership capabilities and deepen your impact.
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-orange text-white font-medium shadow-lg shadow-orange/25 hover:bg-orange-dark hover:-translate-y-0.5 transition-all duration-300"
                >
                  Book a Free Discovery Call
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
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: real portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-2xl shadow-navy/15">
                <Image
                  src="/images/coach5.jpg"
                  alt="Julie Després, Leadership & Performance Coach"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 45vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-5 left-4 right-4 sm:left-6 sm:right-auto glass-strong rounded-2xl px-5 py-4 shadow-xl max-w-xs"
              >
                <p className="font-serif text-navy font-semibold text-sm">
                  Partnering in your growth
                </p>
                <p className="text-xs text-soft-gray mt-0.5">
                  Clarity · Presence · Impact
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Inspirational banner */}
      <section className="relative w-full overflow-hidden">
        <div className="relative w-full aspect-[4/1] min-h-[160px] sm:min-h-[200px] md:min-h-[240px]">
          <Image
            src="/images/banner-coaching.jpg"
            alt="With coaching — embrace your potential, discover the power within you"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
              What you can expect
            </h2>
            <p className="mt-4 text-soft-gray">
              Coaching is partnership. We look at your present, define a
              meaningful future, and co-create a clear path forward.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {outcomes.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className="rounded-2xl border border-black/5 bg-cream/40 p-6 card-3d"
              >
                <span className="text-orange font-serif text-2xl font-semibold">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-soft-gray leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      {/* <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden shadow-xl img-reveal"
            >
              <Image
                src="/images/coach6.jpg"
                alt="Julie Després, Leadership & Performance Coach"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 45vw"
                priority
              />
            </motion.div>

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
                Coaching for every stage of leadership
              </motion.h2>
              <motion.div
                variants={fadeUp}
                className="mt-5 space-y-4 text-soft-gray leading-relaxed"
              >
                <p>
                  I work with individuals across sectors who are committed to
                  their potential and to the flourishing of their communities
                  through their roles. Every role can benefit from intentional
                  leadership development.
                </p>
                <p>
                  I also believe coaching should be accessible. Subsidized
                  options may be available for young and emerging leaders—
                  connect with me on a discovery call to explore this.
                </p>
              </motion.div>
              <motion.ul variants={fadeUp} className="mt-6 space-y-3">
                {[
                  "Emerging leaders & students",
                  "Managers & team leads",
                  "Senior executives & board members",
                  "Professionals in transition",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-navy text-sm font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section> */}

      {/* Who it's for */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-md mx-auto lg:max-w-none"
            >
              {/* Fixed-height box so Next/Image fill always has space */}
              <div className="relative w-full aspect-[4/5] min-h-[320px] rounded-2xl overflow-hidden shadow-xl bg-cream">
                <Image
                  src="/images/coach6.jpg"
                  alt="Julie Després, Leadership & Performance Coach"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
            </motion.div>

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
                Coaching for every stage of leadership
              </motion.h2>
              <motion.div
                variants={fadeUp}
                className="mt-5 space-y-4 text-soft-gray leading-relaxed"
              >
                <p>
                  I work with individuals across sectors who are committed to
                  their potential and to the flourishing of their communities
                  through their roles. Every role can benefit from intentional
                  leadership development.
                </p>
                <p>
                  I also believe coaching should be accessible. Subsidized
                  options may be available for young and emerging leaders—
                  connect with me on a discovery call to explore this.
                </p>
              </motion.div>
              <motion.ul variants={fadeUp} className="mt-6 space-y-3">
                {[
                  "Emerging leaders & students",
                  "Managers & team leads",
                  "Senior executives & board members",
                  "Professionals in transition",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-navy text-sm font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand mark strip */}
      <section className="bg-orange py-10 sm:py-12">
        <div className="max-w-3xl mx-auto px-6 flex justify-center">
          <div className="relative w-full max-w-lg aspect-[3/1]">
            <Image
              src="/images/logo-jd-horizontal-orange.jpg"
              alt="Julie Després — Leadership & Performance Coach"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 512px"
            />
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="section-padding bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl font-semibold"
          >
            Ready to partner on your next chapter?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-white/70"
          >
            Start with a free 30-minute discovery call. We&apos;ll explore fit,
            process, and what working together could look like.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-8"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-orange text-white font-medium hover:bg-orange-light transition-colors"
            >
              Book Discovery Call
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
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Calendly embed */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
              Select a date & time
            </h2>
            <p className="mt-2 text-soft-gray text-sm">
              Free 30-min discovery call
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden bg-white shadow-xl border border-black/5">
            <Calendly />
          </div>
        </div>
      </section>
    </>
  );
}
