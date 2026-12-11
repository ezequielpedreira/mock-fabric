import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "@/lib/router-compat";
import { useQuiz } from "@/contexts/QuizContext";
import { Header } from "@/components/quiz/Header";
import { QuizSidebar } from "@/components/quiz/QuizSidebar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { CASE_STUDY_FILTER, CategorySelector } from "@/components/quiz/CategorySelector";
import { DiagnosticReport } from "@/components/quiz/DiagnosticReport";
import { HorizontalNav } from "@/components/landing/HorizontalNav";

import { translations } from "@/data/translations";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import type { AnswerRecord } from "@/contexts/QuizContext";
import type { Question } from "@/data/questions";
import { createQuizSession, isQuestionAnswerCorrect } from "@/lib/quiz-randomization";
import { getCategoryLabel, quizUiCopy } from "@/lib/quiz-localization";
import { toast } from "sonner";
import { getQuestionCertification, type CertificationCode } from "@/data/certifications";

type Phase = "select" | "quiz" | "diagnostic";

function filterQuestions(
  allQuestions: Question[],
  certification: CertificationCode,
  category: string | null,
) {
  const certificationQuestions = allQuestions.filter(
    (question) => getQuestionCertification(question) === certification,
  );
  if (category === CASE_STUDY_FILTER) {
    return certificationQuestions.filter((question) => Boolean(question.caseStudy));
  }
  return category
    ? certificationQuestions.filter((question) => question.category === category)
    : certificationQuestions;
}

const Training = () => {
  const {
    language,
    setLanguage,
    allQuestions,
    questionsLoading,
    startAttempt,
    recordAnswer,
    completeAttempt,
    completeQuiz,
  } = useQuiz();
  const navigate = useNavigate();
  const t = translations[language];
  const ui = quizUiCopy[language];

  const [phase, setPhase] = useState<Phase>("select");
  const [certificationFilter, setCertificationFilter] = useState<CertificationCode>("DP-600");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [localAnswers, setLocalAnswers] = useState<AnswerRecord[]>([]);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [isSavingAnswer, setIsSavingAnswer] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const deepLinkHandled = useRef(false);

  const currentQuestion = filteredQuestions[currentIndex];
  const totalQuestions = filteredQuestions.length;

  const handleSelectCategory = useCallback(
    async (category: string | null, certification = certificationFilter) => {
      if (isStarting) return;
      const selectedQuestions = filterQuestions(allQuestions, certification, category);
      const sessionQuestions = createQuizSession(selectedQuestions);

      if (sessionQuestions.length === 0) {
        toast.error("Não há questões disponíveis para esta categoria.");
        return;
      }

      setIsStarting(true);
      try {
        const nextAttemptId = await startAttempt({
          mode: "training",
          category: `${certification}:${category ?? "all"}`,
          totalQuestions: sessionQuestions.length,
        });

        setAttemptId(nextAttemptId);
        setCertificationFilter(certification);
        setCategoryFilter(category);
        setFilteredQuestions(sessionQuestions);
        setCurrentIndex(0);
        setSelectedOption(null);
        setIsChecked(false);
        setLocalAnswers([]);
        setQuestionStartTime(Date.now());
        setPhase("quiz");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Não foi possível iniciar o treino.");
      } finally {
        setIsStarting(false);
      }
    },
    [allQuestions, certificationFilter, isStarting, startAttempt],
  );

  useEffect(() => {
    if (questionsLoading || deepLinkHandled.current) return;

    const params = new URLSearchParams(window.location.search);
    const requestedCertification = params.get("certification");
    const requestedCategory = params.get("category");
    const shouldStart = params.get("autostart") === "1";
    const certification: CertificationCode =
      requestedCertification === "DP-700" ? "DP-700" : "DP-600";

    if (!requestedCertification && !requestedCategory) return;
    deepLinkHandled.current = true;
    setCertificationFilter(certification);
    setCategoryFilter(requestedCategory);

    if (shouldStart) {
      void handleSelectCategory(requestedCategory, certification);
    }
  }, [handleSelectCategory, questionsLoading]);

  const checkAnswer = useCallback(async () => {
    if (!selectedOption || isChecked || isSavingAnswer || !attemptId) return;
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
    const isCorrect = isQuestionAnswerCorrect(currentQuestion, selectedOption);

    setIsSavingAnswer(true);
    try {
      const record = await recordAnswer({
        attemptId,
        mode: "training",
        question: currentQuestion,
        questionPosition: currentIndex,
        selectedAnswer: selectedOption,
        isCorrect,
        timeSpent,
      });
      setLocalAnswers((previous) => [
        ...previous.filter((answer) => answer.questionId !== currentQuestion.id),
        record,
      ]);
      setIsChecked(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível salvar a resposta.");
    } finally {
      setIsSavingAnswer(false);
    }
  }, [
    attemptId,
    currentIndex,
    currentQuestion,
    isChecked,
    isSavingAnswer,
    questionStartTime,
    recordAnswer,
    selectedOption,
  ]);

  const goToQuestion = useCallback(
    (index: number) => {
      setCurrentIndex(index);
      const existing = localAnswers.find((a) => a.questionId === filteredQuestions[index].id);
      setSelectedOption(existing?.selectedAnswer ?? null);
      setIsChecked(!!existing);
      setQuestionStartTime(Date.now());
    },
    [localAnswers, filteredQuestions],
  );

  const next = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      goToQuestion(currentIndex + 1);
    } else if (localAnswers.length === totalQuestions) {
      setPhase("diagnostic");
    }
  }, [currentIndex, totalQuestions, goToQuestion, localAnswers.length]);

  const previous = useCallback(() => {
    if (currentIndex > 0) goToQuestion(currentIndex - 1);
  }, [currentIndex, goToQuestion]);

  const resetQuiz = useCallback(async () => {
    const selectedQuestions = filterQuestions(allQuestions, certificationFilter, categoryFilter);
    const sessionQuestions = createQuizSession(selectedQuestions);

    try {
      const nextAttemptId = await startAttempt({
        mode: "training",
        category: `${certificationFilter}:${categoryFilter ?? "all"}`,
        totalQuestions: sessionQuestions.length,
      });

      setAttemptId(nextAttemptId);
      setFilteredQuestions(sessionQuestions);
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsChecked(false);
      setLocalAnswers([]);
      setQuestionStartTime(Date.now());
      setPhase("quiz");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível reiniciar o treino.");
    }
  }, [allQuestions, categoryFilter, certificationFilter, startAttempt]);

  const finishTraining = useCallback(async () => {
    if (!attemptId || isFinalizing) return;
    setIsFinalizing(true);
    try {
      await completeAttempt(attemptId, localAnswers, totalQuestions);
      completeQuiz(localAnswers, totalQuestions);
      setPhase("diagnostic");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível concluir o treino.");
    } finally {
      setIsFinalizing(false);
    }
  }, [attemptId, completeAttempt, completeQuiz, isFinalizing, localAnswers, totalQuestions]);

  const backToCategories = useCallback(() => {
    setPhase("select");
    setCategoryFilter(null);
    setAttemptId(null);
    setFilteredQuestions([]);
    setLocalAnswers([]);
  }, []);

  const changeCertification = useCallback((certification: CertificationCode) => {
    setCertificationFilter(certification);
    setCategoryFilter(null);
  }, []);

  const stats = useMemo(() => {
    const answered = localAnswers.length;
    const correct = localAnswers.filter((a) => a.isCorrect).length;
    const score = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const avgTime =
      answered > 0 ? Math.round(localAnswers.reduce((s, a) => s + a.timeSpent, 0) / answered) : 0;

    const categoryStats: Record<string, { total: number; correct: number }> = {};
    for (const q of filteredQuestions) {
      if (!categoryStats[q.category]) categoryStats[q.category] = { total: 0, correct: 0 };
      categoryStats[q.category].total++;
      const ans = localAnswers.find((a) => a.questionId === q.id);
      if (ans?.isCorrect) categoryStats[q.category].correct++;
    }

    return { answered, correct, score, avgTime, categoryStats };
  }, [localAnswers, filteredQuestions]);

  const allAnswered = localAnswers.length === totalQuestions;

  if (questionsLoading) {
    return (
      <div className="app-shell fabric-ambient flex min-h-screen flex-col pb-20 lg:pb-0">
        <HorizontalNav language={language} onLanguageChange={setLanguage} />
        <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
          {ui.loadingQuestions}
        </div>
      </div>
    );
  }

  if (phase === "select") {
    return (
      <div className="app-shell fabric-ambient flex min-h-screen flex-col pb-20 lg:pb-0">
        <HorizontalNav language={language} onLanguageChange={setLanguage} />
        <CategorySelector
          language={language}
          certification={certificationFilter}
          onCertificationChange={changeCertification}
          onSelectCategory={handleSelectCategory}
        />
      </div>
    );
  }

  if (phase === "diagnostic") {
    return (
      <div className="app-shell fabric-ambient flex min-h-screen flex-col pb-20 lg:pb-0">
        <HorizontalNav language={language} onLanguageChange={setLanguage} />
        <DiagnosticReport
          language={language}
          answers={localAnswers}
          questions={filteredQuestions}
          categoryFilter={categoryFilter}
          onRestart={() => void resetQuiz()}
          onBackToCategories={backToCategories}
        />
      </div>
    );
  }

  const sidebar = (
    <QuizSidebar
      language={language}
      currentIndex={currentIndex}
      answers={localAnswers}
      stats={stats}
      filteredQuestions={filteredQuestions}
      onGoToQuestion={(i) => {
        goToQuestion(i);
      }}
      onReset={() => void resetQuiz()}
      onFinish={allAnswered ? () => void finishTraining() : undefined}
    />
  );

  return (
    <div className="fabric-ambient flex h-screen flex-col overflow-hidden">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        title={
          categoryFilter
            ? `${t.trainingMode} — ${certificationFilter} · ${getCategoryLabel(categoryFilter, language)}`
            : `${t.trainingMode} — ${certificationFilter}`
        }
        onBack={backToCategories}
      />
      <div className="flex flex-1 overflow-hidden">
        <div className="hidden lg:flex">{sidebar}</div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-border bg-card px-3 py-2 lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Menu className="h-4 w-4" />
                  {t.progress}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[85vw] max-w-sm">
                {sidebar}
              </SheetContent>
            </Sheet>
            <span className="text-xs text-muted-foreground">
              {stats.answered}/{totalQuestions} · {stats.score}%
            </span>
          </div>
          <div className="scrollbar-none flex-1 overflow-y-auto">
            <QuestionCard
              question={currentQuestion}
              language={language}
              currentIndex={currentIndex}
              totalQuestions={totalQuestions}
              selectedOption={selectedOption}
              isChecked={isChecked}
              onSelectOption={setSelectedOption}
              onCheck={checkAnswer}
              onNext={next}
              onPrevious={previous}
              onFinish={allAnswered ? () => void finishTraining() : undefined}
              isSaving={isSavingAnswer || isFinalizing}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Training;
