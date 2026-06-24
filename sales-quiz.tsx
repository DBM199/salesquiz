import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/sales-quiz")({
  head: () => ({
    meta: [
      { title: "Sales Accountability Quiz — Where Do You Really Stand?" },
      {
        name: "description",
        content:
          "A 5-question assessment of your sales habits, skills, metrics, and accountability. Get your score instantly.",
      },
      { property: "og:title", content: "Sales Accountability Quiz" },
      {
        property: "og:description",
        content:
          "Find out where your sales game actually stands in under 2 minutes.",
      },
    ],
  }),
  component: SalesQuiz,
});

type Choice = { label: string; value: number };

const CHOICES: Choice[] = [
  { label: "Never", value: 1 },
  { label: "Rarely", value: 2 },
  { label: "Often", value: 3 },
  { label: "Always", value: 4 },
];

const QUESTIONS: { pillar: string; text: string }[] = [
  {
    pillar: "Habits & Discipline",
    text: "I hit my daily prospecting activity targets (calls, emails, DMs) without needing to be reminded.",
  },
  {
    pillar: "Skills & Process",
    text: "In discovery calls, I uncover budget, decision process, and timeline before pitching.",
  },
  {
    pillar: "Activity Metrics",
    text: "I know my current conversion rates (lead → meeting → close) off the top of my head.",
  },
  {
    pillar: "Accountability & Mindset",
    text: "When I miss a goal, I review what happened and adjust — instead of rationalizing it.",
  },
  {
    pillar: "Follow-Up Discipline",
    text: "I follow up with every qualified prospect at least 5 times before marking them dead.",
  },
];

const TIERS = [
  {
    min: 5,
    max: 9,
    label: "Drifting",
    copy: "You're winging it right now — relying on talent or luck instead of a system. The good news: this is the easiest stage to transform. With structure and accountability, you can double your output in 90 days.",
  },
  {
    min: 10,
    max: 13,
    label: "Inconsistent",
    copy: "You've got the talent. What's missing is the system and the accountability to run it daily. Coaching here turns your good weeks into your average weeks.",
  },
  {
    min: 14,
    max: 17,
    label: "Disciplined",
    copy: "Solid fundamentals. You're doing the work and tracking your numbers. Coaching now is about sharpening close rates, removing leaks, and breaking through your current ceiling.",
  },
  {
    min: 18,
    max: 20,
    label: "Top Performer",
    copy: "You're already operating at a high level. Coaching here is about scale, leverage, and the next ceiling — not fixing the basics.",
  },
];

function tierFor(score: number) {
  return TIERS.find((t) => score >= t.min && score <= t.max) ?? TIERS[0];
}

function SalesQuiz() {
  const [stage, setStage] = useState<"intro" | "quiz" | "result">("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const reset = () => {
    setStage("intro");
    setStep(0);
    setAnswers([]);
  };

  const select = (value: number) => {
    const next = [...answers];
    next[step] = value;
    setAnswers(next);
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setStage("result");
    }
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
  };

  const score = answers.reduce((s, n) => s + (n ?? 0), 0);
  const tier = tierFor(score);

  return (
    <div className="theme-veil min-h-screen bg-background px-4 py-12 sm:py-20">
      <div className="mx-auto w-full max-w-2xl">
        {stage === "intro" && (
          <Card>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Sales Accountability Assessment
              </p>
              <CardTitle className="font-serif text-3xl sm:text-4xl">
                Where does your sales game actually stand?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                5 honest questions. Under 2 minutes. You'll get a score, a tier,
                and a clear read on what's holding you back — no email
                required.
              </p>
              <Button size="lg" onClick={() => setStage("quiz")}>
                Start the quiz
              </Button>
            </CardContent>
          </Card>
        )}

        {stage === "quiz" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Question {step + 1} of {QUESTIONS.length}
                </span>
                <span>{QUESTIONS[step].pillar}</span>
              </div>
              <Progress value={((step + 1) / QUESTIONS.length) * 100} />
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-xl sm:text-2xl leading-snug">
                  {QUESTIONS[step].text}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {CHOICES.map((c) => {
                  const selected = answers[step] === c.value;
                  return (
                    <button
                      key={c.value}
                      onClick={() => select(c.value)}
                      className={`w-full rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                        selected
                          ? "border-primary bg-primary/5"
                          : "border-input"
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
                <div className="pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={back}
                    disabled={step === 0}
                  >
                    ← Back
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {stage === "result" && (
          <Card>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Your result
              </p>
              <CardTitle className="font-serif text-3xl sm:text-4xl">
                {score}/20 — {tier.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Progress value={(score / 20) * 100} />
              <p className="text-muted-foreground leading-relaxed">
                {tier.copy}
              </p>
              <div className="rounded-md border bg-muted/30 p-4 text-sm">
                <p className="font-semibold mb-1">Next step</p>
                <p className="text-muted-foreground">
                  Book a free coaching call. We'll pinpoint the single biggest
                  leak in your pipeline and map the 30-day fix.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" asChild>
                  <a
                    href="https://calendly.com/derek-beyondtheveilcoaching/virtuouscloser"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a coaching call
                  </a>
                </Button>
                <Button size="lg" variant="outline" onClick={reset}>
                  Retake quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
