import type { CaseStudy, Language, Question, QuestionType } from "@/data/questions";
import type { Json, Tables } from "@/integrations/supabase/types";
import type { CertificationCode } from "@/data/certifications";

const languages: Language[] = ["pt-br", "en-us", "es", "fr"];

function localizedRecord(value: Json): Record<Language, string> {
  const source =
    typeof value === "object" && value !== null && !Array.isArray(value)
      ? (value as Record<string, Json | undefined>)
      : {};
  const fallback =
    (typeof source["pt-br"] === "string" && source["pt-br"]) ||
    Object.values(source).find((item): item is string => typeof item === "string") ||
    "";

  return Object.fromEntries(
    languages.map((language) => [
      language,
      typeof source[language] === "string" && source[language] ? source[language] : fallback,
    ]),
  ) as Record<Language, string>;
}

function caseStudyRecord(value: Json | null): CaseStudy | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
  const source = value as Record<string, Json | undefined>;
  if (typeof source.id !== "string") return undefined;

  return {
    id: source.id,
    title: localizedRecord(source.title ?? {}),
    overview: localizedRecord(source.overview ?? {}),
    environment: localizedRecord(source.environment ?? {}),
    requirements: localizedRecord(source.requirements ?? {}),
  };
}

function questionType(value: string): QuestionType {
  return value === "multiple-choice" || value === "ordering" || value === "code-completion"
    ? value
    : "single-choice";
}

export function toQuizQuestion(row: Tables<"questions">): Question | null {
  if (!Array.isArray(row.options)) return null;

  const options = row.options.flatMap((item) => {
    if (typeof item !== "object" || item === null || Array.isArray(item)) return [];
    const option = item as Record<string, Json | undefined>;
    if (typeof option.key !== "string" || option.text === undefined) return [];
    return [{ key: option.key, text: localizedRecord(option.text) }];
  });

  if (options.length !== 4 || !options.some((option) => option.key === row.correct_answer)) {
    return null;
  }

  return {
    // Supabase IDs are mapped to negative values so they never collide with
    // the positive IDs of the bundled question bank.
    id: -row.id,
    source: "supabase",
    sourceId: row.id,
    certification:
      (row as Tables<"questions"> & { certification?: CertificationCode }).certification ===
      "DP-700"
        ? "DP-700"
        : "DP-600",
    category: row.category,
    questionType: questionType(row.question_type),
    caseStudy: caseStudyRecord(row.case_study),
    scenario: localizedRecord(row.scenario),
    question: localizedRecord(row.question),
    options,
    correctAnswer: row.correct_answer,
    explanation: localizedRecord(row.explanation),
    documentationUrl: row.documentation_url ?? undefined,
  };
}
