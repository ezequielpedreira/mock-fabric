import assert from "node:assert/strict";
import { test } from "node:test";
import { toQuizQuestion } from "../src/lib/supabase-questions.ts";
import type { Tables } from "../src/integrations/supabase/types.ts";

function fixture(
  question_type: string,
  correct_answer: string,
  keys = ["A", "B", "C", "D"],
): Tables<"questions"> {
  return {
    id: 100,
    category: "Transformar Dados",
    case_study: null,
    correct_answer,
    created_at: null,
    created_by: null,
    documentation_url: null,
    explanation: { "pt-br": "Explicação" },
    is_active: true,
    options: keys.map((key) => ({ key, text: { "pt-br": key } })),
    origin_id: null,
    question: { "pt-br": "Pergunta" },
    question_origin: "admin",
    question_type,
    scenario: {},
    updated_at: "2026-12-11",
  };
}

test("keeps valid answers and normalizes whitespace without changing the order", () => {
  const answers = [
    ["single-choice", "A", "A"],
    ["multiple-choice", "B, A", "B,A"],
    ["ordering", "C > B > A > D", "C>B>A>D"],
    ["code-completion", "B", "B"],
  ];
  for (const [type, input, expected] of answers) {
    const question = toQuizQuestion(fixture(type, input));
    assert.equal(question?.questionType, type);
    assert.equal(question.correctAnswer, expected);
    assert.equal(question.id, -100);
  }
});

test("rejects incomplete, duplicate, and unknown keys", () => {
  for (const [type, answer] of [
    ["single-choice", "A,B"],
    ["multiple-choice", "A"],
    ["multiple-choice", "A,A"],
    ["multiple-choice", "A,,C"],
    ["multiple-choice", "A,E"],
    ["ordering", "A>B>C"],
    ["ordering", "A>B>C>A"],
  ]) {
    assert.equal(toQuizQuestion(fixture(type, answer)), null, `${type}: ${answer}`);
  }
  assert.equal(toQuizQuestion(fixture("single-choice", "A", ["A", "A", "B", "C"])), null);
});
