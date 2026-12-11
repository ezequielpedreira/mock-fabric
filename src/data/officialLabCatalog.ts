import type { Language } from "@/data/questions";
import type { CertificationCode } from "@/data/certifications";

type LocalizedText = Record<Language, string>;

export type OfficialLabCategory =
  | "onelake"
  | "lakehouse"
  | "warehouse"
  | "realTime"
  | "transformation"
  | "semanticModels"
  | "security"
  | "lifecycle";

export interface OfficialLabExercise {
  id: string;
  title: LocalizedText;
  category: OfficialLabCategory;
  duration: string;
  url: string;
}

const l = (pt: string, en: string, es: string, fr: string): LocalizedText => ({
  "pt-br": pt,
  "en-us": en,
  es,
  fr,
});

const officialExerciseUrl = (slug: string) =>
  `https://microsoftlearning.github.io/mslearn-fabric/Instructions/Labs/${slug}.html`;

export const officialLabCategoryLabels: Record<OfficialLabCategory, LocalizedText> = {
  onelake: l("OneLake", "OneLake", "OneLake", "OneLake"),
  lakehouse: l(
    "Lakehouse e Spark",
    "Lakehouse and Spark",
    "Lakehouse y Spark",
    "Lakehouse et Spark",
  ),
  warehouse: l("Data Warehouse", "Data Warehouse", "Data Warehouse", "Data Warehouse"),
  realTime: l(
    "Inteligência em tempo real",
    "Real-Time Intelligence",
    "Inteligencia en tiempo real",
    "Intelligence en temps réel",
  ),
  transformation: l(
    "Transformação de dados",
    "Data transformation",
    "Transformación de datos",
    "Transformation des données",
  ),
  semanticModels: l(
    "Modelos semânticos",
    "Semantic models",
    "Modelos semánticos",
    "Modèles sémantiques",
  ),
  security: l(
    "Segurança e governança",
    "Security and governance",
    "Seguridad y gobierno",
    "Sécurité et gouvernance",
  ),
  lifecycle: l(
    "Ciclo de vida e operações",
    "Lifecycle and operations",
    "Ciclo de vida y operaciones",
    "Cycle de vie et opérations",
  ),
};

export const officialLabCatalog: Record<CertificationCode, OfficialLabExercise[]> = {
  "DP-600": [
    {
      id: "25-discover-onelake",
      title: l(
        "Descobrir e conectar-se a dados no OneLake",
        "Discover and connect to data in OneLake",
        "Descubrir y conectarse a datos en OneLake",
        "Découvrir et se connecter aux données dans OneLake",
      ),
      category: "onelake",
      duration: "30 min",
      url: officialExerciseUrl("25-discover-onelake"),
    },
    {
      id: "01-lakehouse",
      title: l(
        "Criar um lakehouse no Microsoft Fabric",
        "Create a Microsoft Fabric lakehouse",
        "Crear un lakehouse en Microsoft Fabric",
        "Créer un lakehouse Microsoft Fabric",
      ),
      category: "lakehouse",
      duration: "30 min",
      url: officialExerciseUrl("01-lakehouse"),
    },
    {
      id: "06-data-warehouse",
      title: l(
        "Analisar dados em um data warehouse",
        "Analyze data in a data warehouse",
        "Analizar datos en un data warehouse",
        "Analyser les données dans un data warehouse",
      ),
      category: "warehouse",
      duration: "30 min",
      url: officialExerciseUrl("06-data-warehouse"),
    },
    {
      id: "07-real-time-Intelligence",
      title: l(
        "Começar com Inteligência em Tempo Real",
        "Get started with Real-Time Intelligence",
        "Introducción a Inteligencia en Tiempo Real",
        "Bien démarrer avec l’intelligence en temps réel",
      ),
      category: "realTime",
      duration: "30 min",
      url: officialExerciseUrl("07-real-time-Intelligence"),
    },
    {
      id: "26-design-dimensional-models",
      title: l(
        "Projetar e implementar um modelo dimensional",
        "Design and implement a dimensional model",
        "Diseñar e implementar un modelo dimensional",
        "Concevoir et implémenter un modèle dimensionnel",
      ),
      category: "semanticModels",
      duration: "30 min",
      url: officialExerciseUrl("26-design-dimensional-models"),
    },
    {
      id: "26b-transform-data-dataflows",
      title: l(
        "Transformar dados usando Dataflows",
        "Transform data using dataflows",
        "Transformar datos mediante dataflows",
        "Transformer les données avec les dataflows",
      ),
      category: "transformation",
      duration: "30 min",
      url: officialExerciseUrl("26b-transform-data-dataflows"),
    },
    {
      id: "26c-transform-data-notebooks",
      title: l(
        "Transformar dados com notebooks",
        "Transform data with notebooks",
        "Transformar datos con notebooks",
        "Transformer les données avec des notebooks",
      ),
      category: "transformation",
      duration: "30 min",
      url: officialExerciseUrl("26c-transform-data-notebooks"),
    },
    {
      id: "26d-transform-data-tsql",
      title: l(
        "Transformar dados com T-SQL em um warehouse",
        "Transform data with T-SQL in a Fabric warehouse",
        "Transformar datos con T-SQL en un warehouse",
        "Transformer les données avec T-SQL dans un warehouse",
      ),
      category: "transformation",
      duration: "45 min",
      url: officialExerciseUrl("26d-transform-data-tsql"),
    },
    {
      id: "14-create-dax-calculations",
      title: l(
        "Criar cálculos DAX em modelos semânticos",
        "Create DAX calculations in semantic models",
        "Crear cálculos DAX en modelos semánticos",
        "Créer des calculs DAX dans les modèles sémantiques",
      ),
      category: "semanticModels",
      duration: "45 min",
      url: officialExerciseUrl("14-create-dax-calculations"),
    },
    {
      id: "15-design-semantic-model-scale",
      title: l(
        "Projetar um modelo semântico para escala",
        "Design a semantic model for scale",
        "Diseñar un modelo semántico para escala",
        "Concevoir un modèle sémantique à grande échelle",
      ),
      category: "semanticModels",
      duration: "30 min",
      url: officialExerciseUrl("15-design-semantic-model-scale"),
    },
    {
      id: "16-optimize-semantic-model-performance",
      title: l(
        "Otimizar o desempenho de modelos semânticos",
        "Optimize semantic model performance",
        "Optimizar el rendimiento de modelos semánticos",
        "Optimiser les performances des modèles sémantiques",
      ),
      category: "semanticModels",
      duration: "30 min",
      url: officialExerciseUrl("16-optimize-semantic-model-performance"),
    },
    {
      id: "17-enforce-model-security",
      title: l(
        "Aplicar segurança em modelos semânticos",
        "Enforce semantic model security",
        "Aplicar seguridad en modelos semánticos",
        "Appliquer la sécurité aux modèles sémantiques",
      ),
      category: "security",
      duration: "30 min",
      url: officialExerciseUrl("17-enforce-model-security"),
    },
    {
      id: "21b-manage-semantic-model-lifecycle",
      title: l(
        "Gerenciar o ciclo de vida do modelo semântico",
        "Manage the semantic model lifecycle",
        "Administrar el ciclo de vida del modelo semántico",
        "Gérer le cycle de vie du modèle sémantique",
      ),
      category: "lifecycle",
      duration: "45 min",
      url: officialExerciseUrl("21b-manage-semantic-model-lifecycle"),
    },
    {
      id: "30-prepare-model-ai",
      title: l(
        "Preparar um modelo semântico para IA",
        "Prepare a semantic model for AI",
        "Preparar un modelo semántico para IA",
        "Préparer un modèle sémantique pour l’IA",
      ),
      category: "semanticModels",
      duration: "30 min",
      url: officialExerciseUrl("30-prepare-model-ai"),
    },
    {
      id: "24-build-ontology-semantic-model",
      title: l(
        "Criar uma ontologia a partir de um modelo semântico",
        "Build an ontology from a semantic model",
        "Crear una ontología desde un modelo semántico",
        "Créer une ontologie à partir d’un modèle sémantique",
      ),
      category: "semanticModels",
      duration: "45 min",
      url: officialExerciseUrl("24-build-ontology-semantic-model"),
    },
    {
      id: "19-secure-data-access",
      title: l(
        "Proteger o acesso aos dados no Microsoft Fabric",
        "Secure data access in Microsoft Fabric",
        "Proteger el acceso a datos en Microsoft Fabric",
        "Sécuriser l’accès aux données dans Microsoft Fabric",
      ),
      category: "security",
      duration: "45 min",
      url: officialExerciseUrl("19-secure-data-access"),
    },
    {
      id: "19b-govern-analytics-data",
      title: l(
        "Governar dados analíticos no Microsoft Fabric",
        "Govern analytics data in Microsoft Fabric",
        "Gobernar datos analíticos en Microsoft Fabric",
        "Gouverner les données analytiques dans Microsoft Fabric",
      ),
      category: "security",
      duration: "30 min",
      url: officialExerciseUrl("19b-govern-analytics-data"),
    },
  ],
  "DP-700": [
    {
      id: "01-lakehouse",
      title: l(
        "Criar um lakehouse no Microsoft Fabric",
        "Create a Microsoft Fabric lakehouse",
        "Crear un lakehouse en Microsoft Fabric",
        "Créer un lakehouse Microsoft Fabric",
      ),
      category: "lakehouse",
      duration: "30 min",
      url: officialExerciseUrl("01-lakehouse"),
    },
    {
      id: "02-analyze-spark",
      title: l(
        "Analisar dados com Apache Spark",
        "Analyze data with Apache Spark",
        "Analizar datos con Apache Spark",
        "Analyser les données avec Apache Spark",
      ),
      category: "lakehouse",
      duration: "45 min",
      url: officialExerciseUrl("02-analyze-spark"),
    },
    {
      id: "03-delta-lake",
      title: l(
        "Usar tabelas Delta no Apache Spark",
        "Use Delta tables in Apache Spark",
        "Usar tablas Delta en Apache Spark",
        "Utiliser des tables Delta dans Apache Spark",
      ),
      category: "lakehouse",
      duration: "45 min",
      url: officialExerciseUrl("03-delta-lake"),
    },
    {
      id: "03b-medallion-lakehouse",
      title: l(
        "Criar uma arquitetura medalhão em um lakehouse",
        "Create a medallion architecture in a lakehouse",
        "Crear una arquitectura medallón en un lakehouse",
        "Créer une architecture médaillon dans un lakehouse",
      ),
      category: "lakehouse",
      duration: "45 min",
      url: officialExerciseUrl("03b-medallion-lakehouse"),
    },
    {
      id: "05-dataflows-gen2",
      title: l(
        "Criar e usar Dataflows Gen2",
        "Create and use Dataflows Gen2",
        "Crear y usar Dataflows Gen2",
        "Créer et utiliser Dataflows Gen2",
      ),
      category: "transformation",
      duration: "30 min",
      url: officialExerciseUrl("05-dataflows-gen2"),
    },
    {
      id: "04-ingest-pipeline",
      title: l(
        "Ingerir dados com um pipeline",
        "Ingest data with a pipeline",
        "Ingerir datos con un pipeline",
        "Ingérer des données avec un pipeline",
      ),
      category: "lifecycle",
      duration: "45 min",
      url: officialExerciseUrl("04-ingest-pipeline"),
    },
    {
      id: "06-data-warehouse",
      title: l(
        "Analisar dados em um data warehouse",
        "Analyze data in a data warehouse",
        "Analizar datos en un data warehouse",
        "Analyser les données dans un data warehouse",
      ),
      category: "warehouse",
      duration: "30 min",
      url: officialExerciseUrl("06-data-warehouse"),
    },
    {
      id: "06a-data-warehouse-load",
      title: l(
        "Carregar dados em um warehouse usando T-SQL",
        "Load data into a warehouse using T-SQL",
        "Cargar datos en un warehouse mediante T-SQL",
        "Charger des données dans un warehouse avec T-SQL",
      ),
      category: "warehouse",
      duration: "30 min",
      url: officialExerciseUrl("06a-data-warehouse-load"),
    },
    {
      id: "06b-data-warehouse-query",
      title: l(
        "Consultar um data warehouse no Microsoft Fabric",
        "Query a data warehouse in Microsoft Fabric",
        "Consultar un data warehouse en Microsoft Fabric",
        "Interroger un data warehouse dans Microsoft Fabric",
      ),
      category: "warehouse",
      duration: "30 min",
      url: officialExerciseUrl("06b-data-warehouse-query"),
    },
    {
      id: "06c-monitor-data-warehouse",
      title: l(
        "Monitorar um data warehouse",
        "Monitor a data warehouse",
        "Supervisar un data warehouse",
        "Surveiller un data warehouse",
      ),
      category: "lifecycle",
      duration: "30 min",
      url: officialExerciseUrl("06c-monitor-data-warehouse"),
    },
    {
      id: "06d-secure-data-warehouse",
      title: l(
        "Proteger dados em um data warehouse",
        "Secure data in a data warehouse",
        "Proteger datos en un data warehouse",
        "Sécuriser les données dans un data warehouse",
      ),
      category: "security",
      duration: "45 min",
      url: officialExerciseUrl("06d-secure-data-warehouse"),
    },
    {
      id: "07-real-time-Intelligence",
      title: l(
        "Começar com Inteligência em Tempo Real",
        "Get started with Real-Time Intelligence",
        "Introducción a Inteligencia en Tiempo Real",
        "Bien démarrer avec l’intelligence en temps réel",
      ),
      category: "realTime",
      duration: "30 min",
      url: officialExerciseUrl("07-real-time-Intelligence"),
    },
    {
      id: "09-real-time-analytics-eventstream",
      title: l(
        "Ingerir dados em tempo real com Eventstream",
        "Ingest real-time data with Eventstream",
        "Ingerir datos en tiempo real con Eventstream",
        "Ingérer des données en temps réel avec Eventstream",
      ),
      category: "realTime",
      duration: "30 min",
      url: officialExerciseUrl("09-real-time-analytics-eventstream"),
    },
    {
      id: "12-query-data-in-kql-database",
      title: l(
        "Trabalhar com dados em um Eventhouse",
        "Work with data in a Fabric eventhouse",
        "Trabajar con datos en un Eventhouse",
        "Travailler avec les données dans un Eventhouse",
      ),
      category: "realTime",
      duration: "25 min",
      url: officialExerciseUrl("12-query-data-in-kql-database"),
    },
    {
      id: "13-real-time-dashboards",
      title: l(
        "Criar dashboards em tempo real",
        "Create real-time dashboards",
        "Crear dashboards en tiempo real",
        "Créer des tableaux de bord en temps réel",
      ),
      category: "realTime",
      duration: "25 min",
      url: officialExerciseUrl("13-real-time-dashboards"),
    },
    {
      id: "11-data-activator",
      title: l(
        "Usar o Activator no Microsoft Fabric",
        "Use Activator in Microsoft Fabric",
        "Usar Activator en Microsoft Fabric",
        "Utiliser Activator dans Microsoft Fabric",
      ),
      category: "realTime",
      duration: "30 min",
      url: officialExerciseUrl("11-data-activator"),
    },
    {
      id: "19-secure-data-access",
      title: l(
        "Proteger o acesso aos dados no Microsoft Fabric",
        "Secure data access in Microsoft Fabric",
        "Proteger el acceso a datos en Microsoft Fabric",
        "Sécuriser l’accès aux données dans Microsoft Fabric",
      ),
      category: "security",
      duration: "45 min",
      url: officialExerciseUrl("19-secure-data-access"),
    },
    {
      id: "21-implement-cicd",
      title: l(
        "Implementar pipelines de implantação",
        "Implement deployment pipelines",
        "Implementar pipelines de implementación",
        "Implémenter des pipelines de déploiement",
      ),
      category: "lifecycle",
      duration: "20 min",
      url: officialExerciseUrl("21-implement-cicd"),
    },
  ],
};
