import { homologationQuestions, type ReviewQuestion } from "./homologationQuestions";
import type { CaseStudy, Language, Question } from "./questions";

const categoryById: Record<string, string> = {
  "H600-01": "Otimizar Modelos Semânticos",
  "H600-02": "Segurança e Governança",
  "H600-03": "Otimizar Modelos Semânticos",
  "H600-04": "Projetar Modelos Semânticos",
  "H600-05": "Transformar Dados",
  "H600-06": "Ciclo de Vida",
  "H600-07": "Ciclo de Vida",
  "H600-08": "Consultar e Analisar",
  "H600-09": "Projetar Modelos Semânticos",
  "H600-10": "Segurança e Governança",
  "H700-01": "Ingerir e Transformar Dados",
  "H700-02": "Ingerir e Transformar Dados",
  "H700-03": "Ingerir e Transformar Dados",
  "H700-04": "Ingerir e Transformar Dados",
  "H700-05": "Monitorar e Otimizar Soluções",
  "H700-06": "Ingerir e Transformar Dados",
  "H700-07": "Gerenciar Soluções de Engenharia",
  "H700-08": "Gerenciar Soluções de Engenharia",
  "H700-09": "Ingerir e Transformar Dados",
  "H700-10": "Monitorar e Otimizar Soluções",
};

// The approved batch was authored in Portuguese. Keep it usable in every UI language.
function portuguese(text: string): Record<Language, string> {
  return { "pt-br": text, "en-us": text, es: text, fr: text };
}

function toCaseStudy(item: ReviewQuestion): CaseStudy | undefined {
  const study = item.caseStudy;
  if (!study) return undefined;
  return {
    id: `approved-${item.certification}-${study.id}`,
    title: portuguese(study.title),
    overview: portuguese(study.overview),
    environment: portuguese(study.environment),
    requirements: portuguese(study.requirements),
  };
}

export const approvedQuestions: Question[] = homologationQuestions.map((item) => {
  const ordinal = Number(item.id.split("-")[1]);
  return {
    id: (item.certification === "DP-600" ? 860000 : 870000) + ordinal,
    certification: item.certification,
    source: "local",
    category: categoryById[item.id],
    questionType: item.format,
    caseStudy: toCaseStudy(item),
    scenario: portuguese(item.scenario),
    exhibit: item.exhibit && {
      title: portuguese(item.exhibit.title),
      content: item.exhibit.content,
    },
    question: portuguese(item.prompt),
    options: item.options.map(({ key, text }) => ({ key, text: portuguese(text) })),
    correctAnswer: item.correctAnswer,
    explanation: portuguese(item.rationale),
    documentationUrl: item.documentationUrl,
  };
});
