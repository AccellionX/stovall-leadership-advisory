"use client";

import { coachingServices } from "@/lib/content";
import { FadeIn, Stagger, StaggerItem } from "./FadeIn";

export function Coaching() {
  return (
    <section id="coaching" className="texture-ivory relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <FadeIn>
            <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">
              Executive Coaching
            </p>
            <h2 className="mt-4 max-w-md font-serif text-4xl leading-tight text-navy md:text-5xl">
              Confidential partnership for leaders carrying real consequence.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-slate">
              Coaching engagements are designed around the decisions, relationships,
              and pressures that define senior roles—not abstract competency models.
            </p>
          </FadeIn>

          <Stagger className="space-y-0">
            {coachingServices.map((service, index) => (
              <StaggerItem key={service.title}>
                <article
                  className={`border-t border-navy/10 py-8 ${
                    index === coachingServices.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10">
                    <div className="md:max-w-sm">
                      <h3 className="font-serif text-2xl text-navy">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate md:text-[15px]">
                        {service.summary}
                      </p>
                    </div>
                    <ul className="space-y-2 md:min-w-[220px]">
                      {service.focus.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-navy/80"
                        >
                          <span className="mt-2 h-px w-4 shrink-0 bg-bronze" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
