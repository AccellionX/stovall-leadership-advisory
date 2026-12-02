"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/lib/content";
import { FadeIn } from "./FadeIn";

type FormState = {
  name: string;
  email: string;
  organization: string;
  role: string;
  interest: string;
  message: string;
};

const initial: FormState = {
  name: "",
  email: "",
  organization: "",
  role: "",
  interest: "Executive Coaching",
  message: "",
};

export function Booking() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("success");
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section id="consult" className="texture-navy relative py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <FadeIn>
            <p className="text-[11px] uppercase tracking-[0.3em] text-bronze-light">
              Consultation
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Begin with a focused conversation.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ivory/70">
              Share context on the leadership challenge you are navigating. We will
              follow up to determine fit and next steps.
            </p>

            <div className="mt-10 space-y-5 border-t border-white/12 pt-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
                  Telephone
                </p>
                <a
                  href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                  className="mt-1 block font-serif text-2xl text-ivory transition-colors hover:text-bronze-light"
                >
                  {site.phone}
                </a>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
                  Location
                </p>
                <p className="mt-1 font-serif text-2xl text-ivory">
                  {site.location}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze-light">
                  Practice
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ivory/70">
                  {site.firm} — leadership development, executive coaching, and
                  organizational effectiveness for senior leaders and their teams.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="border border-white/12 bg-white/[0.04] p-6 md:p-8">
              {status === "success" ? (
                  <div className="flex min-h-[420px] flex-col justify-center">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-bronze-light">
                      Request received
                    </p>
                    <h3 className="mt-4 font-serif text-3xl text-ivory">
                      Thank you, {form.name.split(" ")[0] || "there"}.
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/70">
                      Your consultation request has been captured. A member of the
                      advisory practice will follow up using the contact details
                      you provided.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initial);
                        setStatus("idle");
                      }}
                      className="mt-8 inline-flex w-fit border border-white/25 px-5 py-3 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:border-white/50"
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" htmlFor="name">
                        <input
                          id="name"
                          required
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                          className="input-field border-white/15 bg-white/5 text-ivory placeholder:text-ivory/35 focus:bg-white/10"
                          placeholder="Alex Morgan"
                        />
                      </Field>
                      <Field label="Work email" htmlFor="email">
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                          className="input-field border-white/15 bg-white/5 text-ivory placeholder:text-ivory/35 focus:bg-white/10"
                          placeholder="alex@company.com"
                        />
                      </Field>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Organization" htmlFor="organization">
                        <input
                          id="organization"
                          required
                          value={form.organization}
                          onChange={(e) => update("organization", e.target.value)}
                          className="input-field border-white/15 bg-white/5 text-ivory placeholder:text-ivory/35 focus:bg-white/10"
                          placeholder="Organization name"
                        />
                      </Field>
                      <Field label="Role" htmlFor="role">
                        <input
                          id="role"
                          required
                          value={form.role}
                          onChange={(e) => update("role", e.target.value)}
                          className="input-field border-white/15 bg-white/5 text-ivory placeholder:text-ivory/35 focus:bg-white/10"
                          placeholder="Title / function"
                        />
                      </Field>
                    </div>

                    <Field label="Area of interest" htmlFor="interest">
                      <select
                        id="interest"
                        value={form.interest}
                        onChange={(e) => update("interest", e.target.value)}
                        className="input-field border-white/15 bg-white/5 text-ivory focus:bg-white/10"
                      >
                        <option>Executive Coaching</option>
                        <option>New Leader Integration</option>
                        <option>Leadership Team Effectiveness</option>
                        <option>Organizational Culture & Change</option>
                        <option>Assessment & Talent Advisement</option>
                        <option>Other / Not sure yet</option>
                      </select>
                    </Field>

                    <Field label="Context" htmlFor="message">
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        className="input-field resize-y border-white/15 bg-white/5 text-ivory placeholder:text-ivory/35 focus:bg-white/10"
                        placeholder="Briefly describe the leadership or organizational challenge."
                      />
                    </Field>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full items-center justify-center bg-ivory px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-navy transition-colors hover:bg-ivory-warm disabled:opacity-60 sm:w-auto"
                    >
                      {status === "submitting"
                        ? "Sending…"
                        : "Request Consultation"}
                    </button>
                  </form>
                )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-ivory/55">
        {label}
      </span>
      {children}
    </label>
  );
}
