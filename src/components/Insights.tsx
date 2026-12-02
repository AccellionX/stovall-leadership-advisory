"use client";

import { insights } from "@/lib/content";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

export function Insights() {
  return (
    <section id="insights" className="bg-ivory-warm/60 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <FadeIn className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">
            Leadership Insights
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
            Perspectives for leaders navigating influence, systems, and transition.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate">
            Selected reflections drawn from practice and public commentary—not
            recycled motivational content.
          </p>
        </FadeIn>

        <Stagger className="mt-14 divide-y divide-navy/10 border-y border-navy/10">
          {insights.map((insight) => (
            <StaggerItem
              key={insight.title}
              className="grid gap-4 py-9 md:grid-cols-[140px_1fr] md:gap-10 lg:grid-cols-[160px_1fr_120px]"
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                {insight.theme}
              </p>
              <div>
                <h3 className="font-serif text-2xl leading-snug text-navy md:text-3xl">
                  {insight.title}
                </h3>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate">
                  {insight.excerpt}
                </p>
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-navy/45 md:text-right">
                {insight.source}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
