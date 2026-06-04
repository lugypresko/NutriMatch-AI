"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  initialAnswers,
  quizQuestions,
  scoreProfile,
  type QuizAnswers,
  type Symptom,
} from "@/lib/quiz";
import { profileSlugs } from "@/lib/site";
import { track } from "@/lib/analytics";

export function QuizWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(initialAnswers);
  const [submitting, setSubmitting] = useState(false);

  const question = quizQuestions[currentStep];
  const progress = ((currentStep + 1) / quizQuestions.length) * 100;
  const currentValue =
    question.id === "symptoms" ? answers.symptoms : answers[question.id];

  useEffect(() => {
    track("page_view", { page_path: "/quiz" });
    track("quiz_start", { source: "landing" });
  }, []);

  // Track where users abandon the quiz (which step, how many answered)
  useEffect(() => {
    const handleAbandon = () => {
      void track("quiz_abandon", {
        step_index: currentStep,
        step_id: quizQuestions[currentStep]?.id ?? null,
        answers_given: Object.values(answers).filter((v) =>
          Array.isArray(v) ? v.length > 0 : Boolean(v),
        ).length,
      });
    };
    window.addEventListener("beforeunload", handleAbandon);
    return () => window.removeEventListener("beforeunload", handleAbandon);
  }, [currentStep, answers]);

  const selectSingle = (value: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value as never }));
  };

  const toggleSymptom = (value: Symptom) => {
    setAnswers((prev) => {
      const next = prev.symptoms.includes(value)
        ? prev.symptoms.filter((item) => item !== value)
        : [...prev.symptoms, value];
      return { ...prev, symptoms: next };
    });
  };

  const completeQuiz = async () => {
    setSubmitting(true);
    try {
      const profile = scoreProfile(answers);
      const slug = profileSlugs[profile];

      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(
          "quiz_state",
          JSON.stringify({ answers, profile }),
        );
      }

      await track("quiz_complete", {
        profile,
        primary_goal: answers.primaryGoal,
        top_symptom: answers.symptoms[0] ?? null,
        age_band: answers.ageBand,
        symptom_count: answers.symptoms.length,
      });

      router.push(`/results/${slug}`);
    } finally {
      setSubmitting(false);
    }
  };

  const goNext = () => {
    // Track per-step answer before advancing
    void track("quiz_answer", {
      step_index: currentStep,
      step_id: question.id,
      answer_value:
        question.id === "symptoms"
          ? answers.symptoms.join(",")
          : String(currentValue ?? ""),
    });

    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep((step) => step + 1);
      return;
    }

    void completeQuiz();
  };

  const goBack = () => {
    setCurrentStep((step) => Math.max(0, step - 1));
  };

  const canContinue =
    question.id === "symptoms"
      ? answers.symptoms.length > 0
      : Boolean(currentValue);

  return (
    <section className="quiz-shell">
      <div className="container">
        <div className="quiz-frame">
          <div className="quiz-header">
            <div>
              <div className="eyebrow">שלב {currentStep + 1} מתוך 7</div>
              <h1 className="question-title">{question.title}</h1>
              {question.subtitle ? (
                <p className="muted">{question.subtitle}</p>
              ) : null}
            </div>
            <div style={{ minWidth: 180, width: "28%" }}>
              <div className="progress" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </div>
              <p className="small-note" style={{ marginTop: 8 }}>
                {Math.round(progress)}%
              </p>
            </div>
          </div>

          <div className="options" role="list">
            {question.options.map((option) => {
              const selected =
                question.id === "symptoms"
                  ? answers.symptoms.includes(option.value as Symptom)
                  : currentValue === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  className={`option ${selected ? "selected" : ""}`}
                  onClick={() =>
                    question.id === "symptoms"
                      ? toggleSymptom(option.value as Symptom)
                      : selectSingle(option.value)
                  }
                  role="listitem"
                >
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="quiz-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={goBack}
              disabled={currentStep === 0 || submitting}
            >
              <ArrowLeft size={18} />
              חזרה
            </button>

            <div className="inline">
              <p className="small-note">
                השאלון לא מאבחן. הוא עוזר לך לזהות דפוס ולפעול בצורה חכמה יותר.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={goNext}
                disabled={!canContinue || submitting}
              >
                {currentStep === quizQuestions.length - 1 ? "לראות תוצאה" : "המשך"}
                {currentStep === quizQuestions.length - 1 ? (
                  <Check size={18} />
                ) : (
                  <ArrowRight size={18} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
