export type DimensionId =
  | "strategic"
  | "influence"
  | "judgment"
  | "resilience"
  | "communication"
  | "development";

export type Question = {
  id: string;
  dimension: DimensionId;
  prompt: string;
};

export type Dimension = {
  id: DimensionId;
  label: string;
  description: string;
};

export const dimensions: Dimension[] = [
  {
    id: "strategic",
    label: "Strategic Clarity",
    description:
      "Ability to frame priorities, anticipate second-order effects, and keep execution tethered to long-range intent.",
  },
  {
    id: "influence",
    label: "Influence & Alignment",
    description:
      "Capacity to mobilize stakeholders, negotiate competing interests, and build durable commitment without coercion.",
  },
  {
    id: "judgment",
    label: "Decision Judgment",
    description:
      "Quality of judgment under ambiguity—knowing when to decide, when to gather more signal, and how to own outcomes.",
  },
  {
    id: "resilience",
    label: "Composure & Resilience",
    description:
      "Emotional regulation and recovery under pressure, preserving clarity when stakes and scrutiny rise.",
  },
  {
    id: "communication",
    label: "Communication Precision",
    description:
      "Clarity, candor, and listening that reduce noise, surface risk early, and create shared understanding.",
  },
  {
    id: "development",
    label: "People Development",
    description:
      "Intentionally growing talent, giving usable feedback, and creating conditions where others expand their range.",
  },
];

export const questions: Question[] = [
  {
    id: "q1",
    dimension: "strategic",
    prompt:
      "I can articulate how today’s decisions advance a multi-year strategic agenda—not only short-term targets.",
  },
  {
    id: "q2",
    dimension: "influence",
    prompt:
      "I consistently earn alignment from peers and stakeholders even when incentives are not perfectly aligned.",
  },
  {
    id: "q3",
    dimension: "judgment",
    prompt:
      "Under incomplete information, I decide with appropriate speed and revisit assumptions without defensiveness.",
  },
  {
    id: "q4",
    dimension: "resilience",
    prompt:
      "In high-pressure moments, I remain composed enough to think clearly and keep my team steady.",
  },
  {
    id: "q5",
    dimension: "communication",
    prompt:
      "People leave conversations with me knowing what matters, what is expected, and what remains open.",
  },
  {
    id: "q6",
    dimension: "development",
    prompt:
      "I invest deliberate time in developing others’ judgment—not only their task output.",
  },
  {
    id: "q7",
    dimension: "strategic",
    prompt:
      "I regularly challenge my own plan when market, cultural, or organizational signals shift.",
  },
  {
    id: "q8",
    dimension: "influence",
    prompt:
      "I can disagree productively with senior stakeholders while preserving trust and forward motion.",
  },
  {
    id: "q9",
    dimension: "judgment",
    prompt:
      "I distinguish between reversible and irreversible decisions and calibrate risk accordingly.",
  },
  {
    id: "q10",
    dimension: "resilience",
    prompt:
      "After setbacks, I recover quickly and help others extract insight without blame theater.",
  },
  {
    id: "q11",
    dimension: "communication",
    prompt:
      "I invite dissent early and treat uncomfortable information as an asset, not a threat.",
  },
  {
    id: "q12",
    dimension: "development",
    prompt:
      "My feedback is specific, timely, and actionable—people know how to improve because of it.",
  },
];

export const scaleLabels = [
  { value: 1, label: "Rarely" },
  { value: 2, label: "Occasionally" },
  { value: 3, label: "Sometimes" },
  { value: 4, label: "Often" },
  { value: 5, label: "Consistently" },
] as const;

export type AssessmentAnswers = Record<string, number>;

export type DimensionScore = {
  id: DimensionId;
  label: string;
  description: string;
  score: number;
  max: number;
  percent: number;
};

export type AssessmentResult = {
  overall: number;
  overallPercent: number;
  dimensions: DimensionScore[];
  strengths: DimensionScore[];
  opportunities: DimensionScore[];
  narrative: string;
  focusPrompt: string;
};

function bandNarrative(percent: number): { narrative: string; focusPrompt: string } {
  if (percent >= 85) {
    return {
      narrative:
        "Your self-assessment suggests a strong, well-rounded leadership profile. The opportunity now is refinement—protecting strengths under greater complexity and ensuring your standards scale through others.",
      focusPrompt:
        "Consider where elevated scope could expose a previously invisible edge. High performers often benefit most from calibrated stretch and confidential sounding-board work.",
    };
  }
  if (percent >= 70) {
    return {
      narrative:
        "You demonstrate solid leadership foundations with clear areas of relative strength. Targeted development in your lower dimensions is likely to produce outsized returns.",
      focusPrompt:
        "A focused coaching engagement can convert these signals into a practical development agenda tied to your current role demands.",
    };
  }
  if (percent >= 55) {
    return {
      narrative:
        "Your profile shows meaningful capability alongside uneven dimensions. This pattern is common among capable leaders whose context has outpaced prior development.",
      focusPrompt:
        "Prioritize one or two dimensions that most constrain your current mandate. Depth beats breadth at this stage.",
    };
  }
  return {
    narrative:
      "This assessment highlights substantial opportunity to strengthen leadership effectiveness. Treat the results as a diagnostic starting point—not a verdict.",
    focusPrompt:
      "A structured conversation can help separate role pressure from skill gaps and define a realistic path forward.",
  };
}

export function scoreAssessment(answers: AssessmentAnswers): AssessmentResult {
  const dimensionScores: DimensionScore[] = dimensions.map((dimension) => {
    const related = questions.filter((q) => q.dimension === dimension.id);
    const total = related.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    const max = related.length * 5;
    return {
      id: dimension.id,
      label: dimension.label,
      description: dimension.description,
      score: total,
      max,
      percent: Math.round((total / max) * 100),
    };
  });

  const sorted = [...dimensionScores].sort((a, b) => b.percent - a.percent);
  const overall = dimensionScores.reduce((sum, d) => sum + d.score, 0);
  const overallMax = dimensionScores.reduce((sum, d) => sum + d.max, 0);
  const overallPercent = Math.round((overall / overallMax) * 100);
  const { narrative, focusPrompt } = bandNarrative(overallPercent);

  return {
    overall,
    overallPercent,
    dimensions: dimensionScores,
    strengths: sorted.slice(0, 2),
    opportunities: sorted.slice(-2).reverse(),
    narrative,
    focusPrompt,
  };
}
