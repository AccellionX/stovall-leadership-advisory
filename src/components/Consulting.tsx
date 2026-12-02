"use client";

import Image from "next/image";
import { consultingServices } from "@/lib/content";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

export function Consulting() {
  return (
    <section
      id="consulting"
      className="texture-navy relative overflow-hidden py-24 text-ivory md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <FadeIn>
            <p className="text-[11px] uppercase tracking-[0.3em] text-bronze-light">
              Organizational Consulting
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight md:text-5xl">
              When leadership systems—not only leaders—need to change.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-base leading-relaxed text-ivory/70">
              Organizational effectiveness is only as strong as the leaders, culture,
              and people practices that sustain it. Engagements are tailored, not
              templated.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <FadeIn className="relative min-h-[340px] overflow-hidden md:min-h-[520px]">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
              alt="Architectural glass facade of a modern enterprise building"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 max-w-md text-sm leading-relaxed text-ivory/85">
              Strategy execution fails in the gaps between roles, incentives, and
              unspoken norms. Consulting work makes those gaps visible—and workable.
            </p>
          </FadeIn>

          <Stagger className="divide-y divide-white/12 border-y border-white/12">
            {consultingServices.map((item, index) => (
              <StaggerItem key={item.title} className="py-7 md:py-8">
                <div className="flex gap-5 md:gap-8">
                  <span className="font-serif text-2xl text-bronze-light/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl text-ivory">{item.title}</h3>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-ivory/65 md:text-[15px]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
