import { useEffect, useMemo, useState } from "react";
import { useQuiz } from "@/contexts/QuizContext";
import { useAuth } from "@/contexts/AuthContext";
import { HorizontalNav } from "@/components/landing/HorizontalNav";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getQuestionCertification } from "@/data/certifications";
import type { CertificationCode } from "@/data/certifications";
import type { Language } from "@/data/questions";
import { CertificationTabs } from "@/components/quiz/CertificationTabs";
import { CASE_STUDY_FILTER } from "@/components/quiz/CategorySelector";
import {
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  Check,
  Circle,
  ExternalLink,
  PlayCircle,
  Search,
} from "lucide-react";

const l = (pt: string, en: string, es: string, fr: string): Record<Language, string> => ({
  "pt-br": pt,
  "en-us": en,
  es,
  fr,
});

const copy = {
  title: l(
    "Plano guiado de certificação",
    "Guided certification plan",
    "Plan guiado de certificación",
    "Plan guidé de certification",
  ),
  subtitle: l(
    "Escolha DP-600 ou DP-700, siga a jornada diária e pratique exatamente o tema estudado.",
    "Choose DP-600 or DP-700, follow the daily journey, and practice the exact topic studied.",
    "Elija DP-600 o DP-700, siga el recorrido diario y practique exactamente el tema estudiado.",
    "Choisissez DP-600 ou DP-700, suivez le parcours quotidien et pratiquez précisément le sujet étudié.",
  ),
  days: l("dias", "days", "días", "jours"),
  progress: l("Progresso do plano", "Plan progress", "Progreso del plan", "Progression du plan"),
  readiness: l(
    "Prontidão por domínio",
    "Readiness by domain",
    "Preparación por dominio",
    "Préparation par domaine",
  ),
  readinessDescription: l(
    "desempenho calculado a partir das questões respondidas.",
    "performance calculated from answered questions.",
    "rendimiento calculado a partir de las preguntas respondidas.",
    "performance calculée à partir des questions répondues.",
  ),
  glossary: l(
    "Glossário essencial",
    "Essential glossary",
    "Glosario esencial",
    "Glossaire essentiel",
  ),
  search: l("Buscar termo", "Search term", "Buscar término", "Rechercher un terme"),
  startPractice: l(
    "Praticar certificação",
    "Practice certification",
    "Practicar certificación",
    "Pratiquer la certification",
  ),
  officialGuide: l("Guia oficial", "Official guide", "Guía oficial", "Guide officiel"),
  answered: l("respondidas", "answered", "respondidas", "répondues"),
  practiceReview: l(
    "Prática e revisão",
    "Practice and review",
    "Práctica y revisión",
    "Pratique et révision",
  ),
  learn: l("Microsoft Learn", "Microsoft Learn", "Microsoft Learn", "Microsoft Learn"),
  watch: l("Assistir aula", "Watch lesson", "Ver clase", "Voir le cours"),
  practice: l(
    "Praticar questões",
    "Practice questions",
    "Practicar preguntas",
    "Pratiquer les questions",
  ),
  markComplete: l(
    "Marcar como concluído",
    "Mark as complete",
    "Marcar como completado",
    "Marquer comme terminé",
  ),
  completed: l("Etapa concluída", "Step completed", "Etapa completada", "Étape terminée"),
  roadmapTitle: l(
    "Sua jornada diária",
    "Your daily journey",
    "Su recorrido diario",
    "Votre parcours quotidien",
  ),
  roadmapDescription: l(
    "Estude o conteúdo, assista à aula, pratique e só então marque a etapa como concluída.",
    "Study the content, watch the lesson, practice, and only then mark the step as complete.",
    "Estudie el contenido, vea la clase, practique y luego marque la etapa como completada.",
    "Étudiez le contenu, regardez le cours, pratiquez, puis marquez l’étape comme terminée.",
  ),
};

const readinessDomains: Record<
  CertificationCode,
  { id: string; label: Record<Language, string>; categories: string[] }[]
> = {
  "DP-600": [
    {
      id: "maintain",
      label: l(
        "Manter uma solução de análise de dados",
        "Maintain a data analytics solution",
        "Mantener una solución de análisis de datos",
        "Maintenir une solution d’analyse de données",
      ),
      categories: ["Segurança e Governança", "Ciclo de Vida"],
    },
    {
      id: "prepare",
      label: l(
        "Preparar, consultar e analisar dados",
        "Prepare, query, and analyze data",
        "Preparar, consultar y analizar datos",
        "Préparer, interroger et analyser les données",
      ),
      categories: ["Obter Dados", "Transformar Dados", "Consultar e Analisar"],
    },
    {
      id: "semantic",
      label: l(
        "Implementar e gerenciar modelos semânticos",
        "Implement and manage semantic models",
        "Implementar y administrar modelos semánticos",
        "Implémenter et gérer des modèles sémantiques",
      ),
      categories: ["Projetar Modelos Semânticos", "Otimizar Modelos Semânticos"],
    },
  ],
  "DP-700": [
    {
      id: "manage",
      label: l(
        "Implementar e gerenciar uma solução de análise",
        "Implement and manage an analytics solution",
        "Implementar y administrar una solución de análisis",
        "Implémenter et gérer une solution analytique",
      ),
      categories: ["Gerenciar Soluções de Engenharia"],
    },
    {
      id: "ingest",
      label: l(
        "Ingerir e transformar dados",
        "Ingest and transform data",
        "Ingerir y transformar datos",
        "Ingérer et transformer les données",
      ),
      categories: ["Ingerir e Transformar Dados"],
    },
    {
      id: "optimize",
      label: l(
        "Monitorar e otimizar uma solução de análise",
        "Monitor and optimize an analytics solution",
        "Supervisar y optimizar una solución de análisis",
        "Surveiller et optimiser une solution analytique",
      ),
      categories: ["Monitorar e Otimizar Soluções"],
    },
  ],
};

const dp700Topics = [
  l(
    "Visão da prova e diagnóstico inicial",
    "Exam overview and initial diagnostic",
    "Visión del examen y diagnóstico inicial",
    "Vue de l’examen et diagnostic initial",
  ),
  l(
    "Workspaces, funções e domínios",
    "Workspaces, roles, and domains",
    "Áreas de trabajo, roles y dominios",
    "Espaces de travail, rôles et domaines",
  ),
  l(
    "Segurança do OneLake e workspace identity",
    "OneLake security and workspace identity",
    "Seguridad de OneLake e identidad del área",
    "Sécurité OneLake et identité d’espace",
  ),
  l(
    "Git, pipelines de implantação e endosso",
    "Git, deployment pipelines, and endorsement",
    "Git, canalizaciones de implementación y aprobación",
    "Git, pipelines de déploiement et approbation",
  ),
  l(
    "Lakehouse, warehouse e arquitetura medalhão",
    "Lakehouse, warehouse, and medallion architecture",
    "Lakehouse, warehouse y arquitectura de medallón",
    "Lakehouse, warehouse et architecture en médaillon",
  ),
  l(
    "Pipelines, Dataflow Gen2 e gatilhos",
    "Pipelines, Dataflow Gen2, and triggers",
    "Canalizaciones, Dataflow Gen2 y desencadenadores",
    "Pipelines, Dataflow Gen2 et déclencheurs",
  ),
  l(
    "Spark, notebooks e MSSparkUtils",
    "Spark, notebooks, and MSSparkUtils",
    "Spark, cuadernos y MSSparkUtils",
    "Spark, notebooks et MSSparkUtils",
  ),
  l(
    "Streaming, Eventhouse e dados atrasados",
    "Streaming, Eventhouse, and late data",
    "Streaming, Eventhouse y datos tardíos",
    "Streaming, Eventhouse et données tardives",
  ),
  l(
    "SQL, KQL e transformação Delta",
    "SQL, KQL, and Delta transformations",
    "SQL, KQL y transformaciones Delta",
    "SQL, KQL et transformations Delta",
  ),
  l(
    "Monitoramento de pipelines e Spark",
    "Pipeline and Spark monitoring",
    "Supervisión de canalizaciones y Spark",
    "Surveillance des pipelines et de Spark",
  ),
  l(
    "Otimização de tabelas e warehouses",
    "Table and warehouse optimization",
    "Optimización de tablas y warehouses",
    "Optimisation des tables et warehouses",
  ),
  l(
    "Capacidade, query insights e alertas",
    "Capacity, query insights, and alerts",
    "Capacidad, query insights y alertas",
    "Capacité, query insights et alertes",
  ),
  l("Estudo de caso guiado", "Guided case study", "Caso práctico guiado", "Étude de cas guidée"),
  l(
    "Simulado completo de 100 minutos",
    "Full 100-minute mock exam",
    "Simulacro completo de 100 minutos",
    "Examen blanc complet de 100 minutes",
  ),
  l(
    "Revisão de erros e plano final",
    "Error review and final plan",
    "Revisión de errores y plan final",
    "Révision des erreurs et plan final",
  ),
];

const acceleratedVideo = "https://www.youtube.com/watch?v=-lYFpNahqzY";
const realTimeVideo = "https://www.youtube.com/watch?v=mcxM_IIcPnA";
const examPrepVideo = "https://www.youtube.com/watch?v=38cLTNoPLu0";

const dp700TopicResources = [
  {
    objective: l(
      "Entenda o formato da certificação, os três domínios avaliados e faça um diagnóstico inicial.",
      "Understand the certification format, its three domains, and complete an initial diagnostic.",
      "Comprenda el formato de la certificación, sus tres dominios y realice un diagnóstico inicial.",
      "Comprenez le format de la certification, ses trois domaines et réalisez un diagnostic initial.",
    ),
    learnUrl: "https://learn.microsoft.com/credentials/certifications/exams/dp-700/",
    videoUrl: acceleratedVideo,
    practiceCategory: null,
  },
  {
    objective: l(
      "Aprenda a organizar workspaces, atribuir funções e aplicar governança por domínio.",
      "Learn to organize workspaces, assign roles, and apply domain governance.",
      "Aprenda a organizar áreas de trabajo, asignar roles y aplicar gobernanza por dominio.",
      "Apprenez à organiser les espaces, attribuer des rôles et appliquer la gouvernance par domaine.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/governance/domains",
    videoUrl: acceleratedVideo,
    practiceCategory: "Gerenciar Soluções de Engenharia",
  },
  {
    objective: l(
      "Configure identidade gerenciada e controle granular de acesso a dados no OneLake.",
      "Configure managed identity and granular OneLake data access control.",
      "Configure identidad administrada y control granular de acceso a datos en OneLake.",
      "Configurez l’identité gérée et le contrôle granulaire d’accès aux données OneLake.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/onelake/security/get-started-data-access-roles",
    videoUrl: acceleratedVideo,
    practiceCategory: "Gerenciar Soluções de Engenharia",
  },
  {
    objective: l(
      "Domine integração com Git, promoção entre ambientes e certificação de conteúdo confiável.",
      "Master Git integration, promotion across environments, and trusted content certification.",
      "Domine la integración con Git, la promoción entre entornos y la certificación de contenido confiable.",
      "Maîtrisez l’intégration Git, la promotion entre environnements et la certification du contenu fiable.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/cicd/git-integration/intro-to-git-integration",
    videoUrl: acceleratedVideo,
    practiceCategory: "Gerenciar Soluções de Engenharia",
  },
  {
    objective: l(
      "Compare lakehouse e warehouse e organize dados nas camadas Bronze, Silver e Gold.",
      "Compare lakehouse and warehouse and organize data into Bronze, Silver, and Gold layers.",
      "Compare lakehouse y warehouse y organice datos en capas Bronce, Plata y Oro.",
      "Comparez lakehouse et warehouse et organisez les données en couches Bronze, Argent et Or.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/onelake/onelake-medallion-lakehouse-architecture",
    videoUrl: acceleratedVideo,
    practiceCategory: "Ingerir e Transformar Dados",
  },
  {
    objective: l(
      "Implemente ingestão com pipelines, Dataflow Gen2, cópia de dados e gatilhos.",
      "Implement ingestion with pipelines, Dataflow Gen2, data copy, and triggers.",
      "Implemente ingesta con canalizaciones, Dataflow Gen2, copia de datos y desencadenadores.",
      "Implémentez l’ingestion avec pipelines, Dataflow Gen2, copie de données et déclencheurs.",
    ),
    learnUrl: "https://learn.microsoft.com/training/paths/ingest-data-with-microsoft-fabric/",
    videoUrl: acceleratedVideo,
    practiceCategory: "Ingerir e Transformar Dados",
  },
  {
    objective: l(
      "Orquestre notebooks, reutilize sessões Spark e execute dependências com MSSparkUtils.",
      "Orchestrate notebooks, reuse Spark sessions, and run dependencies with MSSparkUtils.",
      "Orqueste cuadernos, reutilice sesiones Spark y ejecute dependencias con MSSparkUtils.",
      "Orchestrez les notebooks, réutilisez les sessions Spark et exécutez les dépendances avec MSSparkUtils.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/data-engineering/microsoft-spark-utilities",
    videoUrl: acceleratedVideo,
    practiceCategory: "Ingerir e Transformar Dados",
  },
  {
    objective: l(
      "Processe eventos em tempo real, consulte Eventhouse com KQL e trate eventos atrasados.",
      "Process real-time events, query Eventhouse with KQL, and handle late events.",
      "Procese eventos en tiempo real, consulte Eventhouse con KQL y controle eventos tardíos.",
      "Traitez les événements en temps réel, interrogez Eventhouse avec KQL et gérez les événements tardifs.",
    ),
    learnUrl:
      "https://learn.microsoft.com/training/paths/explore-real-time-analytics-microsoft-fabric/",
    videoUrl: realTimeVideo,
    practiceCategory: "Ingerir e Transformar Dados",
  },
  {
    objective: l(
      "Pratique transformações com SQL, PySpark, KQL e operações em tabelas Delta.",
      "Practice transformations with SQL, PySpark, KQL, and Delta table operations.",
      "Practique transformaciones con SQL, PySpark, KQL y operaciones en tablas Delta.",
      "Pratiquez les transformations avec SQL, PySpark, KQL et les opérations sur les tables Delta.",
    ),
    learnUrl: "https://learn.microsoft.com/training/courses/dp-700t00/",
    videoUrl: acceleratedVideo,
    practiceCategory: "Ingerir e Transformar Dados",
  },
  {
    objective: l(
      "Acompanhe execuções, falhas e desempenho de pipelines, notebooks e jobs Spark.",
      "Track runs, failures, and performance for pipelines, notebooks, and Spark jobs.",
      "Supervise ejecuciones, errores y rendimiento de canalizaciones, cuadernos y trabajos Spark.",
      "Suivez les exécutions, les échecs et les performances des pipelines, notebooks et travaux Spark.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/admin/monitoring-hub",
    videoUrl: examPrepVideo,
    practiceCategory: "Monitorar e Otimizar Soluções",
  },
  {
    objective: l(
      "Reduza pequenos arquivos, melhore leituras e identifique gargalos em warehouse.",
      "Reduce small files, improve reads, and identify warehouse bottlenecks.",
      "Reduzca archivos pequeños, mejore lecturas e identifique cuellos de botella en warehouse.",
      "Réduisez les petits fichiers, améliorez les lectures et identifiez les goulots du warehouse.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/data-engineering/delta-optimization-and-v-order",
    videoUrl: examPrepVideo,
    practiceCategory: "Monitorar e Otimizar Soluções",
  },
  {
    objective: l(
      "Use métricas de capacidade, Query Insights e alertas para diagnosticar uma solução.",
      "Use capacity metrics, Query Insights, and alerts to diagnose a solution.",
      "Use métricas de capacidad, Query Insights y alertas para diagnosticar una solución.",
      "Utilisez les métriques de capacité, Query Insights et les alertes pour diagnostiquer une solution.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/data-warehouse/query-insights",
    videoUrl: examPrepVideo,
    practiceCategory: "Monitorar e Otimizar Soluções",
  },
  {
    objective: l(
      "Resolva um cenário completo conectando requisitos de segurança, ingestão e otimização.",
      "Solve a complete scenario connecting security, ingestion, and optimization requirements.",
      "Resuelva un escenario completo conectando requisitos de seguridad, ingesta y optimización.",
      "Résolvez un scénario complet reliant les exigences de sécurité, d’ingestion et d’optimisation.",
    ),
    learnUrl:
      "https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-700",
    videoUrl: acceleratedVideo,
    practiceCategory: CASE_STUDY_FILTER,
  },
  {
    objective: l(
      "Simule a pressão de tempo, navegação e revisão de uma prova completa.",
      "Simulate the time pressure, navigation, and review of a full exam.",
      "Simule la presión del tiempo, la navegación y la revisión de un examen completo.",
      "Simulez la pression du temps, la navigation et la révision d’un examen complet.",
    ),
    learnUrl: "https://learn.microsoft.com/credentials/certifications/exams/dp-700/",
    videoUrl: examPrepVideo,
    practiceCategory: null,
  },
  {
    objective: l(
      "Revise erros por domínio, refaça os assuntos fracos e defina os próximos passos.",
      "Review errors by domain, revisit weak topics, and define your next steps.",
      "Revise errores por dominio, repase los temas débiles y defina los próximos pasos.",
      "Révisez les erreurs par domaine, reprenez les sujets faibles et définissez les prochaines étapes.",
    ),
    learnUrl:
      "https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-700",
    videoUrl: examPrepVideo,
    practiceCategory: null,
  },
] as const;

const dp600Playlist = "https://www.youtube.com/playlist?list=PLcwrIWK7WBcRiRqPAvdAKlhrXd0oV19nl";
const dp600ExamVideo = "https://www.youtube.com/watch?v=t_bykXb5FwE";

const dp600Topics = [
  l(
    "Visão da prova e diagnóstico DP-600",
    "DP-600 exam overview and diagnostic",
    "Visión del examen y diagnóstico DP-600",
    "Vue de l’examen et diagnostic DP-600",
  ),
  l(
    "Segurança, governança e funções",
    "Security, governance, and roles",
    "Seguridad, gobernanza y roles",
    "Sécurité, gouvernance et rôles",
  ),
  l(
    "Ciclo de vida, Git e implantação",
    "Lifecycle, Git, and deployment",
    "Ciclo de vida, Git e implementación",
    "Cycle de vie, Git et déploiement",
  ),
  l(
    "Lakehouse, warehouse e obtenção de dados",
    "Lakehouse, warehouse, and data acquisition",
    "Lakehouse, warehouse y obtención de datos",
    "Lakehouse, warehouse et acquisition de données",
  ),
  l(
    "Transformação com Power Query, SQL e Spark",
    "Transformation with Power Query, SQL, and Spark",
    "Transformación con Power Query, SQL y Spark",
    "Transformation avec Power Query, SQL et Spark",
  ),
  l(
    "Consulta e análise com SQL, KQL e DAX",
    "Query and analysis with SQL, KQL, and DAX",
    "Consulta y análisis con SQL, KQL y DAX",
    "Requête et analyse avec SQL, KQL et DAX",
  ),
  l(
    "Modelagem dimensional e esquema estrela",
    "Dimensional modeling and star schema",
    "Modelado dimensional y esquema estrella",
    "Modélisation dimensionnelle et schéma en étoile",
  ),
  l(
    "Relacionamentos e modelos semânticos",
    "Relationships and semantic models",
    "Relaciones y modelos semánticos",
    "Relations et modèles sémantiques",
  ),
  l(
    "Direct Lake e modos de armazenamento",
    "Direct Lake and storage modes",
    "Direct Lake y modos de almacenamiento",
    "Direct Lake et modes de stockage",
  ),
  l(
    "Medidas DAX e grupos de cálculo",
    "DAX measures and calculation groups",
    "Medidas DAX y grupos de cálculo",
    "Mesures DAX et groupes de calcul",
  ),
  l(
    "RLS, OLS e segurança do modelo",
    "RLS, OLS, and model security",
    "RLS, OLS y seguridad del modelo",
    "RLS, OLS et sécurité du modèle",
  ),
  l(
    "Otimização de modelos semânticos",
    "Semantic model optimization",
    "Optimización de modelos semánticos",
    "Optimisation des modèles sémantiques",
  ),
  l("Estudo de caso DP-600", "DP-600 case study", "Caso práctico DP-600", "Étude de cas DP-600"),
  l(
    "Simulado completo DP-600",
    "Full DP-600 mock exam",
    "Simulacro completo DP-600",
    "Examen blanc complet DP-600",
  ),
  l(
    "Revisão de erros e reforço final",
    "Error review and final reinforcement",
    "Revisión de errores y refuerzo final",
    "Révision des erreurs et renforcement final",
  ),
] as const;

const dp600TopicResources = [
  {
    objective: l(
      "Conheça os domínios atuais da prova e descubra quais assuntos precisam de mais atenção.",
      "Learn the current exam domains and discover which topics need more attention.",
      "Conozca los dominios actuales del examen y descubra qué temas necesitan más atención.",
      "Découvrez les domaines actuels de l’examen et les sujets qui demandent plus d’attention.",
    ),
    learnUrl: "https://learn.microsoft.com/credentials/certifications/exams/dp-600/",
    videoUrl: dp600ExamVideo,
    practiceCategory: null,
  },
  {
    objective: l(
      "Revise funções de workspace, rótulos de sensibilidade, auditoria e governança de ativos.",
      "Review workspace roles, sensitivity labels, auditing, and asset governance.",
      "Revise roles del área, etiquetas de confidencialidad, auditoría y gobernanza de activos.",
      "Révisez les rôles d’espace, les étiquettes de confidentialité, l’audit et la gouvernance.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/security/security-overview",
    videoUrl: dp600Playlist,
    practiceCategory: "Segurança e Governança",
  },
  {
    objective: l(
      "Entenda versionamento, integração Git, pipelines de implantação e regras entre ambientes.",
      "Understand versioning, Git integration, deployment pipelines, and environment rules.",
      "Comprenda el versionado, la integración Git, las canalizaciones y las reglas entre entornos.",
      "Comprenez le versionnement, l’intégration Git, les pipelines et les règles entre environnements.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/cicd/",
    videoUrl: dp600Playlist,
    practiceCategory: "Ciclo de Vida",
  },
  {
    objective: l(
      "Compare os armazenamentos analíticos e escolha a melhor forma de carregar os dados.",
      "Compare analytical stores and choose the best way to load data.",
      "Compare los almacenes analíticos y elija la mejor forma de cargar los datos.",
      "Comparez les magasins analytiques et choisissez la meilleure méthode de chargement.",
    ),
    learnUrl: "https://learn.microsoft.com/training/paths/explore-analytics-data-stores/",
    videoUrl: dp600Playlist,
    practiceCategory: "Obter Dados",
  },
  {
    objective: l(
      "Aplique transformações, qualidade de dados e padrões de carga usando as ferramentas do Fabric.",
      "Apply transformations, data quality, and loading patterns with Fabric tools.",
      "Aplique transformaciones, calidad de datos y patrones de carga con las herramientas de Fabric.",
      "Appliquez les transformations, la qualité des données et les modèles de chargement Fabric.",
    ),
    learnUrl: "https://learn.microsoft.com/training/paths/design-transform-analytics-data-fabric/",
    videoUrl: dp600Playlist,
    practiceCategory: "Transformar Dados",
  },
  {
    objective: l(
      "Escolha a linguagem apropriada e resolva consultas analíticas com SQL, KQL e DAX.",
      "Choose the appropriate language and solve analytical queries with SQL, KQL, and DAX.",
      "Elija el lenguaje adecuado y resuelva consultas analíticas con SQL, KQL y DAX.",
      "Choisissez le langage approprié et résolvez les requêtes avec SQL, KQL et DAX.",
    ),
    learnUrl: "https://learn.microsoft.com/training/courses/dp-600t00/",
    videoUrl: dp600Playlist,
    practiceCategory: "Consultar e Analisar",
  },
  {
    objective: l(
      "Modele fatos e dimensões, defina granularidade e reduza ambiguidades no modelo.",
      "Model facts and dimensions, define grain, and reduce ambiguity in the model.",
      "Modele hechos y dimensiones, defina granularidad y reduzca ambigüedad en el modelo.",
      "Modélisez faits et dimensions, définissez la granularité et réduisez les ambiguïtés.",
    ),
    learnUrl: "https://learn.microsoft.com/power-bi/guidance/star-schema",
    videoUrl: dp600Playlist,
    practiceCategory: "Projetar Modelos Semânticos",
  },
  {
    objective: l(
      "Configure relacionamentos, hierarquias, tabelas de datas e propriedades do modelo.",
      "Configure relationships, hierarchies, date tables, and model properties.",
      "Configure relaciones, jerarquías, tablas de fechas y propiedades del modelo.",
      "Configurez les relations, hiérarchies, tables de dates et propriétés du modèle.",
    ),
    learnUrl: "https://learn.microsoft.com/training/paths/design-manage-semantic-models/",
    videoUrl: dp600Playlist,
    practiceCategory: "Projetar Modelos Semânticos",
  },
  {
    objective: l(
      "Entenda Direct Lake, Import, DirectQuery e como cada modo afeta desempenho e atualização.",
      "Understand Direct Lake, Import, DirectQuery, and how each mode affects performance and refresh.",
      "Comprenda Direct Lake, Import, DirectQuery y cómo afectan el rendimiento y la actualización.",
      "Comprenez Direct Lake, Import, DirectQuery et leur impact sur les performances et l’actualisation.",
    ),
    learnUrl: "https://learn.microsoft.com/fabric/fundamentals/direct-lake-overview",
    videoUrl: dp600Playlist,
    practiceCategory: "Projetar Modelos Semânticos",
  },
  {
    objective: l(
      "Crie medidas eficientes, controle contexto de filtro e reutilize lógica com grupos de cálculo.",
      "Create efficient measures, control filter context, and reuse logic with calculation groups.",
      "Cree medidas eficientes, controle el contexto de filtro y reutilice lógica con grupos de cálculo.",
      "Créez des mesures efficaces, contrôlez le contexte de filtre et réutilisez la logique.",
    ),
    learnUrl: "https://learn.microsoft.com/power-bi/transform-model/calculation-groups",
    videoUrl: dp600Playlist,
    practiceCategory: "Projetar Modelos Semânticos",
  },
  {
    objective: l(
      "Proteja linhas, objetos e dados sensíveis sem comprometer a experiência do consumidor.",
      "Protect rows, objects, and sensitive data without compromising the consumer experience.",
      "Proteja filas, objetos y datos confidenciales sin comprometer la experiencia del consumidor.",
      "Protégez lignes, objets et données sensibles sans compromettre l’expérience utilisateur.",
    ),
    learnUrl: "https://learn.microsoft.com/power-bi/enterprise/service-admin-rls",
    videoUrl: dp600Playlist,
    practiceCategory: "Segurança e Governança",
  },
  {
    objective: l(
      "Reduza cardinalidade, identifique consultas lentas e aplique atualização incremental.",
      "Reduce cardinality, identify slow queries, and apply incremental refresh.",
      "Reduzca cardinalidad, identifique consultas lentas y aplique actualización incremental.",
      "Réduisez la cardinalité, identifiez les requêtes lentes et appliquez l’actualisation incrémentielle.",
    ),
    learnUrl: "https://learn.microsoft.com/power-bi/guidance/power-bi-optimization",
    videoUrl: dp600Playlist,
    practiceCategory: "Otimizar Modelos Semânticos",
  },
  {
    objective: l(
      "Conecte requisitos de negócio, preparação de dados, segurança e modelagem em um único cenário.",
      "Connect business requirements, data preparation, security, and modeling in one scenario.",
      "Conecte requisitos de negocio, preparación de datos, seguridad y modelado en un escenario.",
      "Reliez exigences métier, préparation des données, sécurité et modélisation dans un scénario.",
    ),
    learnUrl:
      "https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-600",
    videoUrl: dp600ExamVideo,
    practiceCategory: CASE_STUDY_FILTER,
  },
  {
    objective: l(
      "Treine navegação, controle de tempo e revisão com questões de todos os domínios.",
      "Practice navigation, time management, and review with questions from every domain.",
      "Practique navegación, control del tiempo y revisión con preguntas de todos los dominios.",
      "Pratiquez la navigation, la gestion du temps et la révision avec tous les domaines.",
    ),
    learnUrl: "https://learn.microsoft.com/credentials/certifications/exams/dp-600/",
    videoUrl: dp600ExamVideo,
    practiceCategory: null,
  },
  {
    objective: l(
      "Use o diagnóstico para revisar categorias fracas e consolidar os pontos de maior peso.",
      "Use the diagnostic to review weak categories and consolidate the highest-impact topics.",
      "Use el diagnóstico para revisar categorías débiles y consolidar los temas de mayor impacto.",
      "Utilisez le diagnostic pour revoir les catégories faibles et consolider les sujets prioritaires.",
    ),
    learnUrl:
      "https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-600",
    videoUrl: dp600ExamVideo,
    practiceCategory: null,
  },
] as const;

const glossary = [
  [
    "OneLake",
    l(
      "Camada lógica única de data lake do Fabric.",
      "Fabric's unified logical data lake layer.",
      "Capa lógica unificada de data lake de Fabric.",
      "Couche logique unifiée de data lake de Fabric.",
    ),
  ],
  [
    "Workspace identity",
    l(
      "Identidade gerenciada usada pelo workspace para acessar recursos.",
      "Managed identity used by a workspace to access resources.",
      "Identidad administrada usada por el área para acceder a recursos.",
      "Identité gérée utilisée par l’espace pour accéder aux ressources.",
    ),
  ],
  [
    "Shortcut",
    l(
      "Referência virtual a dados sem cópia física.",
      "Virtual reference to data without physical copying.",
      "Referencia virtual a datos sin copia física.",
      "Référence virtuelle aux données sans copie physique.",
    ),
  ],
  [
    "V-Order",
    l(
      "Otimização de gravação Parquet para leitura analítica no Fabric.",
      "Parquet write optimization for analytical reads in Fabric.",
      "Optimización de escritura Parquet para lecturas analíticas.",
      "Optimisation d’écriture Parquet pour les lectures analytiques.",
    ),
  ],
  [
    "Watermark",
    l(
      "Limite temporal usado para controlar estado e eventos atrasados em streaming.",
      "Time threshold used to control state and late events in streaming.",
      "Umbral temporal para controlar estado y eventos tardíos.",
      "Seuil temporel pour contrôler l’état et les événements tardifs.",
    ),
  ],
  [
    "Eventhouse",
    l(
      "Item otimizado para ingestão e análise de dados em tempo real com KQL.",
      "Item optimized for real-time ingestion and analytics with KQL.",
      "Elemento optimizado para ingesta y análisis en tiempo real con KQL.",
      "Élément optimisé pour l’ingestion et l’analyse en temps réel avec KQL.",
    ),
  ],
  [
    "Medallion",
    l(
      "Organização dos dados em camadas Bronze, Silver e Gold.",
      "Data organization into Bronze, Silver, and Gold layers.",
      "Organización de datos en capas Bronce, Plata y Oro.",
      "Organisation des données en couches Bronze, Argent et Or.",
    ),
  ],
] as const;

function getTrainingUrl(certification: CertificationCode, category: string | null) {
  const categoryParam = category ? `&category=${encodeURIComponent(category)}` : "";
  return `/training?certification=${certification}&autostart=1${categoryParam}`;
}

export default function StudyPlan() {
  const { language, setLanguage, allQuestions, answers } = useQuiz();
  const { user } = useAuth();
  const [planCertification, setPlanCertification] = useState<CertificationCode>("DP-600");
  const [duration, setDuration] = useState<15 | 30>(15);
  const storageKey = `mock-fabric-certification-plan-v3:${user?.id ?? "local"}`;
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) ?? "[]") as string[];
    } catch {
      return [];
    }
  });
  const [query, setQuery] = useState("");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completed));
  }, [completed, storageKey]);

  const certificationCounts = useMemo(
    () => ({
      "DP-600": allQuestions.filter((question) => getQuestionCertification(question) === "DP-600")
        .length,
      "DP-700": allQuestions.filter((question) => getQuestionCertification(question) === "DP-700")
        .length,
    }),
    [allQuestions],
  );
  const planTopics = planCertification === "DP-600" ? dp600Topics : dp700Topics;
  const planResources = planCertification === "DP-600" ? dp600TopicResources : dp700TopicResources;
  const days = useMemo(
    () =>
      duration === 15
        ? planTopics.map((title, index) => ({
            id: index + 1,
            title,
            ...planResources[index],
            practice: false,
          }))
        : planTopics.flatMap((title, index) => [
            { id: index * 2 + 1, title, ...planResources[index], practice: false },
            { id: index * 2 + 2, title, ...planResources[index], practice: true },
          ]),
    [duration, planResources, planTopics],
  );
  const progress = Math.round(
    (completed.filter((key) => key.startsWith(`${planCertification}:${duration}:`)).length /
      days.length) *
      100,
  );
  const certificationQuestions = allQuestions.filter(
    (question) => getQuestionCertification(question) === planCertification,
  );
  const readiness = readinessDomains[planCertification].map((domain) => {
    const questionIds = new Set(
      certificationQuestions
        .filter((question) => domain.categories.includes(question.category))
        .map((question) => question.id),
    );
    const domainAnswers = answers.filter((answer) => questionIds.has(answer.questionId));
    const correct = domainAnswers.filter((answer) => answer.isCorrect).length;
    return {
      id: domain.id,
      label: domain.label,
      answered: domainAnswers.length,
      score: domainAnswers.length ? Math.round((correct / domainAnswers.length) * 100) : 0,
    };
  });
  const filteredGlossary = glossary.filter(([term, description]) =>
    `${term} ${description[language]}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
  );

  const toggleDay = (key: string) =>
    setCompleted((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    );

  return (
    <div className="app-shell fabric-ambient min-h-screen pb-24 lg:pb-10">
      <HorizontalNav language={language} onLanguageChange={setLanguage} />
      <main className="container py-8 sm:py-12">
        <section className="premium-panel overflow-hidden rounded-[24px]">
          <div className="border-b border-border bg-secondary/35 p-6 sm:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <CalendarDays className="h-6 w-6" />
                </span>
                <h1 className="text-3xl font-black tracking-[-0.04em] text-foreground sm:text-5xl">
                  {copy.title[language]}
                </h1>
                <p className="mt-3 text-muted-foreground sm:text-lg">{copy.subtitle[language]}</p>
              </div>
              <div className="flex rounded-xl border border-border bg-card p-1">
                {([15, 30] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setDuration(value)}
                    className={`rounded-lg px-5 py-2 text-sm font-black transition-colors ${duration === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
                  >
                    {value} {copy.days[language]}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="p-5 sm:p-8">
            <CertificationTabs
              language={language}
              value={planCertification}
              onChange={setPlanCertification}
              counts={certificationCounts}
            />
            <div className="mb-8 mt-6 rounded-2xl border border-border bg-card p-5">
              <div className="mb-3 flex items-center justify-between gap-3 text-sm font-bold">
                <span>{copy.progress[language]}</span>
                <span className="text-primary">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2.5" />
            </div>
            <div className="mb-5">
              <h2 className="text-2xl font-black text-foreground">{copy.roadmapTitle[language]}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {copy.roadmapDescription[language]}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {days.map((day, index) => {
                const completionKey = `${planCertification}:${duration}:${day.id}`;
                const done = completed.includes(completionKey);
                return (
                  <article
                    key={day.id}
                    className={`group flex min-h-[280px] flex-col rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-md ${done ? "border-emerald-500/30 bg-emerald-500/8" : "border-border bg-card"}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-xs font-black text-primary">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-black uppercase tracking-[0.14em] text-primary">
                          {copy.days[language].slice(0, -1)} {index + 1}
                        </span>
                        <h3 className="mt-1 text-base font-black leading-snug text-foreground">
                          {day.title[language]}
                        </h3>
                        {day.practice ? (
                          <span className="mt-1 inline-block text-xs font-bold text-primary">
                            {copy.practiceReview[language]}
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {day.objective[language]}
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <a
                        href={day.learnUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-black text-foreground transition-colors hover:border-primary/30 hover:text-primary"
                      >
                        <BookOpen className="h-4 w-4" /> {copy.learn[language]}
                      </a>
                      <a
                        href={day.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-black text-foreground transition-colors hover:border-primary/30 hover:text-primary"
                      >
                        <PlayCircle className="h-4 w-4" /> {copy.watch[language]}
                      </a>
                      <a
                        href={getTrainingUrl(planCertification, day.practiceCategory)}
                        className="col-span-2 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-secondary px-3 text-xs font-black text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        <BookOpenCheck className="h-4 w-4" /> {copy.practice[language]}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleDay(completionKey)}
                      className={`mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border px-3 text-xs font-black transition-colors ${done ? "border-emerald-600 bg-emerald-600 text-white" : "border-border bg-card text-muted-foreground hover:border-emerald-500/40 hover:text-emerald-700"}`}
                      aria-pressed={done}
                    >
                      {done ? <Check className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                      {done ? copy.completed[language] : copy.markComplete[language]}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="premium-panel rounded-[22px] p-5 sm:p-7">
            <h2 className="text-2xl font-black text-foreground">{copy.readiness[language]}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {planCertification} · {copy.readinessDescription[language]}
            </p>
            <div className="mt-6 space-y-5">
              {readiness.map((item) => (
                <div key={item.id}>
                  <div className="mb-2 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-bold text-foreground">{item.label[language]}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.answered} {copy.answered[language]}
                      </p>
                    </div>
                    <span className="text-lg font-black text-primary">{item.score}%</span>
                  </div>
                  <Progress value={item.score} className="h-2" />
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild>
                <a href={getTrainingUrl(planCertification, null)}>{copy.startPractice[language]}</a>
              </Button>
              <Button variant="outline" asChild>
                <a
                  href={`https://learn.microsoft.com/credentials/certifications/resources/study-guides/${planCertification.toLowerCase()}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.officialGuide[language]} <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="premium-panel rounded-[22px] p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <BookOpenCheck className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-black text-foreground">{copy.glossary[language]}</h2>
            </div>
            <label className="mt-5 flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.search[language]}
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
            <div className="mt-4 space-y-2">
              {filteredGlossary.map(([term, description]) => (
                <details key={term} className="group rounded-xl border border-border bg-card p-4">
                  <summary className="cursor-pointer list-none font-black text-foreground">
                    {term}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description[language]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
