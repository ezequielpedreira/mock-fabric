import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
  type ReactNode,
} from "react";
import { useQuery } from "@tanstack/react-query";
import { questions, type Language, type Question } from "@/data/questions";
import { type Domain, type UserStats, initialUserStats } from "@/types/quiz";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { useAuth } from "@/contexts/AuthContext";
import { toQuizQuestion } from "@/lib/supabase-questions";
import { getQuestionCertification } from "@/data/certifications";

export interface AnswerRecord {
  questionId: number;
  selectedAnswer: string;
  isCorrect: boolean;
  timeSpent: number;
}

export type QuizMode = "training" | "exam";
export type AttemptCompletionStatus = "completed" | "timed_out";

interface StartAttemptInput {
  mode: QuizMode;
  category?: string | null;
  totalQuestions: number;
}

interface RecordAnswerInput {
  attemptId: string;
  mode: QuizMode;
  question: Question;
  questionPosition: number;
  selectedAnswer: string;
  timeSpent: number;
  isCorrect: boolean;
}

// Map question categories to domains
const categoryToDomain: Record<string, Domain> = {
  "Segurança e Governança": "manter-solucao",
  "Ciclo de Vida": "manter-solucao",
  "Obter Dados": "preparar-dados",
  "Transformar Dados": "preparar-dados",
  "Consultar e Analisar": "preparar-dados",
  "Projetar Modelos Semânticos": "modelos-semanticos",
  "Otimizar Modelos Semânticos": "modelos-semanticos",
  "Gerenciar Soluções de Engenharia": "manter-solucao",
  "Ingerir e Transformar Dados": "preparar-dados",
  "Monitorar e Otimizar Soluções": "manter-solucao",
};

interface PreviousSnapshot {
  averageScore: number;
  bestScore: number;
  totalQuestions: number;
  correctAnswers: number;
  totalQuizzes: number;
}

interface QuizContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  allQuestions: Question[];
  questionsLoading: boolean;
  userStats: UserStats;
  previousStats: PreviousSnapshot | null;
  answers: AnswerRecord[];
  startAttempt: (input: StartAttemptInput) => Promise<string>;
  recordAnswer: (input: RecordAnswerInput) => Promise<AnswerRecord>;
  completeAttempt: (
    attemptId: string,
    sessionAnswers: AnswerRecord[],
    totalQuestions: number,
    status?: AttemptCompletionStatus,
  ) => Promise<void>;
  completeQuiz: (sessionAnswers?: AnswerRecord[], totalQuestions?: number) => void;
  resetStats: () => void;
}

const QuizContext = createContext<QuizContextValue | null>(null);

function questionSnapshot(question: Question): Json {
  return {
    schemaVersion: 1,
    certification: getQuestionCertification(question),
    sourceId: question.sourceId ?? question.id,
    category: question.category,
    questionType: question.questionType ?? "single-choice",
    scenario: question.scenario,
    ...(question.exhibit ? { exhibit: question.exhibit } : {}),
    question: question.question,
    options: question.options,
    correctAnswer: question.correctAnswer,
    explanation: question.explanation,
    documentationUrl: question.documentationUrl ?? null,
    caseStudy: question.caseStudy ?? null,
    contentStatus: question.contentStatus ?? null,
    verifiedAt: question.verifiedAt ?? null,
  } as Json;
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [language, setLanguage] = useState<Language>("pt-br");
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [quizCount, setQuizCount] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [previousStats, setPreviousStats] = useState<PreviousSnapshot | null>(null);
  const publishedQuestionsQuery = useQuery({
    queryKey: ["published-questions"],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .eq("is_active", true)
        .order("id", { ascending: true });
      if (error) throw error;
      return data;
    },
  });
  const publishedQuestions = useMemo(
    () => (publishedQuestionsQuery.data ?? []).flatMap((row) => toQuizQuestion(row) ?? []),
    [publishedQuestionsQuery.data],
  );
  const allQuestions = useMemo(() => {
    if (!user || !publishedQuestionsQuery.isFetched) return questions;

    const questionKey = (question: Question) =>
      JSON.stringify(
        [
          getQuestionCertification(question),
          question.scenario["pt-br"],
          question.question["pt-br"],
        ].map((value) => value.trim().replace(/\s+/g, " ").toLocaleLowerCase("pt-BR")),
      );
    const publishedKeys = new Set(publishedQuestions.map(questionKey));
    const bundledQuestions = questions.filter(
      (question) => !publishedKeys.has(questionKey(question)),
    );

    return [...publishedQuestions, ...bundledQuestions];
  }, [publishedQuestions, publishedQuestionsQuery.isFetched, user]);
  const questionsLoading = Boolean(user) && !publishedQuestionsQuery.isFetched;

  // Load user's history from DB when logged in
  useEffect(() => {
    if (!user) {
      setAnswers([]);
      setQuizCount(0);
      setBestScore(0);
      setPreviousStats(null);
      return;
    }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("user_answers")
        .select("question_id, selected_answer, is_correct, time_spent")
        .eq("user_id", user.id)
        .eq("mode", "training")
        .order("answered_at", { ascending: true });
      if (error || cancelled || !data) return;
      // Keep only the latest answer per question
      const latest = new Map<number, AnswerRecord>();
      for (const row of data) {
        latest.set(row.question_id, {
          questionId: row.question_id,
          selectedAnswer: row.selected_answer,
          isCorrect: row.is_correct,
          timeSpent: row.time_spent ?? 0,
        });
      }
      setAnswers(Array.from(latest.values()));
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const startAttempt = useCallback(
    async ({ mode, category = null, totalQuestions }: StartAttemptInput) => {
      if (!user) throw new Error("Você precisa estar autenticado para iniciar uma tentativa.");

      const { data, error } = await supabase
        .from("quiz_attempts")
        .insert({
          user_id: user.id,
          mode,
          category,
          language,
          total_questions: totalQuestions,
        })
        .select("id")
        .single();

      if (error) throw new Error(`Não foi possível iniciar a tentativa: ${error.message}`);
      return data.id;
    },
    [language, user],
  );

  const recordAnswer = useCallback(
    async ({
      attemptId,
      mode,
      question,
      questionPosition,
      selectedAnswer,
      timeSpent,
      isCorrect,
    }: RecordAnswerInput) => {
      if (!user) throw new Error("Você precisa estar autenticado para salvar a resposta.");

      const record: AnswerRecord = {
        questionId: question.id,
        selectedAnswer,
        isCorrect,
        timeSpent,
      };
      const { error } = await supabase.from("user_answers").upsert(
        {
          user_id: user.id,
          attempt_id: attemptId,
          question_id: question.id,
          question_position: questionPosition,
          question_source: question.source ?? "local",
          question_snapshot: questionSnapshot(question),
          category: question.category,
          selected_answer: selectedAnswer,
          correct_answer: question.correctAnswer,
          is_correct: isCorrect,
          time_spent: timeSpent,
          mode,
          language,
          answered_at: new Date().toISOString(),
        },
        { onConflict: "attempt_id,question_id" },
      );

      if (error) throw new Error(`Não foi possível salvar a resposta: ${error.message}`);

      if (mode === "training") {
        setAnswers((previous) => [
          ...previous.filter((answer) => answer.questionId !== question.id),
          record,
        ]);
      }
      return record;
    },
    [language, user],
  );

  const completeAttempt = useCallback(
    async (
      attemptId: string,
      sessionAnswers: AnswerRecord[],
      totalQuestions: number,
      status: AttemptCompletionStatus = "completed",
    ) => {
      if (!user) throw new Error("Você precisa estar autenticado para concluir a tentativa.");
      const correctAnswers = sessionAnswers.filter((answer) => answer.isCorrect).length;
      const score = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
      const { error } = await supabase
        .from("quiz_attempts")
        .update({
          status,
          answered_questions: sessionAnswers.length,
          correct_answers: correctAnswers,
          score,
          completed_at: new Date().toISOString(),
        })
        .eq("id", attemptId)
        .eq("user_id", user.id);

      if (error) throw new Error(`Não foi possível concluir a tentativa: ${error.message}`);
    },
    [user],
  );

  const completeQuiz = useCallback(
    (sessionAnswers: AnswerRecord[] = answers, totalQuestions = sessionAnswers.length) => {
      const correct = sessionAnswers.filter((a) => a.isCorrect).length;
      const score = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;
      // snapshot current as previous before updating
      setPreviousStats({
        averageScore: score,
        bestScore,
        totalQuestions: sessionAnswers.length,
        correctAnswers: correct,
        totalQuizzes: quizCount,
      });
      setQuizCount((c) => c + 1);
      if (score > bestScore) setBestScore(score);
    },
    [answers, bestScore, quizCount],
  );

  const resetStats = useCallback(async () => {
    setAnswers([]);
    setQuizCount(0);
    setBestScore(0);
    setPreviousStats(null);
    if (user) {
      await supabase.from("user_answers").delete().eq("user_id", user.id);
      await supabase.from("quiz_attempts").delete().eq("user_id", user.id);
    }
  }, [user]);

  const userStats: UserStats = useMemo(() => {
    const correct = answers.filter((a) => a.isCorrect).length;
    const avgScore = answers.length > 0 ? Math.round((correct / answers.length) * 100) : 0;

    const domainStats = { ...initialUserStats.domainStats };
    for (const q of allQuestions) {
      const domain = categoryToDomain[q.category] || "preparar-dados";
      const ans = answers.find((a) => a.questionId === q.id);
      if (ans) {
        domainStats[domain] = {
          total: domainStats[domain].total + 1,
          correct: domainStats[domain].correct + (ans.isCorrect ? 1 : 0),
        };
      }
    }

    return {
      totalQuizzes: quizCount,
      totalQuestions: answers.length,
      correctAnswers: correct,
      averageScore: avgScore,
      bestScore,
      domainStats,
    };
  }, [allQuestions, answers, quizCount, bestScore]);

  return (
    <QuizContext.Provider
      value={{
        language,
        setLanguage,
        allQuestions,
        questionsLoading,
        userStats,
        previousStats,
        answers,
        startAttempt,
        recordAnswer,
        completeAttempt,
        completeQuiz,
        resetStats,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within QuizProvider");
  return ctx;
}
