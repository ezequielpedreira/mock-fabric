import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "@/lib/router-compat";
import { useQuiz } from "@/contexts/QuizContext";
import { Header } from "@/components/quiz/Header";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { DiagnosticReport } from "@/components/quiz/DiagnosticReport";
import { Button } from "@/components/ui/button";
import { Clock, GraduationCap, Loader2, PlayCircle } from "lucide-react";
import type { AnswerRecord } from "@/contexts/QuizContext";
import type { Question } from "@/data/questions";
import { createExamSession, isQuestionAnswerCorrect } from "@/lib/quiz-randomization";
import { quizUiCopy } from "@/lib/quiz-localization";
import { toast } from "sonner";
import { CertificationTabs } from "@/components/quiz/CertificationTabs";
import {
  certificationLabels,
  getQuestionCertification,
  type CertificationCode,
} from "@/data/certifications";
import { HorizontalNav } from "@/components/landing/HorizontalNav";

const EXAM_QUESTION_COUNT = 60;
const EXAM_CONFIG: Record<CertificationCode, { duration: number; questionCount: number }> = {
  "DP-600": { duration: 60 * 60, questionCount: EXAM_QUESTION_COUNT },
  "DP-700": { duration: 100 * 60, questionCount: EXAM_QUESTION_COUNT },
};

const Exam = () => {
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
  const ui = quizUiCopy[language];

  const [certificationFilter, setCertificationFilter] = useState<CertificationCode>("DP-600");
  const [examStarted, setExamStarted] = useState(false);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [localAnswers, setLocalAnswers] = useState<AnswerRecord[]>([]);
  const [timeLeft, setTimeLeft] = useState(EXAM_CONFIG["DP-600"].duration);
  const [finished, setFinished] = useState(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [isSavingAnswer, setIsSavingAnswer] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const attemptStartInFlight = useRef(false);

  const currentQuestion = examQuestions[currentIndex];
  const totalQuestions = examQuestions.length;
  const examConfig = EXAM_CONFIG[certificationFilter];
  const certificationCounts = useMemo(
    () => ({
      "DP-600": allQuestions.filter((question) => getQuestionCertification(question) === "DP-600")
        .length,
      "DP-700": allQuestions.filter((question) => getQuestionCertification(question) === "DP-700")
        .length,
    }),
    [allQuestions],
  );

  const beginExam = useCallback(async () => {
    if (attemptStartInFlight.current) return;
    attemptStartInFlight.current = true;
    const certificationQuestions = allQuestions.filter(
      (question) => getQuestionCertification(question) === certificationFilter,
    );
    const sessionQuestions = createExamSession(certificationQuestions, examConfig.questionCount);

    if (sessionQuestions.length === 0) {
      toast.error("Não há questões disponíveis para a certificação selecionada.");
      attemptStartInFlight.current = false;
      return;
    }

    try {
      const nextAttemptId = await startAttempt({
        mode: "exam",
        category: certificationFilter,
        totalQuestions: sessionQuestions.length,
      });
      setAttemptId(nextAttemptId);
      setExamQuestions(sessionQuestions);
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsChecked(false);
      setLocalAnswers([]);
      setTimeLeft(examConfig.duration);
      setQuestionStartTime(Date.now());
      setFinished(false);
      setExamStarted(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível iniciar a prova.");
    } finally {
      attemptStartInFlight.current = false;
    }
  }, [allQuestions, certificationFilter, examConfig, startAttempt]);

  useEffect(() => {
    if (finished || examQuestions.length === 0) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) return 0;
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [examQuestions.length, finished]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  const checkAnswer = useCallback(async () => {
    if (!selectedOption || isChecked || isSavingAnswer || !attemptId) return;
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
    const isCorrect = isQuestionAnswerCorrect(currentQuestion, selectedOption);

    setIsSavingAnswer(true);
    try {
      const record = await recordAnswer({
        attemptId,
        mode: "exam",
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
      const existing = localAnswers.find((a) => a.questionId === examQuestions[index].id);
      setSelectedOption(existing?.selectedAnswer ?? null);
      setIsChecked(!!existing);
      setQuestionStartTime(Date.now());
    },
    [examQuestions, localAnswers],
  );

  const next = useCallback(() => {
    if (currentIndex < examQuestions.length - 1) goToQuestion(currentIndex + 1);
  }, [currentIndex, examQuestions.length, goToQuestion]);

  const previous = useCallback(() => {
    if (currentIndex > 0) goToQuestion(currentIndex - 1);
  }, [currentIndex, goToQuestion]);

  const finishExam = useCallback(
    async (status: "completed" | "timed_out" = "completed") => {
      if (!attemptId || isFinalizing || isSavingAnswer) return;
      setIsFinalizing(true);
      try {
        await completeAttempt(attemptId, localAnswers, examQuestions.length, status);
        completeQuiz(localAnswers, examQuestions.length);
        setFinished(true);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Não foi possível concluir a prova.");
      } finally {
        setIsFinalizing(false);
      }
    },
    [
      attemptId,
      completeAttempt,
      completeQuiz,
      examQuestions.length,
      isFinalizing,
      isSavingAnswer,
      localAnswers,
    ],
  );

  useEffect(() => {
    if (timeLeft === 0 && !finished) void finishExam("timed_out");
  }, [finishExam, finished, timeLeft]);

  const restartExam = useCallback(() => void beginExam(), [beginExam]);

  if (questionsLoading) {
    return (
      <div className="app-shell fabric-ambient flex min-h-screen flex-col pb-20 lg:pb-0">
        <HorizontalNav language={language} onLanguageChange={setLanguage} />
        <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> {ui.loadingQuestions}
        </div>
      </div>
    );
  }

  if (!examStarted) {
    const meta = certificationLabels[certificationFilter];

    return (
      <div className="app-shell fabric-ambient flex min-h-screen flex-col pb-20 lg:pb-0">
        <HorizontalNav language={language} onLanguageChange={setLanguage} />
        <main className="flex flex-1 items-center justify-center p-4 sm:p-8">
          <section className="premium-panel w-full max-w-4xl overflow-hidden rounded-[24px]">
            <div className="border-b border-border bg-secondary/45 px-5 py-8 text-center sm:px-8 sm:py-10">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                <GraduationCap className="h-7 w-7" />
              </span>
              <p className="eyebrow mt-5">{language === "pt-br" ? "Modo prova" : "Exam mode"}</p>
              <h1 className="mt-2 text-3xl font-black tracking-[-0.04em] text-foreground sm:text-4xl">
                {language === "pt-br"
                  ? "Escolha a certificação"
                  : language === "es"
                    ? "Elige la certificación"
                    : language === "fr"
                      ? "Choisissez la certification"
                      : "Choose the certification"}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {language === "pt-br"
                  ? "A prova será montada somente com questões da certificação selecionada."
                  : language === "es"
                    ? "El examen se generará solo con preguntas de la certificación seleccionada."
                    : language === "fr"
                      ? "L’examen sera composé uniquement de questions de la certification sélectionnée."
                      : "The exam will contain only questions from the selected certification."}
              </p>
            </div>
            <div className="space-y-6 p-5 sm:p-8">
              <CertificationTabs
                language={language}
                value={certificationFilter}
                onChange={setCertificationFilter}
                counts={certificationCounts}
              />

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-border bg-card p-4 text-center">
                  <p className="text-2xl font-black text-foreground">{examConfig.duration / 60}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    {language === "pt-br"
                      ? "minutos"
                      : language === "es"
                        ? "minutos"
                        : language === "fr"
                          ? "minutes"
                          : "minutes"}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4 text-center">
                  <p className="text-2xl font-black text-foreground">
                    {Math.min(examConfig.questionCount, certificationCounts[certificationFilter])}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    {language === "pt-br"
                      ? "questões"
                      : language === "es"
                        ? "preguntas"
                        : language === "fr"
                          ? "questions"
                          : "questions"}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4 text-center">
                  <p className="text-2xl font-black text-foreground">3</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    {language === "pt-br"
                      ? "domínios equilibrados"
                      : language === "es"
                        ? "dominios equilibrados"
                        : language === "fr"
                          ? "domaines équilibrés"
                          : "balanced domains"}
                  </p>
                </div>
              </div>

              <div className="mx-auto max-w-3xl rounded-2xl border border-primary/12 bg-card p-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
                <div>
                  <p className="text-sm font-black text-foreground">
                    {certificationFilter} · {meta.title[language]}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {meta.description[language]}
                  </p>
                </div>
                <Button
                  size="lg"
                  className="mt-4 w-full shrink-0 sm:mt-0 sm:w-auto"
                  onClick={() => void beginExam()}
                  disabled={certificationCounts[certificationFilter] === 0}
                >
                  <PlayCircle className="h-5 w-5" />
                  {language === "pt-br" ? "Iniciar prova" : "Start exam"}
                </Button>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="fabric-ambient flex h-screen flex-col overflow-hidden">
        <Header
          language={language}
          onLanguageChange={setLanguage}
          title={`${ui.examTitle.split("—")[0].trim()} — ${certificationFilter}`}
          onBack={() => navigate("/")}
        />
        <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> {ui.loadingQuestions}
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="fabric-ambient flex h-screen flex-col overflow-hidden">
        <Header
          language={language}
          onLanguageChange={setLanguage}
          title={`${ui.resultTitle.split("—")[0].trim()} — ${certificationFilter}`}
          onBack={() => navigate("/")}
        />
        <DiagnosticReport
          language={language}
          answers={localAnswers}
          questions={examQuestions}
          categoryFilter={null}
          onRestart={restartExam}
          onBackToCategories={() => navigate("/")}
        />
      </div>
    );
  }

  return (
    <div className="fabric-ambient flex h-screen flex-col overflow-hidden">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        title={`${ui.examTitle.split("—")[0].trim()} — ${certificationFilter}`}
        onBack={() => navigate("/")}
      />

      {/* Timer bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-3 py-2 sm:px-6 sm:py-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span
            className={`font-mono font-bold text-base sm:text-lg ${timeLeft < 300 ? "text-destructive" : "text-foreground"}`}
          >
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="text-xs sm:text-sm text-muted-foreground">
            {localAnswers.length}/{examQuestions.length}
            <span className="hidden sm:inline"> {ui.answered}</span>
          </span>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => void finishExam("completed")}
            disabled={isFinalizing || isSavingAnswer}
          >
            <span className="hidden sm:inline">{ui.finishExam}</span>
            <span className="sm:hidden">{ui.finish}</span>
          </Button>
        </div>
      </div>

      <div className="scrollbar-none flex-1 overflow-y-auto">
        <QuestionCard
          question={currentQuestion}
          language={language}
          currentIndex={currentIndex}
          totalQuestions={examQuestions.length}
          selectedOption={selectedOption}
          isChecked={isChecked}
          onSelectOption={setSelectedOption}
          onCheck={checkAnswer}
          onNext={next}
          onPrevious={previous}
          showFeedback={false}
          isSaving={isSavingAnswer || isFinalizing}
        />
      </div>
    </div>
  );
};

export default Exam;
