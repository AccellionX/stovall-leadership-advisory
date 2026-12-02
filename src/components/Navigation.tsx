"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "@/lib/content";

export function Navigation() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setSolid(!entry.isIntersecting || entry.intersectionRatio < 0.55);
      },
      { threshold: [0.55] },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const elevated = solid || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        elevated
          ? "border-b border-white/10 bg-navy-deep/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 lg:px-10">
        <a href="#top" className="group relative z-10">
          <span className="font-serif text-xl tracking-tight text-ivory md:text-2xl">
            {site.shortName}
          </span>
          <span className="mt-0.5 block text-[10px] uppercase tracking-[0.28em] text-bronze-light/90">
            Leadership Advisory
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] tracking-wide text-ivory/80 transition-colors hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#consult"
            className="border border-bronze-light/50 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:border-bronze-light hover:bg-bronze/20"
          >
            Consult
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative z-10 flex h-10 w-10 items-center justify-center text-ivory lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-px w-full bg-current transition-transform ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-current transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-current transition-transform ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-0 bg-navy-deep lg:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-6 px-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index }}
                  className="font-serif text-3xl text-ivory"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#consult"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-fit border border-bronze-light/60 px-5 py-3 text-xs uppercase tracking-[0.22em] text-ivory"
              >
                Book a Conversation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
