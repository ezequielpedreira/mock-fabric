import type { Language, Question } from "./questions";

export type CertificationCode = "DP-600" | "DP-700";

export const certificationLabels: Record<
  CertificationCode,
  {
    title: Record<Language, string>;
    role: Record<Language, string>;
    description: Record<Language, string>;
  }
> = {
  "DP-600": {
    title: {
      "pt-br": "Analytics Engineer",
      "en-us": "Analytics Engineer",
      es: "Ingeniero de análisis",
      fr: "Ingénieur analytique",
    },
    role: {
      "pt-br": "Soluções de análise",
      "en-us": "Analytics solutions",
      es: "Soluciones de análisis",
      fr: "Solutions analytiques",
    },
    description: {
      "pt-br": "Dados, segurança, modelos semânticos, DAX e Direct Lake.",
      "en-us": "Data, security, semantic models, DAX, and Direct Lake.",
      es: "Datos, seguridad, modelos semánticos, DAX y Direct Lake.",
      fr: "Données, sécurité, modèles sémantiques, DAX et Direct Lake.",
    },
  },
  "DP-700": {
    title: {
      "pt-br": "Data Engineer",
      "en-us": "Data Engineer",
      es: "Ingeniero de datos",
      fr: "Ingénieur de données",
    },
    role: {
      "pt-br": "Engenharia de dados",
      "en-us": "Data engineering",
      es: "Ingeniería de datos",
      fr: "Ingénierie des données",
    },
    description: {
      "pt-br": "Orquestração, ingestão, streaming, monitoramento e otimização.",
      "en-us": "Orchestration, ingestion, streaming, monitoring, and optimization.",
      es: "Orquestación, ingesta, streaming, supervisión y optimización.",
      fr: "Orchestration, ingestion, streaming, supervision et optimisation.",
    },
  },
};

export function getQuestionCertification(
  question: Pick<Question, "certification">,
): CertificationCode {
  return question.certification === "DP-700" ? "DP-700" : "DP-600";
}
