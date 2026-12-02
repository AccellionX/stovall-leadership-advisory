"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  questions,
  scaleLabels,
  scoreAssessment,
  type AssessmentAnswers,
  type AssessmentResult,
} from "@/lib/assessment";
import { FadeIn } from "./FadeIn";

type Phase = "intro" | "questions" | "results";

export function Assessment() {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const progress = useMemo(
    () => Math.round((Object.keys(answers).length / questions.length) * 100),
    [answers],
  );

  const current = questions[index];
  const answeredCount = Object.keys(answers).length;

  function selectAnswer(value: number) {
    if (!current) return;
    const questionIndex = index;
    const nextAnswers = { ...answers, [current.id]: value };
    setAnswers(nextAnswers);

    if (questionIndex < questions.length - 1) {
      setIndex(questionIndex + 1);
      return;
    }

    setResult(scoreAssessment(nextAnswers));
    setPhase("results");
  }

  function restart() {
    setPhase("intro");
    setIndex(0);
    setAnswers({});
    setResult(null);
  }

  return (
    <section id="assessment" className="texture-ivory relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <FadeIn className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">
            Leadership Effectiveness Assessment
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
            A concise diagnostic across six dimensions of executive effectiveness.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate">
            Twelve self-reflective statements. Personalized results highlight
            relative strengths and development opportunities—useful preparation for
            a consultation, not a clinical evaluation.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-12">
          <div className="border border-navy/12 bg-white/50 p-6 shadow-[0_20px_60px_-40px_rgba(11,31,51,0.35)] md:p-10 lg:p-12">
            {phase === "intro" && (
              <div>
                <p className="font-serif text-3xl text-navy md:text-4xl">
                  Ready when you are.
                </p>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate">
                  Rate each statement from <em>Rarely</em> to{" "}
                  <em>Consistently</em> based on your current leadership practice.
                  Honesty yields a more useful profile.
                </p>
                <ul className="mt-8 grid gap-3 text-sm text-navy/80 sm:grid-cols-2">
                  {[
                    "Strategic Clarity",
                    "Influence & Alignment",
                    "Decision Judgment",
                    "Composure & Resilience",
                    "Communication Precision",
                    "People Development",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="h-px w-4 bg-bronze" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setPhase("questions")}
                  className="mt-10 inline-flex bg-navy px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-navy-mid"
                >
                  Begin Assessment
                </button>
              </div>
            )}

            {phase === "questions" && current && (
              <div key={current.id}>
                <div className="mb-8 flex items-center justify-between gap-4">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-bronze">
                    Question {index + 1} of {questions.length}
                  </p>
                  <p className="text-xs text-slate">{progress}% complete</p>
                </div>

                <div className="mb-8 h-px w-full bg-navy/10">
                  <motion.div
                    className="h-px bg-bronze"
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: reduceMotion ? 0 : 0.35 }}
                  />
                </div>

                <p className="max-w-3xl font-serif text-2xl leading-snug text-navy md:text-3xl">
                  {current.prompt}
                </p>

                <div className="mt-10 grid gap-3 sm:grid-cols-5">
                  {scaleLabels.map((option) => {
                    const selected = answers[current.id] === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => selectAnswer(option.value)}
                        className={`border px-3 py-4 text-left transition-colors ${
                          selected
                            ? "border-navy bg-navy text-ivory"
                            : "border-navy/15 bg-ivory/40 text-navy hover:border-navy/40"
                        }`}
                      >
                        <span className="block font-serif text-xl">
                          {option.value}
                        </span>
                        <span className="mt-1 block text-[11px] uppercase tracking-[0.14em] opacity-80">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => setIndex((i) => Math.max(0, i - 1))}
                    className="text-xs uppercase tracking-[0.18em] text-navy/60 transition-colors hover:text-navy disabled:opacity-30"
                  >
                    Previous
                  </button>
                  <p className="text-xs text-slate">{answeredCount} answered</p>
                </div>
              </div>
            )}

            {phase === "results" && result && (
              <ResultsView result={result} onRestart={restart} />
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function ResultsView({
  result,
  onRestart,
}: {
  result: AssessmentResult;
  onRestart: () => void;
}) {
  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-navy/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">
            Your Profile
          </p>
          <h3 className="mt-3 font-serif text-3xl text-navy md:text-4xl">
            Leadership Effectiveness Snapshot
          </h3>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">
            {result.narrative}
          </p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-[11px] uppercase tracking-[0.22em] text-slate">
            Overall
          </p>
          <p className="font-serif text-5xl text-navy md:text-6xl">
            {result.overallPercent}
            <span className="text-2xl text-bronze">%</span>
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-5">
        {result.dimensions.map((dimension, i) => (
          <div key={dimension.id}>
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <p className="text-sm font-medium text-navy">{dimension.label}</p>
              <p className="text-sm text-slate">{dimension.percent}%</p>
            </div>
            <div className="h-1.5 w-full bg-navy/10">
              <motion.div
                className="h-1.5 bg-navy"
                initial={{ width: 0 }}
                animate={{ width: `${dimension.percent}%` }}
                transition={{
                  duration: 0.8,
                  delay: 0.08 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate">
              {dimension.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 border-t border-navy/10 pt-8 md:grid-cols-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
            Relative Strengths
          </p>
          <ul className="mt-4 space-y-3">
            {result.strengths.map((item) => (
              <li key={item.id}>
                <p className="font-serif text-xl text-navy">{item.label}</p>
                <p className="mt-1 text-sm text-slate">
                  {item.percent}% self-rating
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
            Development Opportunities
          </p>
          <ul className="mt-4 space-y-3">
            {result.opportunities.map((item) => (
              <li key={item.id}>
                <p className="font-serif text-xl text-navy">{item.label}</p>
                <p className="mt-1 text-sm text-slate">
                  {item.percent}% self-rating
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 border border-navy/10 bg-ivory/70 p-6 md:p-8">
        <p className="font-serif text-2xl text-navy">Recommended next step</p>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">
          {result.focusPrompt}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#consult"
            className="inline-flex items-center justify-center bg-navy px-6 py-3 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-navy-mid"
          >
            Discuss These Results
          </a>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center justify-center border border-navy/20 px-6 py-3 text-xs uppercase tracking-[0.2em] text-navy transition-colors hover:border-navy/40"
          >
            Retake Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
