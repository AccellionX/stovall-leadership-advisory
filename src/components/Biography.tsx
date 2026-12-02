"use client";

import Image from "next/image";
import { biography, engagementSteps, site } from "@/lib/content";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

export function Biography() {
  return (
    <section id="about" className="texture-ivory relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <FadeIn>
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-mid">
              <Image
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
                alt="Professional portrait atmosphere representing executive advisement"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-navy/20" />
            </div>
            <div className="mt-5 border-l border-bronze pl-4">
              <p className="font-serif text-2xl text-navy">{site.principal}</p>
              <p className="mt-1 text-sm text-slate">{site.title}</p>
              <p className="text-sm text-slate">
                President & CEO, {site.firm} · {site.location}
              </p>
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">
                Professional Biography
              </p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-navy md:text-5xl">
                A practice built on behavioral clarity and operational realism.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/85">
                {biography.lead}
              </p>
            </FadeIn>

            <div className="mt-8 space-y-5">
              {biography.paragraphs.map((paragraph, index) => (
                <FadeIn key={paragraph.slice(0, 24)} delay={0.08 * (index + 1)}>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-slate">
                    {paragraph}
                  </p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.2} className="mt-10">
              <ul className="space-y-3 border-t border-navy/10 pt-8">
                {biography.credentials.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-navy/80"
                  >
                    <span className="mt-2 h-px w-5 shrink-0 bg-bronze" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>

        <div className="mt-20 border-t border-navy/10 pt-14 md:mt-24">
          <FadeIn>
            <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">
              How Engagements Begin
            </p>
            <h3 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
              A deliberate path from inquiry to impact.
            </h3>
          </FadeIn>

          <Stagger className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {engagementSteps.map((step) => (
              <StaggerItem key={step.step}>
                <p className="font-serif text-3xl text-bronze/70">{step.step}</p>
                <h4 className="mt-3 font-serif text-xl text-navy">{step.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {step.detail}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
