import {
  CheckCircle2,
  XCircle,
  CircleHelp,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  ExternalLink,
  CheckCircle,
  Flag,
  GripVertical,
  ArrowUp,
  ArrowDown,
  ListChecks,
  Loader2,
} from "lucide-react";
import { useEffect, useState, type DragEvent } from "react";
import { Button } from "@/components/ui/button";
import { type Question, type Language } from "@/data/questions";
import { getQuestionCertification } from "@/data/certifications";
import { translations } from "@/data/translations";
import { getCategoryLabel, quizUiCopy } from "@/lib/quiz-localization";
import { isQuestionAnswerCorrect } from "@/lib/quiz-randomization";

const questionDocLinks: Record<number, string> = {
  // Segurança e Governança (Q1-Q15)
  1: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls",
  2: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview",
  3: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-ols",
  4: "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces",
  5: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls#validate-the-roles",
  6: "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps",
  7: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-downstream-inheritance",
  8: "https://learn.microsoft.com/en-us/power-bi/admin/service-admin-auditing",
  9: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls#using-the-username-or-userprincipalname-dax-function",
  10: "https://learn.microsoft.com/en-us/power-bi/admin/service-admin-portal-export-sharing",
  11: "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-endorse-content",
  12: "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines",
  13: "https://learn.microsoft.com/en-us/azure/key-vault/general/overview",
  14: "https://learn.microsoft.com/en-us/power-bi/admin/service-admin-portal-workspace",
  15: "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-data-lineage",
  // Ciclo de Vida (Q16-Q30)
  16: "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration",
  17: "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines",
  18: "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-get-started",
  19: "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/pipeline-automation",
  20: "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules",
  21: "https://learn.microsoft.com/en-us/fabric/admin/monitoring-hub",
  22: "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-get-started#commit-changes-to-git",
  23: "https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data",
  24: "https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app",
  25: "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/manage-branches",
  26: "https://learn.microsoft.com/en-us/fabric/admin/monitoring-workspace",
  27: "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/pipeline-automation",
  28: "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines",
  29: "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview",
  30: "https://learn.microsoft.com/en-us/fabric/security/security-overview#disaster-recovery",
  // Obter Dados (Q31-Q50)
  31: "https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem",
  32: "https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity",
  33: "https://learn.microsoft.com/en-us/fabric/data-factory/create-first-dataflow-gen2",
  34: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts",
  35: "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview",
  36: "https://learn.microsoft.com/en-us/fabric/data-factory/activity-overview",
  37: "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-notebook-load-data",
  38: "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-warehouse",
  39: "https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings",
  40: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-access-api",
  41: "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sql-analytics-endpoint",
  42: "https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-runs",
  43: "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/create-database",
  44: "https://learn.microsoft.com/en-us/fabric/data-engineering/create-custom-spark-pools",
  45: "https://learn.microsoft.com/en-us/fabric/data-factory/activity-overview",
  46: "https://learn.microsoft.com/en-us/fabric/data-factory/create-first-dataflow-gen2",
  47: "https://learn.microsoft.com/en-us/power-query/step-folding-indicators",
  48: "https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing#comparing-fabric-data-warehouse-and-lakehouse",
  49: "https://learn.microsoft.com/en-us/fabric/data-factory/monitor-pipeline-runs",
  50: "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-notebook-load-data",
  // Transformar Dados (Q51-Q70)
  51: "https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order?tabs=sparksql#optimize",
  52: "https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order?tabs=sparksql#vacuum",
  53: "https://learn.microsoft.com/en-us/azure/databricks/delta/merge",
  54: "https://learn.microsoft.com/en-us/fabric/data-engineering/data-engineering-overview",
  55: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture",
  56: "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-and-delta-tables",
  57: "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sql-analytics-endpoint",
  58: "https://learn.microsoft.com/en-us/azure/databricks/delta/history",
  59: "https://learn.microsoft.com/en-us/power-query/working-with-duplicates",
  60: "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sql-analytics-endpoint",
  61: "https://learn.microsoft.com/en-us/fabric/data-engineering/data-engineering-overview",
  62: "https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order?tabs=sparksql",
  63: "https://learn.microsoft.com/en-us/azure/databricks/delta/merge",
  64: "https://learn.microsoft.com/en-us/fabric/data-engineering/data-engineering-overview",
  65: "https://learn.microsoft.com/en-us/fabric/data-warehouse/views",
  66: "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-warehouse",
  67: "https://learn.microsoft.com/en-us/azure/databricks/delta/update-schema",
  68: "https://learn.microsoft.com/en-us/azure/databricks/delta/delta-change-data-feed",
  69: "https://learn.microsoft.com/en-us/power-query/pivot-columns",
  70: "https://learn.microsoft.com/en-us/azure/databricks/delta/delta-batch#append",
  // Consultar e Analisar (Q71-Q85)
  71: "https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/",
  72: "https://learn.microsoft.com/en-us/dax/totalytd-function-dax",
  73: "https://learn.microsoft.com/en-us/dax/dateadd-function-dax",
  74: "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-warehouse",
  75: "https://learn.microsoft.com/en-us/dax/switch-function-dax",
  76: "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer",
  77: "https://learn.microsoft.com/en-us/dax/datesinperiod-function-dax",
  78: "https://learn.microsoft.com/en-us/dax/all-function-dax",
  79: "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-warehouse",
  80: "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
  81: "https://learn.microsoft.com/en-us/dax/allexcept-function-dax",
  82: "https://learn.microsoft.com/en-us/dax/calendarauto-function-dax",
  83: "https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/ago-function",
  84: "https://learn.microsoft.com/en-us/dax/topn-function-dax",
  85: "https://learn.microsoft.com/en-us/dax/best-practices/dax-variables",
  // Projetar Modelos Semânticos (Q86-Q103)
  86: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  87: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand",
  88: "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
  89: "https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables",
  90: "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
  91: "https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-across-workspaces",
  92: "https://learn.microsoft.com/en-us/dax/userelationship-function-dax",
  93: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships#create-a-hierarchy",
  94: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models",
  95: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures#format-a-measure",
  96: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand#cross-filter-direction",
  97: "https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups",
  98: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema#hide-foreign-keys",
  99: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema#bridge-tables",
  100: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-connect-tools",
  101: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures",
  102: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-display-folders",
  103: "https://learn.microsoft.com/en-us/fabric/data-engineering/default-power-bi-semantic-model",
  // Otimizar Modelos Semânticos (Q104-Q120)
  104: "https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction",
  105: "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization",
  106: "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
  107: "https://learn.microsoft.com/en-us/power-bi/enterprise/aggregations-auto",
  108: "https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction",
  109: "https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand",
  110: "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview",
  111: "https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order",
  112: "https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction#reduce-cardinality",
  113: "https://learn.microsoft.com/en-us/dax/best-practices/dax-variables",
  114: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-large-models",
  115: "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer",
  116: "https://learn.microsoft.com/en-us/dax/crossfilter-function",
  117: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-connect-tools",
  118: "https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction#split-date-and-time",
  119: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-premium-manage#query-management",
  120: "https://learn.microsoft.com/en-us/power-bi/connect-data/power-bi-data-sources#query-caching",
};

const categoryDocLinks: Record<string, string> = {
  "Segurança e Governança": "https://learn.microsoft.com/en-us/fabric/security/security-overview",
  "Ciclo de Vida": "https://learn.microsoft.com/en-us/fabric/cicd/",
  "Obter Dados": "https://learn.microsoft.com/en-us/fabric/data-factory/",
  "Transformar Dados":
    "https://learn.microsoft.com/en-us/fabric/data-engineering/data-engineering-overview",
  "Consultar e Analisar": "https://learn.microsoft.com/en-us/fabric/data-warehouse/",
  "Projetar Modelos Semânticos":
    "https://learn.microsoft.com/en-us/power-bi/personas/semantic-model-designer/",
  "Otimizar Modelos Semânticos":
    "https://learn.microsoft.com/en-us/power-bi/personas/semantic-model-designer/",
  "Gerenciar Soluções de Engenharia":
    "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700#implement-and-manage-an-analytics-solution-3035",
  "Ingerir e Transformar Dados":
    "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700#ingest-and-transform-data-3035",
  "Monitorar e Otimizar Soluções":
    "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700#monitor-and-optimize-an-analytics-solution-3035",
};

const dp600StudyGuideUrl =
  "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600";
const dp700StudyGuideUrl =
  "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700";

type CaseTab = "overview" | "environment" | "requirements";

function splitAnswer(answer: string | null, separator: "," | ">") {
  return (answer ?? "")
    .split(separator)
    .map((key) => key.trim())
    .filter(Boolean);
}

interface QuestionCardProps {
  question: Question;
  language: Language;
  currentIndex: number;
  totalQuestions: number;
  selectedOption: string | null;
  isChecked: boolean;
  onSelectOption: (key: string) => void;
  onCheck: () => void | Promise<void>;
  onNext: () => void;
  onPrevious: () => void;
  onFinish?: () => void;
  showFeedback?: boolean;
  isSaving?: boolean;
}

export function QuestionCard({
  question,
  language,
  currentIndex,
  totalQuestions,
  selectedOption,
  isChecked,
  onSelectOption,
  onCheck,
  onNext,
  onPrevious,
  onFinish,
  showFeedback = true,
  isSaving = false,
}: QuestionCardProps) {
  const t = translations[language];
  const ui = quizUiCopy[language];
  const [activeCaseTab, setActiveCaseTab] = useState<CaseTab>("overview");
  const [draggedKey, setDraggedKey] = useState<string | null>(null);
  const questionType = question.questionType ?? "single-choice";
  const revealFeedback = isChecked && showFeedback;
  const isCorrect =
    revealFeedback && selectedOption !== null && isQuestionAnswerCorrect(question, selectedOption);
  const isLast = currentIndex === totalQuestions - 1;
  const documentationUrl =
    question.documentationUrl ??
    questionDocLinks[question.id] ??
    categoryDocLinks[question.category] ??
    (getQuestionCertification(question) === "DP-700" ? dp700StudyGuideUrl : dp600StudyGuideUrl);
  const selectedKeys = splitAnswer(selectedOption, ",");
  const correctKeys =
    questionType === "multiple-choice"
      ? splitAnswer(question.correctAnswer, ",")
      : [question.correctAnswer];
  const orderedKeys =
    questionType === "ordering" && selectedOption
      ? splitAnswer(selectedOption, ">")
      : question.options.map((option) => option.key);
  const orderedOptions = orderedKeys.flatMap((key) => {
    const matchingOption = question.options.find((option) => option.key === key);
    return matchingOption ? [matchingOption] : [];
  });

  useEffect(() => {
    setActiveCaseTab("overview");
    setDraggedKey(null);
  }, [question.id]);

  const selectOption = (key: string) => {
    if (isChecked || isSaving) return;
    if (questionType !== "multiple-choice") {
      onSelectOption(key);
      return;
    }

    const nextKeys = selectedKeys.includes(key)
      ? selectedKeys.filter((selectedKey) => selectedKey !== key)
      : [...selectedKeys, key];
    const optionOrder = new Map(question.options.map((option, index) => [option.key, index]));
    nextKeys.sort((left, right) => (optionOrder.get(left) ?? 0) - (optionOrder.get(right) ?? 0));
    onSelectOption(nextKeys.join(","));
  };

  const moveOrderedOption = (key: string, direction: -1 | 1) => {
    if (isChecked || isSaving) return;
    const currentPosition = orderedKeys.indexOf(key);
    const targetPosition = currentPosition + direction;
    if (currentPosition < 0 || targetPosition < 0 || targetPosition >= orderedKeys.length) return;

    const nextOrder = [...orderedKeys];
    [nextOrder[currentPosition], nextOrder[targetPosition]] = [
      nextOrder[targetPosition],
      nextOrder[currentPosition],
    ];
    onSelectOption(nextOrder.join(">"));
  };

  const dropOrderedOption = (targetKey: string) => {
    if (!draggedKey || draggedKey === targetKey || isChecked || isSaving) return;
    const nextOrder = orderedKeys.filter((key) => key !== draggedKey);
    const targetIndex = nextOrder.indexOf(targetKey);
    nextOrder.splice(targetIndex, 0, draggedKey);
    onSelectOption(nextOrder.join(">"));
    setDraggedKey(null);
  };

  const handleDragStart = (event: DragEvent<HTMLDivElement>, key: string) => {
    if (isSaving) {
      event.preventDefault();
      return;
    }
    setDraggedKey(key);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", key);
  };

  return (
    <div className="fabric-ambient min-h-full p-2 sm:p-3 lg:p-4">
      <div
        className={`premium-surface relative mx-auto max-w-5xl animate-fade-in overflow-hidden rounded-2xl border p-3 pt-4 transition-all duration-300 sm:p-4 sm:pt-5 ${
          revealFeedback
            ? isCorrect
              ? "border-success/45 ring-4 ring-success/12 bg-success/5"
              : "border-destructive/45 ring-4 ring-destructive/12 bg-destructive/5"
            : "border-border/65"
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-primary" />
        {/* Question number & category */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-primary sm:text-sm">
              {t.question} {currentIndex + 1} {t.of} {totalQuestions}
            </span>
            <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground sm:text-xs">
              {getCategoryLabel(question.category, language)}
            </span>
            {question.contentStatus && (
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.08em] ${
                  question.contentStatus === "Preview"
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-700"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
                }`}
                title={question.verifiedAt ? `Verificado em ${question.verifiedAt}` : undefined}
              >
                {question.contentStatus}
              </span>
            )}
          </div>
        </div>

        {question.caseStudy && (
          <section className="mb-4 overflow-hidden rounded-xl border border-primary/20 bg-card shadow-sm">
            <div className="flex flex-col gap-2 border-b border-border bg-secondary/45 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <ListChecks className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                    {ui.caseStudy}
                  </p>
                  <h2 className="text-sm font-semibold text-foreground sm:text-base">
                    {question.caseStudy.title[language]}
                  </h2>
                </div>
              </div>
              <div className="flex gap-1 overflow-x-auto rounded-lg bg-background/80 p-1 scrollbar-none">
                {(
                  [
                    ["overview", ui.caseOverview],
                    ["environment", ui.caseEnvironment],
                    ["requirements", ui.caseRequirements],
                  ] as const
                ).map(([tab, label]) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveCaseTab(tab)}
                    className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      activeCaseTab === tab
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <p className="break-words whitespace-pre-wrap px-3 py-3 text-sm leading-relaxed text-foreground sm:px-4">
              {question.caseStudy[activeCaseTab][language]}
            </p>
          </section>
        )}

        {/* Scenario + Question */}
        <div
          className={`relative mb-4 overflow-hidden rounded-xl border p-3.5 shadow-sm transition-all duration-300 sm:p-5 ${
            isCorrect ? "border-success/30 bg-success/8" : "border-primary/20 bg-secondary/35"
          }`}
        >
          <div
            className={`absolute top-0 left-0 h-full w-1.5 ${isCorrect ? "bg-success" : "bg-primary"}`}
          />
          <div className="mb-3 flex items-start gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${isCorrect ? "bg-success/20" : "bg-secondary"}`}
            >
              {isCorrect ? (
                <CheckCircle className="h-4.5 w-4.5 text-success" />
              ) : (
                <CircleHelp className="h-4.5 w-4.5 text-primary" />
              )}
            </div>
            <div className="flex-1">
              <h3
                className={`mb-1.5 text-xs font-bold uppercase tracking-widest ${isCorrect ? "text-success" : "text-primary"}`}
              >
                {isCorrect ? t.correct : t.scenario}
              </h3>
              <p className="break-words whitespace-pre-wrap text-sm font-medium leading-relaxed text-foreground sm:text-base">
                {question.scenario[language]}
              </p>
            </div>
          </div>

          {question.exhibit && (
            <figure className="mb-3 min-w-0 rounded-lg border border-border bg-background">
              <figcaption className="border-b border-border px-3 py-2 text-xs font-bold text-primary">
                {question.exhibit.title[language]}
              </figcaption>
              <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words p-3 text-xs leading-relaxed sm:text-sm">
                {question.exhibit.content}
              </pre>
            </figure>
          )}

          {/* Question inside scenario frame */}
          <div className={`border-t pt-3 ${isCorrect ? "border-success/20" : "border-primary/15"}`}>
            <h2 className="break-words whitespace-pre-wrap text-base font-semibold text-foreground sm:text-lg">
              {question.question[language]}
            </h2>
          </div>
        </div>

        {/* Options */}
        <div className="mb-2 flex flex-col gap-0.5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            {questionType === "multiple-choice"
              ? ui.selectAll
              : questionType === "ordering"
                ? ui.orderItems
                : questionType === "code-completion"
                  ? ui.completeCode
                  : ui.selectOne}
          </span>
          {questionType === "ordering" && <span>{ui.dragHint}</span>}
        </div>

        {questionType === "ordering" ? (
          <div className="mb-4 space-y-2">
            {orderedOptions.map((opt, index) => (
              <div
                key={opt.key}
                draggable={!isChecked}
                onDragStart={(event) => handleDragStart(event, opt.key)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => dropOrderedOption(opt.key)}
                className={`flex min-h-12 items-center gap-2 rounded-xl border p-2.5 transition-colors sm:p-3 ${
                  revealFeedback
                    ? isCorrect
                      ? "border-success/55 bg-success/10"
                      : "border-destructive/45 bg-destructive/8"
                    : draggedKey === opt.key
                      ? "border-primary/45 bg-primary/10 opacity-70"
                      : "border-border bg-card hover:border-primary/30"
                }`}
              >
                <GripVertical className="h-5 w-5 shrink-0 cursor-grab text-muted-foreground" />
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1 break-words whitespace-pre-wrap text-sm font-medium leading-relaxed text-foreground sm:text-[15px]">
                  {opt.text[language]}
                </span>
                {!isChecked && (
                  <div className="flex shrink-0 flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => moveOrderedOption(opt.key, -1)}
                      disabled={index === 0}
                      aria-label={ui.moveUp}
                      className="rounded-md border border-border p-1 text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrderedOption(opt.key, 1)}
                      disabled={index === orderedOptions.length - 1}
                      aria-label={ui.moveDown}
                      className="rounded-md border border-border p-1 text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="mb-4 space-y-2">
            {question.options.map((opt) => {
              const isSelected = selectedKeys.includes(opt.key);
              const isCorrectOpt = correctKeys.includes(opt.key);
              let optionClasses =
                "border-border bg-card hover:border-primary/25 hover:bg-secondary/45";

              if (revealFeedback) {
                if (isCorrectOpt) {
                  optionClasses =
                    "border-success/55 bg-success/10 ring-1 ring-success/30 shadow-sm";
                } else if (isSelected) {
                  optionClasses =
                    "border-destructive/55 bg-destructive/10 ring-1 ring-destructive/30 shadow-sm";
                } else {
                  optionClasses = "border-border bg-card/72 opacity-50";
                }
              } else if (isSelected) {
                optionClasses = "border-primary/45 bg-primary/7 ring-1 ring-primary/18 shadow-sm";
              }

              return (
                <button
                  key={opt.key}
                  onClick={() => selectOption(opt.key)}
                  disabled={isChecked}
                  aria-pressed={questionType === "multiple-choice" ? isSelected : undefined}
                  className={`flex min-h-11 w-full min-w-0 items-start gap-2.5 overflow-hidden rounded-xl border p-2.5 text-left transition-[transform,background-color,border-color,box-shadow,opacity] duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/15 enabled:hover:-translate-y-px sm:min-h-12 sm:gap-3 sm:p-3 ${optionClasses}`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-xs font-bold ${
                      questionType === "multiple-choice" || questionType === "code-completion"
                        ? "rounded-lg"
                        : "rounded-full"
                    } ${
                      revealFeedback && isCorrectOpt
                        ? "bg-success text-success-foreground"
                        : revealFeedback && isSelected
                          ? "bg-destructive text-destructive-foreground"
                          : isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-primary ring-1 ring-primary/8"
                    }`}
                  >
                    {revealFeedback && isCorrectOpt ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : revealFeedback && isSelected ? (
                      <XCircle className="h-5 w-5" />
                    ) : (
                      opt.key
                    )}
                  </span>
                  <span
                    className={`max-w-full min-w-0 flex-1 overflow-hidden break-words whitespace-pre-wrap text-sm font-medium leading-relaxed text-foreground sm:text-[15px] ${questionType === "code-completion" ? "font-mono" : ""}`}
                  >
                    {opt.text[language]}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Feedback */}
        {revealFeedback && (
          <div
            className={`mb-4 animate-fade-in rounded-xl p-3.5 ${
              isCorrect
                ? "bg-success/10 border border-success/20"
                : "bg-destructive/10 border border-destructive/20"
            }`}
          >
            <div className="mb-1.5 flex items-center gap-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-success" />
              ) : (
                <XCircle className="h-5 w-5 text-destructive" />
              )}
              <span className={`font-semibold ${isCorrect ? "text-success" : "text-destructive"}`}>
                {isCorrect ? t.correct : t.incorrect}
              </span>
            </div>
            <div className="mt-2 flex items-start gap-2">
              <Lightbulb className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase">
                  {t.explanation}
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {question.explanation[language]}
                </p>
                <a
                  href={documentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {ui.microsoftDocumentation}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={currentIndex === 0}
            className="w-full gap-2 sm:w-auto"
          >
            <ChevronLeft className="h-4 w-4" />
            {t.previous}
          </Button>

          {!isChecked ? (
            <Button
              onClick={onCheck}
              disabled={!selectedOption || isSaving}
              className="w-full gap-2 sm:w-auto"
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              {showFeedback ? t.checkAnswer : ui.confirmAnswer}
            </Button>
          ) : isLast && onFinish ? (
            <Button onClick={onFinish} className="w-full gap-2 sm:w-auto">
              <Flag className="h-4 w-4" />
              {ui.finishAndViewDiagnostic}
            </Button>
          ) : (
            <Button
              onClick={onNext}
              disabled={currentIndex === totalQuestions - 1}
              className="w-full gap-2 sm:w-auto"
            >
              {t.next}
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
