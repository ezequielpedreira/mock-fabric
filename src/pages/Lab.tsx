import { useState } from "react";
import { useQuiz } from "@/contexts/QuizContext";
import { HorizontalNav } from "@/components/landing/HorizontalNav";

import { translations } from "@/data/translations";
import type { Language } from "@/data/questions";
import type { CertificationCode } from "@/data/certifications";
import {
  officialLabCatalog,
  officialLabCategoryLabels,
  type OfficialLabExercise,
} from "@/data/officialLabCatalog";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  Clock,
  BookOpen,
  FlaskConical,
  Database,
  Warehouse,
  Sparkles,
  Zap,
  Brain,
  GraduationCap,
  Award,
  Layers,
  Route,
  PlayCircle,
} from "lucide-react";

interface LabModule {
  title: string;
  description: string;
  duration: string;
  level: string;
  type: string;
  url: string;
  icon: React.ReactNode;
}

interface YouTubeItem {
  id: string;
  type: "playlist" | "video";
  title: string;
}

const l = (pt: string, en: string, es: string, fr: string): Record<Language, string> => ({
  "pt-br": pt,
  "en-us": en,
  es,
  fr,
});

const copy = {
  dataTrail: l(
    "Trilha oficial de Engenharia de Dados",
    "Official Data Engineering path",
    "Ruta oficial de Ingeniería de Datos",
    "Parcours officiel d’ingénierie des données",
  ),
  dataTrailDescription: l(
    "Guia, treinamento, prática e laboratórios organizados para a certificação.",
    "Guide, training, practice, and labs organized for the certification.",
    "Guía, formación, práctica y laboratorios organizados para la certificación.",
    "Guide, formation, pratique et laboratoires organisés pour la certification.",
  ),
  openPlan: l(
    "Abrir plano guiado →",
    "Open guided plan →",
    "Abrir plan guiado →",
    "Ouvrir le plan guidé →",
  ),
  introduction: l(
    "Introdução ao Microsoft Fabric",
    "Introduction to Microsoft Fabric",
    "Introducción a Microsoft Fabric",
    "Introduction à Microsoft Fabric",
  ),
  introductionDescription: l(
    "Saiba mais sobre o Microsoft Fabric, como ele funciona e identifique como usá-lo para suas necessidades de análise.",
    "Learn about Microsoft Fabric, how it works, and how to use it for your analytics needs.",
    "Conozca Microsoft Fabric, cómo funciona y cómo utilizarlo para sus necesidades de análisis.",
    "Découvrez Microsoft Fabric, son fonctionnement et son utilisation pour vos besoins analytiques.",
  ),
  explorePath: l(
    "Explore o percurso de aprendizagem completo",
    "Explore the complete learning path",
    "Explore la ruta de aprendizaje completa",
    "Explorer le parcours d’apprentissage complet",
  ),
  implement: l(
    "Implemente soluções com o Microsoft Fabric",
    "Implement solutions with Microsoft Fabric",
    "Implemente soluciones con Microsoft Fabric",
    "Mettre en œuvre des solutions avec Microsoft Fabric",
  ),
  implementDescription: l(
    "Roteiros de aprendizagem completos para implementar soluções de dados no Microsoft Fabric.",
    "Complete learning paths for implementing data solutions in Microsoft Fabric.",
    "Rutas de aprendizaje completas para implementar soluciones de datos en Microsoft Fabric.",
    "Parcours complets pour mettre en œuvre des solutions de données dans Microsoft Fabric.",
  ),
  instructorTraining: l(
    "Treinamento ministrado por instrutor",
    "Instructor-led training",
    "Formación dirigida por instructor",
    "Formation avec instructeur",
  ),
  instructorDescription: l(
    "Escolha uma configuração tradicional de treinamento em sala de aula.",
    "Choose a traditional instructor-led classroom setting.",
    "Elija una formación tradicional dirigida por un instructor.",
    "Choisissez une formation traditionnelle en classe avec un instructeur.",
  ),
  scheduleTraining: l(
    "Agendar treinamento conduzido por instrutor",
    "Schedule instructor-led training",
    "Programar formación dirigida por instructor",
    "Planifier une formation avec instructeur",
  ),
  becomeCertified: l(
    "Tornar-se certificado",
    "Become certified",
    "Obtener la certificación",
    "Obtenir la certification",
  ),
  certificationDescription: l(
    "Após concluir seu treinamento, faça uma avaliação prática para verificar se você está pronto para o exame.",
    "After completing your training, take a practice assessment to check whether you are ready for the exam.",
    "Después de completar la formación, realice una evaluación práctica para comprobar si está preparado para el examen.",
    "Après votre formation, passez une évaluation pratique pour vérifier si vous êtes prêt pour l’examen.",
  ),
  practiceAssessment: l(
    "Faça a avaliação prática",
    "Take the practice assessment",
    "Realizar la evaluación práctica",
    "Passer l’évaluation pratique",
  ),
  playlistDescription: l(
    "Vídeos e playlists do YouTube para complementar seus estudos.",
    "YouTube videos and playlists to complement your studies.",
    "Vídeos y listas de reproducción de YouTube para complementar sus estudios.",
    "Vidéos et playlists YouTube pour compléter vos études.",
  ),
  officialLabs: l(
    "Laboratórios oficiais por certificação",
    "Official labs by certification",
    "Laboratorios oficiales por certificación",
    "Laboratoires officiels par certification",
  ),
  officialLabsDescription: l(
    "Exercícios interativos mantidos pela Microsoft e organizados conforme a trilha de cada prova.",
    "Interactive exercises maintained by Microsoft and organized for each exam path.",
    "Ejercicios interactivos mantenidos por Microsoft y organizados para cada examen.",
    "Exercices interactifs maintenus par Microsoft et organisés pour chaque examen.",
  ),
  exerciseCount: l(
    "exercícios oficiais",
    "official exercises",
    "ejercicios oficiales",
    "exercices officiels",
  ),
  openExercise: l(
    "Abrir exercício oficial",
    "Open official exercise",
    "Abrir ejercicio oficial",
    "Ouvrir l’exercice officiel",
  ),
  viewCompleteCatalog: l(
    "Ver catálogo completo da Microsoft",
    "View the complete Microsoft catalog",
    "Ver el catálogo completo de Microsoft",
    "Voir le catalogue complet de Microsoft",
  ),
  openYouTube: l("Abrir no YouTube", "Open on YouTube", "Abrir en YouTube", "Ouvrir sur YouTube"),
};

const moduleTranslations: Record<string, Record<Language, string>> = {
  Iniciante: l("Iniciante", "Beginner", "Principiante", "Débutant"),
  Intermediário: l("Intermediário", "Intermediate", "Intermedio", "Intermédiaire"),
  Avançado: l("Avançado", "Advanced", "Avanzado", "Avancé"),
  Módulo: l("Módulo", "Module", "Módulo", "Module"),
  "Roteiro de aprendizagem": l(
    "Roteiro de aprendizagem",
    "Learning path",
    "Ruta de aprendizaje",
    "Parcours d’apprentissage",
  ),
  Curso: l("Curso", "Course", "Curso", "Cours"),
  Certificação: l("Certificação", "Certification", "Certificación", "Certification"),
  "Guia oficial": l("Guia oficial", "Official guide", "Guía oficial", "Guide officiel"),
  Treinamento: l("Treinamento", "Training", "Formación", "Formation"),
  Laboratório: l("Laboratório", "Lab", "Laboratorio", "Laboratoire"),
  Prática: l("Prática", "Practice", "Práctica", "Pratique"),
  Simulação: l("Simulação", "Simulation", "Simulación", "Simulation"),
  Atualizado: l("Atualizado", "Updated", "Actualizado", "Mis à jour"),
  Autoavaliação: l("Autoavaliação", "Self-assessment", "Autoevaluación", "Auto-évaluation"),
  Demonstração: l("Demonstração", "Demo", "Demostración", "Démonstration"),
  "Introdução à análise de ponta a ponta usando o Microsoft Fabric": l(
    "Introdução à análise de ponta a ponta usando o Microsoft Fabric",
    "Introduction to end-to-end analytics using Microsoft Fabric",
    "Introducción al análisis integral con Microsoft Fabric",
    "Introduction à l’analytique de bout en bout avec Microsoft Fabric",
  ),
  "Descubra como o Microsoft Fabric pode atender às necessidades de análise da sua empresa em uma só plataforma.":
    l(
      "Descubra como o Microsoft Fabric pode atender às necessidades de análise da sua empresa em uma só plataforma.",
      "Discover how Microsoft Fabric can meet your organization’s analytics needs on a single platform.",
      "Descubra cómo Microsoft Fabric puede satisfacer las necesidades de análisis de su empresa en una sola plataforma.",
      "Découvrez comment Microsoft Fabric répond aux besoins analytiques de votre entreprise sur une seule plateforme.",
    ),
  "Introdução aos lakehouses no Microsoft Fabric": l(
    "Introdução aos lakehouses no Microsoft Fabric",
    "Introduction to lakehouses in Microsoft Fabric",
    "Introducción a los lakehouses en Microsoft Fabric",
    "Introduction aux lakehouses dans Microsoft Fabric",
  ),
  "Lakehouses combinam a flexibilidade do data lake com a análise do data warehouse. O Fabric oferece uma solução lakehouse para análise abrangente.":
    l(
      "Lakehouses combinam a flexibilidade do data lake com a análise do data warehouse. O Fabric oferece uma solução lakehouse para análise abrangente.",
      "Lakehouses combine data lake flexibility with data warehouse analytics. Fabric provides a lakehouse solution for comprehensive analytics.",
      "Los lakehouses combinan la flexibilidad del data lake con el análisis del data warehouse. Fabric ofrece una solución integral de lakehouse.",
      "Les lakehouses associent la flexibilité du data lake à l’analytique du data warehouse. Fabric offre une solution lakehouse complète.",
    ),
  "Introdução aos data warehouses no Microsoft Fabric": l(
    "Introdução aos data warehouses no Microsoft Fabric",
    "Introduction to data warehouses in Microsoft Fabric",
    "Introducción a los data warehouses en Microsoft Fabric",
    "Introduction aux data warehouses dans Microsoft Fabric",
  ),
  "Data warehouses são repositórios analíticos baseados em esquema relacional para consultas SQL. O Fabric permite criar um data warehouse relacional no seu workspace.":
    l(
      "Data warehouses são repositórios analíticos baseados em esquema relacional para consultas SQL. O Fabric permite criar um data warehouse relacional no seu workspace.",
      "Data warehouses are relational-schema analytical stores for SQL queries. Fabric lets you create a relational data warehouse in your workspace.",
      "Los data warehouses son almacenes analíticos con esquema relacional para consultas SQL. Fabric permite crear uno en su área de trabajo.",
      "Les data warehouses sont des magasins analytiques relationnels pour les requêtes SQL. Fabric permet d’en créer un dans votre espace de travail.",
    ),
  "Implementar um Lakehouse com o Microsoft Fabric": l(
    "Implementar um Lakehouse com o Microsoft Fabric",
    "Implement a Lakehouse with Microsoft Fabric",
    "Implementar un Lakehouse con Microsoft Fabric",
    "Implémenter un Lakehouse avec Microsoft Fabric",
  ),
  "Aprenda a implementar e gerenciar um lakehouse completo, incluindo ingestão de dados, transformação com Spark e orquestração com pipelines.":
    l(
      "Aprenda a implementar e gerenciar um lakehouse completo, incluindo ingestão de dados, transformação com Spark e orquestração com pipelines.",
      "Learn to implement and manage a complete lakehouse, including data ingestion, Spark transformation, and pipeline orchestration.",
      "Aprenda a implementar y administrar un lakehouse completo, incluida la ingesta, la transformación con Spark y la orquestación con canalizaciones.",
      "Apprenez à mettre en œuvre et gérer un lakehouse complet : ingestion, transformation Spark et orchestration par pipelines.",
    ),
  "Implementar um data warehouse com o Microsoft Fabric": l(
    "Implementar um data warehouse com o Microsoft Fabric",
    "Implement a data warehouse with Microsoft Fabric",
    "Implementar un data warehouse con Microsoft Fabric",
    "Implémenter un data warehouse avec Microsoft Fabric",
  ),
  "Aprenda a modelar, carregar e consultar dados em um data warehouse do Fabric usando T-SQL e pipelines de dados.":
    l(
      "Aprenda a modelar, carregar e consultar dados em um data warehouse do Fabric usando T-SQL e pipelines de dados.",
      "Learn to model, load, and query data in a Fabric data warehouse using T-SQL and data pipelines.",
      "Aprenda a modelar, cargar y consultar datos en un data warehouse de Fabric mediante T-SQL y canalizaciones.",
      "Apprenez à modéliser, charger et interroger un data warehouse Fabric avec T-SQL et des pipelines.",
    ),
  "Implementar uma solução de ciência de dados e aprendizado de máquina para IA no Microsoft Fabric":
    l(
      "Implementar uma solução de ciência de dados e aprendizado de máquina para IA no Microsoft Fabric",
      "Implement a data science and machine learning solution for AI in Microsoft Fabric",
      "Implementar una solución de ciencia de datos y aprendizaje automático para IA en Microsoft Fabric",
      "Implémenter une solution de science des données et de machine learning pour l’IA dans Microsoft Fabric",
    ),
  "Explore como usar ciência de dados e machine learning no Fabric para criar modelos preditivos e soluções de IA.":
    l(
      "Explore como usar ciência de dados e machine learning no Fabric para criar modelos preditivos e soluções de IA.",
      "Explore data science and machine learning in Fabric to build predictive models and AI solutions.",
      "Explore la ciencia de datos y el aprendizaje automático en Fabric para crear modelos predictivos y soluciones de IA.",
      "Explorez la science des données et le machine learning dans Fabric pour créer des modèles prédictifs et des solutions d’IA.",
    ),
  "Implemente inteligência em tempo real com Microsoft Fabric": l(
    "Implemente inteligência em tempo real com Microsoft Fabric",
    "Implement real-time intelligence with Microsoft Fabric",
    "Implemente inteligencia en tiempo real con Microsoft Fabric",
    "Implémenter l’intelligence en temps réel avec Microsoft Fabric",
  ),
  "Aprenda a ingerir, processar e visualizar dados em tempo real usando Real-Time Intelligence no Microsoft Fabric.":
    l(
      "Aprenda a ingerir, processar e visualizar dados em tempo real usando Real-Time Intelligence no Microsoft Fabric.",
      "Learn to ingest, process, and visualize real-time data using Real-Time Intelligence in Microsoft Fabric.",
      "Aprenda a ingerir, procesar y visualizar datos en tiempo real con Real-Time Intelligence en Microsoft Fabric.",
      "Apprenez à ingérer, traiter et visualiser des données en temps réel avec Real-Time Intelligence dans Microsoft Fabric.",
    ),
  "Engenheiro de Análise do Microsoft Fabric": l(
    "Engenheiro de Análise do Microsoft Fabric",
    "Microsoft Fabric Analytics Engineer",
    "Ingeniero de análisis de Microsoft Fabric",
    "Ingénieur analytique Microsoft Fabric",
  ),
  "Curso oficial DP-600T00 ministrado por instrutor. Aprenda no seu próprio ritmo com treinamento em sala de aula.":
    l(
      "Curso oficial DP-600T00 ministrado por instrutor. Aprenda no seu próprio ritmo com treinamento em sala de aula.",
      "Official instructor-led DP-600T00 course. Learn at your own pace in a classroom setting.",
      "Curso oficial DP-600T00 dirigido por instructor. Aprenda a su ritmo en un entorno de aula.",
      "Cours officiel DP-600T00 avec instructeur. Apprenez à votre rythme en salle de classe.",
    ),
  "Engenheiro Associado de Análise em Fabric Certificado pela Microsoft": l(
    "Engenheiro Associado de Análise em Fabric Certificado pela Microsoft",
    "Microsoft Certified: Fabric Analytics Engineer Associate",
    "Microsoft Certified: Fabric Analytics Engineer Associate",
    "Microsoft Certified : Fabric Analytics Engineer Associate",
  ),
  "Após concluir seu treinamento, faça uma avaliação prática para ver se você está pronto para o exame de credenciamento.":
    l(
      "Após concluir seu treinamento, faça uma avaliação prática para ver se você está pronto para o exame de credenciamento.",
      "After completing your training, take a practice assessment to see whether you are ready for the certification exam.",
      "Después de completar la formación, realice una evaluación práctica para comprobar si está preparado para el examen.",
      "Après votre formation, passez une évaluation pratique pour vérifier si vous êtes prêt pour l’examen.",
    ),
  "Guia oficial de estudos DP-700": l(
    "Guia oficial de estudos DP-700",
    "Official DP-700 study guide",
    "Guía oficial de estudio DP-700",
    "Guide d’étude officiel DP-700",
  ),
  "Objetivos atuais, pesos dos três domínios e habilidades avaliadas na prova de Engenheiro de Dados do Fabric.":
    l(
      "Objetivos atuais, pesos dos três domínios e habilidades avaliadas na prova de Engenheiro de Dados do Fabric.",
      "Current objectives, weights for the three domains, and skills measured in the Fabric Data Engineer exam.",
      "Objetivos actuales, pesos de los tres dominios y aptitudes evaluadas en el examen Fabric Data Engineer.",
      "Objectifs actuels, pondération des trois domaines et compétences évaluées à l’examen Fabric Data Engineer.",
    ),
  "Certificação Fabric Data Engineer Associate": l(
    "Certificação Fabric Data Engineer Associate",
    "Fabric Data Engineer Associate certification",
    "Certificación Fabric Data Engineer Associate",
    "Certification Fabric Data Engineer Associate",
  ),
  "Página oficial da credencial com detalhes da prova, renovação, preparação e agendamento.": l(
    "Página oficial da credencial com detalhes da prova, renovação, preparação e agendamento.",
    "Official credential page with exam, renewal, preparation, and scheduling details.",
    "Página oficial de la credencial con detalles del examen, renovación, preparación y programación.",
    "Page officielle de la certification avec les détails de l’examen, du renouvellement, de la préparation et de la planification.",
  ),
  "Curso oficial DP-700T00": l(
    "Curso oficial DP-700T00",
    "Official DP-700T00 course",
    "Curso oficial DP-700T00",
    "Cours officiel DP-700T00",
  ),
  "Treinamento oficial para implementar soluções de engenharia de dados usando Microsoft Fabric.":
    l(
      "Treinamento oficial para implementar soluções de engenharia de dados usando Microsoft Fabric.",
      "Official training for implementing data engineering solutions using Microsoft Fabric.",
      "Formación oficial para implementar soluciones de ingeniería de datos con Microsoft Fabric.",
      "Formation officielle pour mettre en œuvre des solutions d’ingénierie des données avec Microsoft Fabric.",
    ),
  "Laboratórios MicrosoftLearning": l(
    "Laboratórios MicrosoftLearning",
    "MicrosoftLearning labs",
    "Laboratorios MicrosoftLearning",
    "Laboratoires MicrosoftLearning",
  ),
  "Exercícios práticos mantidos pela Microsoft para lakehouse, pipelines, Spark, warehouse e Real-Time Intelligence.":
    l(
      "Exercícios práticos mantidos pela Microsoft para lakehouse, pipelines, Spark, warehouse e Real-Time Intelligence.",
      "Microsoft-maintained hands-on exercises for lakehouse, pipelines, Spark, warehouse, and Real-Time Intelligence.",
      "Ejercicios prácticos mantenidos por Microsoft para lakehouse, canalizaciones, Spark, warehouse y Real-Time Intelligence.",
      "Exercices pratiques maintenus par Microsoft pour lakehouse, pipelines, Spark, warehouse et Real-Time Intelligence.",
    ),
  "Avaliações práticas Microsoft": l(
    "Avaliações práticas Microsoft",
    "Microsoft practice assessments",
    "Evaluaciones prácticas de Microsoft",
    "Évaluations pratiques Microsoft",
  ),
  "Entenda como usar avaliações oficiais para identificar lacunas antes de realizar o exame.": l(
    "Entenda como usar avaliações oficiais para identificar lacunas antes de realizar o exame.",
    "Learn how to use official assessments to identify gaps before taking the exam.",
    "Aprenda a utilizar las evaluaciones oficiales para identificar carencias antes del examen.",
    "Découvrez comment utiliser les évaluations officielles pour identifier vos lacunes avant l’examen.",
  ),
  "Sandbox da experiência de prova": l(
    "Sandbox da experiência de prova",
    "Exam experience sandbox",
    "Sandbox de experiencia del examen",
    "Bac à sable de l’expérience d’examen",
  ),
  "Conheça a interface, navegação, revisão e tipos de interação usados nos exames Microsoft.": l(
    "Conheça a interface, navegação, revisão e tipos de interação usados nos exames Microsoft.",
    "Explore the interface, navigation, review flow, and interaction types used in Microsoft exams.",
    "Conozca la interfaz, la navegación, la revisión y los tipos de interacción utilizados en los exámenes de Microsoft.",
    "Découvrez l’interface, la navigation, la révision et les types d’interaction utilisés dans les examens Microsoft.",
  ),
};

function translateLabText(value: string, language: Language) {
  return moduleTranslations[value]?.[language] ?? value;
}

function levelBadgeClass(level: string): string {
  const normalized = level.toLowerCase();
  if (normalized.includes("inicia") || normalized.includes("begin")) {
    return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  }
  if (normalized.includes("interm")) {
    return "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30";
  }
  if (normalized.includes("avan") || normalized.includes("adv")) {
    return "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30";
  }
  return "bg-primary/10 text-primary border-primary/20";
}

function LevelBadge({ level, language }: { level: string; language: Language }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-semibold shadow-sm transition-colors",
        levelBadgeClass(level),
      )}
    >
      <BookOpen className="h-3.5 w-3.5" />
      {translateLabText(level, language)}
    </span>
  );
}

const introModules: LabModule[] = [
  {
    title: "Introdução à análise de ponta a ponta usando o Microsoft Fabric",
    description:
      "Descubra como o Microsoft Fabric pode atender às necessidades de análise da sua empresa em uma só plataforma.",
    duration: "20 min",
    level: "Iniciante",
    type: "Módulo",
    url: "https://learn.microsoft.com/training/modules/introduction-end-analytics-use-microsoft-fabric/",
    icon: <Layers className="h-5 w-5" />,
  },
  {
    title: "Introdução aos lakehouses no Microsoft Fabric",
    description:
      "Lakehouses combinam a flexibilidade do data lake com a análise do data warehouse. O Fabric oferece uma solução lakehouse para análise abrangente.",
    duration: "59 min",
    level: "Intermediário",
    type: "Módulo",
    url: "https://learn.microsoft.com/training/modules/get-started-lakehouses/",
    icon: <Database className="h-5 w-5" />,
  },
  {
    title: "Introdução aos data warehouses no Microsoft Fabric",
    description:
      "Data warehouses são repositórios analíticos baseados em esquema relacional para consultas SQL. O Fabric permite criar um data warehouse relacional no seu workspace.",
    duration: "1 h 13 min",
    level: "Iniciante",
    type: "Módulo",
    url: "https://learn.microsoft.com/training/modules/get-started-data-warehouse/",
    icon: <Warehouse className="h-5 w-5" />,
  },
];

const implementModules: LabModule[] = [
  {
    title: "Implementar um Lakehouse com o Microsoft Fabric",
    description:
      "Aprenda a implementar e gerenciar um lakehouse completo, incluindo ingestão de dados, transformação com Spark e orquestração com pipelines.",
    duration: "7 h 16 min",
    level: "Intermediário",
    type: "Roteiro de aprendizagem",
    url: "https://learn.microsoft.com/training/paths/implement-lakehouse-microsoft-fabric/",
    icon: <Database className="h-5 w-5" />,
  },
  {
    title: "Implementar um data warehouse com o Microsoft Fabric",
    description:
      "Aprenda a modelar, carregar e consultar dados em um data warehouse do Fabric usando T-SQL e pipelines de dados.",
    duration: "5 h 57 min",
    level: "Iniciante",
    type: "Roteiro de aprendizagem",
    url: "https://learn.microsoft.com/training/paths/work-with-data-warehouses-using-microsoft-fabric/",
    icon: <Warehouse className="h-5 w-5" />,
  },
  {
    title:
      "Implementar uma solução de ciência de dados e aprendizado de máquina para IA no Microsoft Fabric",
    description:
      "Explore como usar ciência de dados e machine learning no Fabric para criar modelos preditivos e soluções de IA.",
    duration: "5 h 27 min",
    level: "Iniciante",
    type: "Roteiro de aprendizagem",
    url: "https://learn.microsoft.com/training/paths/implement-data-science-machine-learning-fabric/",
    icon: <Brain className="h-5 w-5" />,
  },
  {
    title: "Implemente inteligência em tempo real com Microsoft Fabric",
    description:
      "Aprenda a ingerir, processar e visualizar dados em tempo real usando Real-Time Intelligence no Microsoft Fabric.",
    duration: "5 h 31 min",
    level: "Iniciante",
    type: "Roteiro de aprendizagem",
    url: "https://learn.microsoft.com/training/paths/explore-real-time-analytics-microsoft-fabric/",
    icon: <Zap className="h-5 w-5" />,
  },
];

const instructorCourse: LabModule = {
  title: "Engenheiro de Análise do Microsoft Fabric",
  description:
    "Curso oficial DP-600T00 ministrado por instrutor. Aprenda no seu próprio ritmo com treinamento em sala de aula.",
  duration: "",
  level: "Avançado",
  type: "Curso",
  url: "https://learn.microsoft.com/training/courses/dp-600t00/",
  icon: <GraduationCap className="h-5 w-5" />,
};

const certification: LabModule = {
  title: "Engenheiro Associado de Análise em Fabric Certificado pela Microsoft",
  description:
    "Após concluir seu treinamento, faça uma avaliação prática para ver se você está pronto para o exame de credenciamento.",
  duration: "",
  level: "Intermediário",
  type: "Certificação",
  url: "https://learn.microsoft.com/credentials/certifications/fabric-analytics-engineer-associate/",
  icon: <Award className="h-5 w-5" />,
};

const dp700Resources: LabModule[] = [
  {
    title: "Guia oficial de estudos DP-700",
    description:
      "Objetivos atuais, pesos dos três domínios e habilidades avaliadas na prova de Engenheiro de Dados do Fabric.",
    duration: "Atualizado",
    level: "Intermediário",
    type: "Guia oficial",
    url: "https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-700",
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    title: "Certificação Fabric Data Engineer Associate",
    description:
      "Página oficial da credencial com detalhes da prova, renovação, preparação e agendamento.",
    duration: "100 min",
    level: "Intermediário",
    type: "Certificação",
    url: "https://learn.microsoft.com/credentials/certifications/fabric-data-engineer-associate/",
    icon: <Award className="h-5 w-5" />,
  },
  {
    title: "Curso oficial DP-700T00",
    description:
      "Treinamento oficial para implementar soluções de engenharia de dados usando Microsoft Fabric.",
    duration: "Curso",
    level: "Intermediário",
    type: "Treinamento",
    url: "https://learn.microsoft.com/training/courses/dp-700t00/",
    icon: <GraduationCap className="h-5 w-5" />,
  },
  {
    title: "Laboratórios MicrosoftLearning",
    description:
      "Exercícios práticos mantidos pela Microsoft para lakehouse, pipelines, Spark, warehouse e Real-Time Intelligence.",
    duration: "Hands-on",
    level: "Intermediário",
    type: "Laboratório",
    url: "https://github.com/MicrosoftLearning/mslearn-fabric",
    icon: <FlaskConical className="h-5 w-5" />,
  },
  {
    title: "Avaliações práticas Microsoft",
    description:
      "Entenda como usar avaliações oficiais para identificar lacunas antes de realizar o exame.",
    duration: "Autoavaliação",
    level: "Intermediário",
    type: "Prática",
    url: "https://learn.microsoft.com/credentials/certifications/practice-assessments-for-microsoft-certifications",
    icon: <Brain className="h-5 w-5" />,
  },
  {
    title: "Sandbox da experiência de prova",
    description:
      "Conheça a interface, navegação, revisão e tipos de interação usados nos exames Microsoft.",
    duration: "Demonstração",
    level: "Iniciante",
    type: "Simulação",
    url: "https://aka.ms/examdemo",
    icon: <PlayCircle className="h-5 w-5" />,
  },
];

const englishPlaylists: YouTubeItem[] = [
  {
    id: "PLcwrIWK7WBcRiRqPAvdAKlhrXd0oV19nl",
    type: "playlist",
    title: "DP-600 Microsoft Fabric - Study Playlist",
  },
  {
    id: "PL-EF1-xTPq0Q-9HSr0yy1-JT7wtIrwpdX",
    type: "playlist",
    title: "Microsoft Fabric DP-600 Preparation",
  },
  {
    id: "PLug2zSFKZmV05ZJcmHemXxyJjPVXeQ2qS",
    type: "playlist",
    title: "Microsoft Fabric Tutorial Series",
  },
  { id: "t_bykXb5FwE", type: "video", title: "DP-600 Exam Tips" },
  {
    id: "PLug2zSFKZmV2Ue5udYFeKnyf1Jj0-y5Gy",
    type: "playlist",
    title: "DP-700 Exam Preparation — Learn Microsoft Fabric with Will",
  },
  {
    id: "PLlqsZd11LpUES4AJG953GJWnqUksQf8x2",
    type: "playlist",
    title: "DP-700 Full Course — Aleksi Partanen",
  },
  {
    id: "PLPaNVDMhUXGZIQdiVnZb3_IXSNXVGCrsC",
    type: "playlist",
    title: "DP-700 Study Sessions — Microsoft Fabric Data Days",
  },
  {
    id: "NVCCMMW9DfE",
    type: "video",
    title: "DP-700 Certification Exam Prep — Microsoft Learn",
  },
];

const portuguesePlaylists: YouTubeItem[] = [
  { id: "f69ZDw0A5Sk", type: "video", title: "Microsoft Fabric em Português" },
  { id: "4t7d41RyCt4", type: "video", title: "DP-600 Dicas de Prova" },
];

function YouTubeEmbed({ item, language }: { item: YouTubeItem; language: Language }) {
  const embedUrl =
    item.type === "playlist"
      ? `https://www.youtube.com/embed/videoseries?list=${item.id}`
      : `https://www.youtube.com/embed/${item.id}`;
  return (
    <Card className="interactive-card group overflow-hidden border-border/70 bg-card/88 backdrop-blur-sm">
      <div className="aspect-video w-full overflow-hidden bg-muted">
        <iframe
          className="w-full h-full"
          src={embedUrl}
          title={item.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground leading-tight">{item.title}</h3>
          <a
            href={
              item.type === "playlist"
                ? `https://youtube.com/playlist?list=${item.id}`
                : `https://youtu.be/${item.id}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
            title={copy.openYouTube[language]}
            aria-label={`${copy.openYouTube[language]}: ${item.title}`}
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

function OfficialExerciseCard({
  exercise,
  language,
}: {
  exercise: OfficialLabExercise;
  language: Language;
}) {
  return (
    <a
      href={exercise.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-36 flex-col justify-between rounded-2xl border border-border/70 bg-card/88 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
      aria-label={`${copy.openExercise[language]}: ${exercise.title[language]}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
          <FlaskConical className="h-5 w-5" />
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
      </div>
      <div className="mt-5 space-y-2">
        <h3 className="text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          {exercise.title[language]}
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full border border-primary/10 bg-primary/5 px-2 py-1 font-semibold text-primary">
            {officialLabCategoryLabels[exercise.category][language]}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {exercise.duration}
          </span>
        </div>
      </div>
    </a>
  );
}

const LabCard = ({
  mod,
  language,
  className,
}: {
  mod: LabModule;
  language: Language;
  className?: string;
}) => (
  <a
    href={mod.url}
    target="_blank"
    rel="noopener noreferrer"
    className={cn("group block", className)}
  >
    <Card className="interactive-card h-full border-border/70 bg-card/88 backdrop-blur-sm">
      <CardContent className="p-6 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
              {mod.icon}
            </div>
            <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
              {translateLabText(mod.title, language)}
            </h3>
          </div>
          <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0 mt-1 group-hover:text-primary transition-colors" />
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 pl-[52px]">
          {translateLabText(mod.description, language)}
        </p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1 pl-[52px] flex-wrap">
          <span className="px-2 py-0.5 rounded-full bg-accent/10 border border-primary/10 font-medium">
            {translateLabText(mod.type, language)}
          </span>
          {mod.duration && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {translateLabText(mod.duration, language)}
            </span>
          )}
          <LevelBadge level={mod.level} language={language} />
        </div>
      </CardContent>
    </Card>
  </a>
);

const Lab = () => {
  const { language, setLanguage } = useQuiz();
  const t = translations[language];
  const [labCertification, setLabCertification] = useState<CertificationCode>("DP-600");
  const selectedOfficialLabs = officialLabCatalog[labCertification];

  return (
    <div className="app-shell min-h-screen fabric-ambient pb-20 lg:pb-0">
      <HorizontalNav language={language} onLanguageChange={setLanguage} />

      <section className="py-12 sm:py-16">
        <div className="container">
          <div className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/75 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur-xl">
              <FlaskConical className="h-4 w-4" />
              Microsoft Learn
            </div>
            <h1 className="text-4xl font-bold tracking-[-0.04em] text-foreground md:text-5xl">
              {t.navLab}
            </h1>
            <p className="text-muted-foreground">{t.labDescription}</p>
          </div>

          <div className="premium-panel mb-8 rounded-[20px] p-5 sm:mb-12 sm:p-7">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                    DP-700
                  </p>
                  <h2 className="text-xl font-bold text-foreground">{copy.dataTrail[language]}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {copy.dataTrailDescription[language]}
                  </p>
                </div>
              </div>
              <a href="/study-plan" className="text-sm font-black text-primary hover:underline">
                {copy.openPlan[language]}
              </a>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {dp700Resources.map((resource) => (
                <LabCard key={resource.title} mod={resource} language={language} />
              ))}
            </div>
          </div>

          <div className="premium-panel mb-8 rounded-[20px] p-5 sm:mb-12 sm:p-7">
            <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    {copy.officialLabs[language]}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    {copy.officialLabsDescription[language]}
                  </p>
                </div>
              </div>

              <div
                className="inline-flex w-full rounded-2xl border border-border/70 bg-muted/50 p-1 sm:w-auto"
                aria-label={copy.officialLabs[language]}
              >
                {(["DP-600", "DP-700"] as CertificationCode[]).map((certificationCode) => {
                  const active = certificationCode === labCertification;
                  return (
                    <button
                      key={certificationCode}
                      type="button"
                      onClick={() => setLabCertification(certificationCode)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-11 flex-1 rounded-xl px-5 text-sm font-black transition-all sm:flex-none",
                        active
                          ? "bg-card text-primary shadow-sm ring-1 ring-primary/15"
                          : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
                      )}
                    >
                      {certificationCode}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-muted-foreground">
                <span className="text-foreground">{selectedOfficialLabs.length}</span>{" "}
                {copy.exerciseCount[language]}
              </p>
              <a
                href="https://microsoftlearning.github.io/mslearn-fabric/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                {copy.viewCompleteCatalog[language]}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {selectedOfficialLabs.map((exercise) => (
                <OfficialExerciseCard
                  key={`${labCertification}-${exercise.id}`}
                  exercise={exercise}
                  language={language}
                />
              ))}
            </div>
          </div>

          {/* Introdução ao Microsoft Fabric */}
          <div className="premium-panel mb-8 rounded-[20px] p-5 sm:mb-12 sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Route className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{copy.introduction[language]}</h2>
                <p className="text-sm text-muted-foreground">
                  {copy.introductionDescription[language]}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {introModules.map((mod, i) => (
                <LabCard key={i} mod={mod} language={language} />
              ))}
            </div>
            <div className="mt-4">
              <a
                href="https://learn.microsoft.com/training/paths/get-started-fabric/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline inline-flex items-center gap-1"
              >
                {copy.explorePath[language]}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Implemente soluções com o Microsoft Fabric */}
          <div className="premium-panel mb-8 rounded-[20px] p-5 sm:mb-12 sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{copy.implement[language]}</h2>
                <p className="text-sm text-muted-foreground">
                  {copy.implementDescription[language]}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {implementModules.map((mod, i) => (
                <LabCard key={i} mod={mod} language={language} />
              ))}
            </div>
          </div>

          {/* Treinamento e Certificação lado a lado */}
          <div className="premium-panel mb-8 grid grid-cols-1 gap-8 rounded-[20px] p-5 sm:mb-12 sm:p-7 md:grid-cols-2">
            {/* Coluna Treinamento */}
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-foreground">
                    {copy.instructorTraining[language]}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {copy.instructorDescription[language]}
                  </p>
                </div>
              </div>
              <a
                href={instructorCourse.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block flex-1"
              >
                <Card className="interactive-card h-full border-border/70 bg-card/88 backdrop-blur-sm">
                  <CardContent className="p-6 space-y-3 h-full flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                            {instructorCourse.icon}
                          </div>
                          <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                            {translateLabText(instructorCourse.title, language)}
                          </h3>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0 mt-1 group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-sm text-muted-foreground sm:pl-[52px]">
                        {translateLabText(instructorCourse.description, language)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1 sm:pl-[52px] flex-wrap">
                      <span className="px-2 py-0.5 rounded-full bg-accent/10 border border-primary/10 font-medium">
                        {translateLabText(instructorCourse.type, language)}
                      </span>
                      <LevelBadge level={instructorCourse.level} language={language} />
                    </div>
                  </CardContent>
                </Card>
              </a>
              <div className="mt-4">
                <a
                  href="https://learn.microsoft.com/training/courses/dp-600t00#browseAllSessionsContainer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fabric-action fabric-action-subtle inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-px"
                >
                  {copy.scheduleTraining[language]}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Coluna Certificação */}
            <div className="flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-foreground">
                    {copy.becomeCertified[language]}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {copy.certificationDescription[language]}
                  </p>
                </div>
              </div>
              <a
                href={certification.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block flex-1"
              >
                <Card className="interactive-card h-full border-border/70 bg-card/88 backdrop-blur-sm">
                  <CardContent className="p-6 space-y-3 h-full flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                            {certification.icon}
                          </div>
                          <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                            {translateLabText(certification.title, language)}
                          </h3>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0 mt-1 group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-sm text-muted-foreground sm:pl-[52px]">
                        {translateLabText(certification.description, language)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1 sm:pl-[52px] flex-wrap">
                      <span className="px-2 py-0.5 rounded-full bg-accent/10 border border-primary/10 font-medium">
                        {translateLabText(certification.type, language)}
                      </span>
                      <LevelBadge level={certification.level} language={language} />
                    </div>
                  </CardContent>
                </Card>
              </a>
              <div className="mt-4">
                <a
                  href="https://learn.microsoft.com/credentials/certifications/fabric-analytics-engineer-associate/practice/assessment?assessment-type=practice&assessmentId=90&practice-assessment-type=certification"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fabric-action fabric-action-subtle inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-px"
                >
                  {copy.practiceAssessment[language]}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Playlists Indicadas */}
          <div className="premium-panel mb-8 rounded-[20px] p-5 sm:mb-12 sm:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <PlayCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{t.recommendedPlaylists}</h2>
                <p className="text-sm text-muted-foreground">
                  {copy.playlistDescription[language]}
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {t.englishContent}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {englishPlaylists.map((item, i) => (
                  <YouTubeEmbed key={i} item={item} language={language} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {t.portugueseContent}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {portuguesePlaylists.map((item, i) => (
                  <YouTubeEmbed key={i} item={item} language={language} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Lab;
