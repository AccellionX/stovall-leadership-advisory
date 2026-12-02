"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/content";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-navy-deep text-ivory"
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=80"
            alt="Quiet modern boardroom with long table and city light"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(6,21,37,0.92)_0%,rgba(6,21,37,0.72)_48%,rgba(6,21,37,0.45)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(6,21,37,0.75)_0%,transparent_38%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 md:px-8 md:pb-20 lg:px-10 lg:pb-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="max-w-3xl"
        >
          <p className="mb-5 font-serif text-4xl leading-none tracking-tight text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
            {site.name}
          </p>
          <h1 className="max-w-2xl font-sans text-lg font-light leading-relaxed text-ivory/90 sm:text-xl md:text-2xl">
            Executive coaching and organizational advisement for leaders who
            must perform when the stakes are real.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/70 md:text-base">
            {site.tagline}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#consult"
              className="inline-flex items-center justify-center bg-ivory px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-navy transition-colors hover:bg-ivory-warm"
            >
              Request a Consultation
            </a>
            <a
              href="#assessment"
              className="inline-flex items-center justify-center border border-ivory/35 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-ivory transition-colors hover:border-ivory/70"
            >
              Take the Assessment
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-14 flex items-end justify-between gap-6 border-t border-white/15 pt-6"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze-light">
              Principal
            </p>
            <p className="mt-1 font-serif text-xl text-ivory md:text-2xl">
              {site.principal}
            </p>
            <p className="text-sm text-ivory/65">{site.title}</p>
          </div>
          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-ivory/55 md:block">
            Advising senior leaders and organizations since 1984 through{" "}
            {site.firm}.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
