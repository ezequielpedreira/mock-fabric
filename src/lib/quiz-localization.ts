import type { Language } from "@/data/questions";
import type { Domain } from "@/types/quiz";

type QuizUiCopy = {
  platform: string;
  language: string;
  mainNavigation: string;
  mobileNavigation: string;
  back: string;
  trainingTitle: string;
  examTitle: string;
  resultTitle: string;
  loadingQuestions: string;
  answered: string;
  finishExam: string;
  finish: string;
  viewDiagnostic: string;
  finishAndViewDiagnostic: string;
  microsoftDocumentation: string;
  caseStudy: string;
  caseOverview: string;
  caseEnvironment: string;
  caseRequirements: string;
  selectOne: string;
  selectAll: string;
  orderItems: string;
  completeCode: string;
  dragHint: string;
  moveUp: string;
  moveDown: string;
  confirmAnswer: string;
};

export const quizUiCopy: Record<Language, QuizUiCopy> = {
  "pt-br": {
    platform: "Plataforma",
    language: "Idioma",
    mainNavigation: "Navegação principal",
    mobileNavigation: "Navegação móvel",
    back: "Voltar",
    trainingTitle: "Modo Treino — DP-600",
    examTitle: "Modo Prova — DP-600",
    resultTitle: "Resultado — DP-600",
    loadingQuestions: "Carregando banco de questões...",
    answered: "respondidas",
    finishExam: "Finalizar prova",
    finish: "Finalizar",
    viewDiagnostic: "Ver diagnóstico",
    finishAndViewDiagnostic: "Finalizar e ver diagnóstico",
    microsoftDocumentation: "Ver documentação Microsoft",
    caseStudy: "Estudo de caso",
    caseOverview: "Visão geral",
    caseEnvironment: "Ambiente existente",
    caseRequirements: "Requisitos",
    selectOne: "Selecione uma resposta.",
    selectAll: "Selecione todas as respostas aplicáveis.",
    orderItems: "Ordene os itens do primeiro ao último passo.",
    completeCode: "Selecione o trecho que completa corretamente o código.",
    dragHint: "Arraste os itens ou use os botões de movimento.",
    moveUp: "Mover para cima",
    moveDown: "Mover para baixo",
    confirmAnswer: "Confirmar resposta",
  },
  "en-us": {
    platform: "Platform",
    language: "Language",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    back: "Back",
    trainingTitle: "Training Mode — DP-600",
    examTitle: "Exam Mode — DP-600",
    resultTitle: "Results — DP-600",
    loadingQuestions: "Loading question bank...",
    answered: "answered",
    finishExam: "Finish exam",
    finish: "Finish",
    viewDiagnostic: "View diagnostic",
    finishAndViewDiagnostic: "Finish and view diagnostic",
    microsoftDocumentation: "View Microsoft documentation",
    caseStudy: "Case study",
    caseOverview: "Overview",
    caseEnvironment: "Existing environment",
    caseRequirements: "Requirements",
    selectOne: "Select one answer.",
    selectAll: "Select all answers that apply.",
    orderItems: "Order the items from first to last.",
    completeCode: "Select the snippet that correctly completes the code.",
    dragHint: "Drag the items or use the move buttons.",
    moveUp: "Move up",
    moveDown: "Move down",
    confirmAnswer: "Confirm answer",
  },
  es: {
    platform: "Plataforma",
    language: "Idioma",
    mainNavigation: "Navegación principal",
    mobileNavigation: "Navegación móvil",
    back: "Volver",
    trainingTitle: "Modo Entrenamiento — DP-600",
    examTitle: "Modo Examen — DP-600",
    resultTitle: "Resultado — DP-600",
    loadingQuestions: "Cargando banco de preguntas...",
    answered: "respondidas",
    finishExam: "Finalizar examen",
    finish: "Finalizar",
    viewDiagnostic: "Ver diagnóstico",
    finishAndViewDiagnostic: "Finalizar y ver diagnóstico",
    microsoftDocumentation: "Ver documentación Microsoft",
    caseStudy: "Caso práctico",
    caseOverview: "Resumen",
    caseEnvironment: "Entorno existente",
    caseRequirements: "Requisitos",
    selectOne: "Seleccione una respuesta.",
    selectAll: "Seleccione todas las respuestas aplicables.",
    orderItems: "Ordene los elementos del primero al último.",
    completeCode: "Seleccione el fragmento que completa correctamente el código.",
    dragHint: "Arrastre los elementos o use los botones de movimiento.",
    moveUp: "Mover hacia arriba",
    moveDown: "Mover hacia abajo",
    confirmAnswer: "Confirmar respuesta",
  },
  fr: {
    platform: "Plateforme",
    language: "Langue",
    mainNavigation: "Navigation principale",
    mobileNavigation: "Navigation mobile",
    back: "Retour",
    trainingTitle: "Mode Entraînement — DP-600",
    examTitle: "Mode Examen — DP-600",
    resultTitle: "Résultats — DP-600",
    loadingQuestions: "Chargement de la banque de questions...",
    answered: "répondues",
    finishExam: "Terminer l’examen",
    finish: "Terminer",
    viewDiagnostic: "Voir le diagnostic",
    finishAndViewDiagnostic: "Terminer et voir le diagnostic",
    microsoftDocumentation: "Voir la documentation Microsoft",
    caseStudy: "Étude de cas",
    caseOverview: "Vue d’ensemble",
    caseEnvironment: "Environnement existant",
    caseRequirements: "Exigences",
    selectOne: "Sélectionnez une réponse.",
    selectAll: "Sélectionnez toutes les réponses applicables.",
    orderItems: "Classez les éléments du premier au dernier.",
    completeCode: "Sélectionnez l’extrait qui complète correctement le code.",
    dragHint: "Faites glisser les éléments ou utilisez les boutons de déplacement.",
    moveUp: "Déplacer vers le haut",
    moveDown: "Déplacer vers le bas",
    confirmAnswer: "Confirmer la réponse",
  },
};

const categoryLabels: Record<string, Record<Language, string>> = {
  "__case-study__": {
    "pt-br": "Estudos de Caso",
    "en-us": "Case Studies",
    es: "Casos Prácticos",
    fr: "Études de Cas",
  },
  "Segurança e Governança": {
    "pt-br": "Segurança e Governança",
    "en-us": "Security and Governance",
    es: "Seguridad y Gobernanza",
    fr: "Sécurité et Gouvernance",
  },
  "Ciclo de Vida": {
    "pt-br": "Ciclo de Vida",
    "en-us": "Lifecycle",
    es: "Ciclo de Vida",
    fr: "Cycle de Vie",
  },
  "Obter Dados": {
    "pt-br": "Obter Dados",
    "en-us": "Get Data",
    es: "Obtener Datos",
    fr: "Obtenir des Données",
  },
  "Transformar Dados": {
    "pt-br": "Transformar Dados",
    "en-us": "Transform Data",
    es: "Transformar Datos",
    fr: "Transformer les Données",
  },
  "Consultar e Analisar": {
    "pt-br": "Consultar e Analisar",
    "en-us": "Query and Analyze",
    es: "Consultar y Analizar",
    fr: "Interroger et Analyser",
  },
  "Projetar Modelos Semânticos": {
    "pt-br": "Projetar Modelos Semânticos",
    "en-us": "Design Semantic Models",
    es: "Diseñar Modelos Semánticos",
    fr: "Concevoir des Modèles Sémantiques",
  },
  "Otimizar Modelos Semânticos": {
    "pt-br": "Otimizar Modelos Semânticos",
    "en-us": "Optimize Semantic Models",
    es: "Optimizar Modelos Semánticos",
    fr: "Optimiser les Modèles Sémantiques",
  },
  "Gerenciar Soluções de Engenharia": {
    "pt-br": "Gerenciar Soluções de Engenharia",
    "en-us": "Manage Engineering Solutions",
    es: "Administrar Soluciones de Ingeniería",
    fr: "Gérer les Solutions d’Ingénierie",
  },
  "Ingerir e Transformar Dados": {
    "pt-br": "Ingerir e Transformar Dados",
    "en-us": "Ingest and Transform Data",
    es: "Ingerir y Transformar Datos",
    fr: "Ingérer et Transformer les Données",
  },
  "Monitorar e Otimizar Soluções": {
    "pt-br": "Monitorar e Otimizar Soluções",
    "en-us": "Monitor and Optimize Solutions",
    es: "Supervisar y Optimizar Soluciones",
    fr: "Superviser et Optimiser les Solutions",
  },
};

export function getCategoryLabel(category: string, language: Language) {
  return categoryLabels[category]?.[language] ?? category;
}

const domainLabels: Record<Domain, Record<Language, string>> = {
  "manter-solucao": {
    "pt-br": "Manter Solução de Análise (25–30%)",
    "en-us": "Maintain an Analytics Solution (25–30%)",
    es: "Mantener una Solución de Análisis (25–30%)",
    fr: "Maintenir une Solution d’Analyse (25–30%)",
  },
  "preparar-dados": {
    "pt-br": "Preparar Dados (45–50%)",
    "en-us": "Prepare Data (45–50%)",
    es: "Preparar Datos (45–50%)",
    fr: "Préparer les Données (45–50%)",
  },
  "modelos-semanticos": {
    "pt-br": "Modelos Semânticos (25–30%)",
    "en-us": "Semantic Models (25–30%)",
    es: "Modelos Semánticos (25–30%)",
    fr: "Modèles Sémantiques (25–30%)",
  },
};

export function getDomainLabel(domain: Domain, language: Language) {
  return domainLabels[domain][language];
}
