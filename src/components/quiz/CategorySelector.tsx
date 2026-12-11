import { useMemo, type ReactNode } from "react";
import type { Language } from "@/data/questions";
import { useQuiz } from "@/contexts/QuizContext";
import { Badge } from "@/components/ui/badge";
import { getCategoryLabel } from "@/lib/quiz-localization";
import {
  ShieldCheck,
  GitBranch,
  Database,
  Shuffle,
  Search,
  Layers,
  Gauge,
  PlayCircle,
  BookOpen,
  ArrowRight,
  ClipboardList,
  Workflow,
  Activity,
} from "lucide-react";
import { CertificationTabs } from "@/components/quiz/CertificationTabs";
import { getQuestionCertification, type CertificationCode } from "@/data/certifications";

export const CASE_STUDY_FILTER = "__case-study__";

const categoryIcons: Record<string, ReactNode> = {
  "Segurança e Governança": <ShieldCheck className="h-6 w-6" />,
  "Ciclo de Vida": <GitBranch className="h-6 w-6" />,
  "Obter Dados": <Database className="h-6 w-6" />,
  "Transformar Dados": <Shuffle className="h-6 w-6" />,
  "Consultar e Analisar": <Search className="h-6 w-6" />,
  "Projetar Modelos Semânticos": <Layers className="h-6 w-6" />,
  "Otimizar Modelos Semânticos": <Gauge className="h-6 w-6" />,
  "Gerenciar Soluções de Engenharia": <Workflow className="h-6 w-6" />,
  "Ingerir e Transformar Dados": <Database className="h-6 w-6" />,
  "Monitorar e Otimizar Soluções": <Activity className="h-6 w-6" />,
};

const categoryDescriptions: Record<string, Record<Language, string>> = {
  "Segurança e Governança": {
    "pt-br": "RLS, OLS, Sensitivity Labels, Workspace Roles e auditoria",
    "en-us": "RLS, OLS, Sensitivity Labels, Workspace Roles and auditing",
    es: "RLS, OLS, Sensitivity Labels, Workspace Roles y auditoría",
    fr: "RLS, OLS, Sensitivity Labels, Workspace Roles et audit",
  },
  "Ciclo de Vida": {
    "pt-br": "Git, Deployment Pipelines, XMLA, versionamento e CI/CD",
    "en-us": "Git, Deployment Pipelines, XMLA, versioning and CI/CD",
    es: "Git, Deployment Pipelines, XMLA, versionamiento y CI/CD",
    fr: "Git, Deployment Pipelines, XMLA, versionnement et CI/CD",
  },
  "Obter Dados": {
    "pt-br": "Lakehouse, Warehouse, Dataflows, Pipelines e conectores",
    "en-us": "Lakehouse, Warehouse, Dataflows, Pipelines and connectors",
    es: "Lakehouse, Warehouse, Dataflows, Pipelines y conectores",
    fr: "Lakehouse, Warehouse, Dataflows, Pipelines et connecteurs",
  },
  "Transformar Dados": {
    "pt-br": "PySpark, SQL, Power Query, Delta Lake e transformações",
    "en-us": "PySpark, SQL, Power Query, Delta Lake and transformations",
    es: "PySpark, SQL, Power Query, Delta Lake y transformaciones",
    fr: "PySpark, SQL, Power Query, Delta Lake et transformations",
  },
  "Consultar e Analisar": {
    "pt-br": "DAX, KQL, SQL analítico, funções de janela e agregações",
    "en-us": "DAX, KQL, analytical SQL, window functions and aggregations",
    es: "DAX, KQL, SQL analítico, funciones de ventana y agregaciones",
    fr: "DAX, KQL, SQL analytique, fonctions de fenêtre et agrégations",
  },
  "Projetar Modelos Semânticos": {
    "pt-br": "Star schema, relacionamentos, DAX, calculation groups e Direct Lake",
    "en-us": "Star schema, relationships, DAX, calculation groups and Direct Lake",
    es: "Star schema, relaciones, DAX, calculation groups y Direct Lake",
    fr: "Star schema, relations, DAX, calculation groups et Direct Lake",
  },
  "Otimizar Modelos Semânticos": {
    "pt-br": "Performance, VertiPaq, incremental refresh e otimização DAX",
    "en-us": "Performance, VertiPaq, incremental refresh and DAX optimization",
    es: "Rendimiento, VertiPaq, incremental refresh y optimización DAX",
    fr: "Performance, VertiPaq, incremental refresh et optimisation DAX",
  },
  "Gerenciar Soluções de Engenharia": {
    "pt-br": "Workspaces, segurança, Git, implantação e orquestração",
    "en-us": "Workspaces, security, Git, deployment, and orchestration",
    es: "Áreas de trabajo, seguridad, Git, implementación y orquestación",
    fr: "Espaces de travail, sécurité, Git, déploiement et orchestration",
  },
  "Ingerir e Transformar Dados": {
    "pt-br": "Carga incremental, atalhos, mirroring, PySpark, SQL e streaming",
    "en-us": "Incremental loads, shortcuts, mirroring, PySpark, SQL, and streaming",
    es: "Cargas incrementales, accesos directos, mirroring, PySpark, SQL y streaming",
    fr: "Chargements incrémentiels, raccourcis, mise en miroir, PySpark, SQL et streaming",
  },
  "Monitorar e Otimizar Soluções": {
    "pt-br": "Monitoramento, diagnóstico, Delta, Spark, Eventhouse e performance",
    "en-us": "Monitoring, diagnostics, Delta, Spark, Eventhouse, and performance",
    es: "Supervisión, diagnóstico, Delta, Spark, Eventhouse y rendimiento",
    fr: "Supervision, diagnostic, Delta, Spark, Eventhouse et performances",
  },
};

interface CategorySelectorProps {
  language: Language;
  certification: CertificationCode;
  onCertificationChange: (certification: CertificationCode) => void;
  onSelectCategory: (category: string | null) => void;
}

export function CategorySelector({
  language,
  certification,
  onCertificationChange,
  onSelectCategory,
}: CategorySelectorProps) {
  const { allQuestions } = useQuiz();
  const certificationCounts = useMemo(
    () => ({
      "DP-600": allQuestions.filter((question) => getQuestionCertification(question) === "DP-600")
        .length,
      "DP-700": allQuestions.filter((question) => getQuestionCertification(question) === "DP-700")
        .length,
    }),
    [allQuestions],
  );
  const certificationQuestions = useMemo(
    () => allQuestions.filter((question) => getQuestionCertification(question) === certification),
    [allQuestions, certification],
  );
  const { categories, questionCounts } = useMemo(() => {
    const counts = new Map<string, number>();

    for (const question of certificationQuestions) {
      counts.set(question.category, (counts.get(question.category) ?? 0) + 1);
    }

    return { categories: [...counts.keys()], questionCounts: counts };
  }, [certificationQuestions]);
  const totalQuestions = certificationQuestions.length;
  const caseStudyCount = certificationQuestions.filter((question) =>
    Boolean(question.caseStudy),
  ).length;

  const labels: Record<string, Record<Language, string>> = {
    title: {
      "pt-br": "Escolha uma Categoria",
      "en-us": "Choose a Category",
      es: "Elige una Categoría",
      fr: "Choisissez une Catégorie",
    },
    subtitle: {
      "pt-br": "Selecione um tópico para praticar ou treine com todas as questões",
      "en-us": "Select a topic to practice or train with all questions",
      es: "Selecciona un tema para practicar o entrena con todas las preguntas",
      fr: "Sélectionnez un sujet pour pratiquer ou entraînez-vous avec toutes les questions",
    },
    allQuestions: {
      "pt-br": "Todas as Questões",
      "en-us": "All Questions",
      es: "Todas las Preguntas",
      fr: "Toutes les Questions",
    },
    allDesc: {
      "pt-br": "Pratique com todas as questões disponíveis de todos os domínios",
      "en-us": "Practice with all available questions from every domain",
      es: "Practica con todas las preguntas disponibles de todos los dominios",
      fr: "Pratiquez avec toutes les questions disponibles de tous les domaines",
    },
    questionsLabel: {
      "pt-br": "questões",
      "en-us": "questions",
      es: "preguntas",
      fr: "questions",
    },
    start: {
      "pt-br": "Iniciar",
      "en-us": "Start",
      es: "Iniciar",
      fr: "Démarrer",
    },
    caseStudies: {
      "pt-br": "Estudos de Caso",
      "en-us": "Case Studies",
      es: "Casos Prácticos",
      fr: "Études de Cas",
    },
    caseStudiesDesc: {
      "pt-br": "Cenários compartilhados com ambiente, requisitos e questões interativas",
      "en-us": "Shared scenarios with environment, requirements, and interactive questions",
      es: "Escenarios compartidos con entorno, requisitos y preguntas interactivas",
      fr: "Scénarios partagés avec environnement, exigences et questions interactives",
    },
  };

  return (
    <div className="fabric-ambient flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-primary" />
          <h1 className="text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
            {labels.title[language]}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {labels.subtitle[language]} — {certification}
          </p>
        </div>

        <CertificationTabs
          language={language}
          value={certification}
          onChange={onCertificationChange}
          counts={certificationCounts}
        />

        <button
          type="button"
          className="premium-surface interactive-card group relative w-full overflow-hidden rounded-2xl border-primary/15 text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/20"
          onClick={() => onSelectCategory(null)}
          aria-label={`${labels.allQuestions[language]} — ${totalQuestions} ${labels.questionsLabel[language]}`}
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-primary" />
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary ring-1 ring-primary/8 sm:h-16 sm:w-16">
              <BookOpen className="h-7 w-7 sm:h-8 sm:w-8" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary sm:text-xl">
                  {labels.allQuestions[language]}
                </h3>
                <Badge variant="secondary" className="shrink-0">
                  {totalQuestions} {labels.questionsLabel[language]}
                </Badge>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {labels.allDesc[language]}
              </p>
            </div>
            <span className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-primary/15 bg-primary/6 px-4 text-sm font-semibold text-primary transition-[background-color,border-color] group-hover:border-primary/25 group-hover:bg-primary/10 sm:w-auto">
              <PlayCircle className="h-4 w-4" />
              {labels.start[language]}
              <ArrowRight className="h-5 w-5" />
            </span>
          </div>
        </button>

        {caseStudyCount > 0 && (
          <button
            type="button"
            className="premium-surface interactive-card group relative w-full overflow-hidden rounded-2xl border-primary/20 p-4 text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/20 sm:p-5"
            onClick={() => onSelectCategory(CASE_STUDY_FILTER)}
            aria-label={`${labels.caseStudies[language]} — ${caseStudyCount} ${labels.questionsLabel[language]}`}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm sm:h-14 sm:w-14">
                <ClipboardList className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                    {labels.caseStudies[language]}
                  </h3>
                  <Badge variant="secondary">
                    {caseStudyCount} {labels.questionsLabel[language]}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {labels.caseStudiesDesc[language]}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-[color,border-color,transform] group-hover:translate-x-1 group-hover:border-primary/25 group-hover:text-primary">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        )}

        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
          {categories.map((cat) => {
            const count = questionCounts.get(cat) ?? 0;
            const icon = categoryIcons[cat] || <BookOpen className="h-6 w-6" />;
            const desc = categoryDescriptions[cat]?.[language] || "";
            const categoryLabel = getCategoryLabel(cat, language);

            return (
              <button
                type="button"
                key={cat}
                className="premium-surface interactive-card group relative min-h-40 overflow-hidden rounded-2xl p-4 text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/20 sm:p-5"
                onClick={() => onSelectCategory(cat)}
                aria-label={`${categoryLabel} — ${count} ${labels.questionsLabel[language]}`}
              >
                <div className="flex h-full items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary ring-1 ring-primary/8 sm:h-14 sm:w-14">
                    {icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="break-words text-base font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                        {categoryLabel}
                      </h3>
                      <Badge
                        variant="outline"
                        className="shrink-0 border-primary/15 bg-card/58 text-[11px] text-secondary-foreground"
                      >
                        {count} {labels.questionsLabel[language]}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-[color,border-color,transform] group-hover:translate-x-1 group-hover:border-primary/25 group-hover:text-primary">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
