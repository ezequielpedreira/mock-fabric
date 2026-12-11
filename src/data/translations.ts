import type { Language } from "./questions";

type TranslationKeys =
  | "appTitle"
  | "progress"
  | "performance"
  | "overallScore"
  | "avgTime"
  | "accuracyByCategory"
  | "previous"
  | "next"
  | "checkAnswer"
  | "scenario"
  | "question"
  | "of"
  | "correct"
  | "incorrect"
  | "explanation"
  | "weakTopics"
  | "weakTopicsDesc"
  | "completed"
  | "notAnswered"
  | "answered"
  | "questionsLabel"
  | "seconds"
  | "lowPerformance"
  | "difficulty"
  | "resetQuiz"
  // Navigation
  | "navHome"
  | "navAbout"
  | "navTraining"
  | "navExam"
  | "navLab"
  | "labDescription"
  // Hero
  | "heroSubtitle"
  | "heroDescription"
  | "trainingMode"
  | "examMode"
  // Stats
  | "quizzesTaken"
  | "avgCorrect"
  | "bestGrade"
  | "questionsAnswered"
  | "correctOnes"
  // Domain progress
  | "domainProgress"
  | "noQuizYet"
  // Quick actions
  | "trainingDesc"
  | "examDesc"
  | "examTimeDesc"
  // About exam
  | "aboutExam"
  | "examDuration"
  | "minScore"
  | "availableQuestions"
  // Certification section
  | "certTitle"
  | "certSummary"
  | "guideIdentity"
  | "guideIdentityDesc"
  | "guideAccount"
  | "guideAccountDesc"
  | "guideCancellation"
  | "guideCancellationDesc"
  | "guideRetake"
  | "guideRetakeDesc"
  | "officialLinks"
  | "officialLinksDesc"
  | "examPage"
  | "scheduleVia"
  | "onlineExamGuide"
  // CTA
  | "startSimulator"
  // New
  | "signOut"
  | "importantInfo"
  | "audienceProfile"
  | "audienceProfileText"
  | "skillsTitle"
  | "skillsSubtitle"
  | "skillMaintain"
  | "skillMaintainPct"
  | "skillMaintainDesc"
  | "skillPrepare"
  | "skillPreparePct"
  | "skillPrepareDesc"
  | "skillSemantic"
  | "skillSemanticPct"
  | "skillSemanticDesc"
  | "examFormat"
  | "examFormatDesc"
  | "passingScore"
  | "passingScoreDesc"
  | "examLanguages"
  | "examLanguagesDesc"
  // Playlists
  | "recommendedPlaylists"
  | "englishContent"
  | "portugueseContent";

export const translations: Record<Language, Record<TranslationKeys, string>> = {
  "pt-br": {
    appTitle: "Simulado DP-600",
    progress: "Progresso",
    performance: "Indicadores de Desempenho",
    overallScore: "Score Geral",
    avgTime: "Tempo Médio",
    accuracyByCategory: "Precisão por Categoria",
    previous: "Anterior",
    next: "Próximo",
    checkAnswer: "Verificar Resposta",
    scenario: "Cenário",
    question: "Questão",
    of: "de",
    correct: "Correto!",
    incorrect: "Incorreto",
    explanation: "Explicação",
    weakTopics: "Dores do Usuário",
    weakTopicsDesc: "Tópicos com maior dificuldade",
    completed: "Concluídas",
    notAnswered: "Não respondida",
    answered: "Respondida",
    questionsLabel: "questões",
    seconds: "seg",
    lowPerformance: "Baixo desempenho em",
    difficulty: "Dificuldade em",
    resetQuiz: "Reiniciar Simulado",
    // Navigation
    navHome: "Início",
    navAbout: "Sobre a Certificação",
    navTraining: "Modo Treino",
    navExam: "Modo Prova",
    navLab: "Laboratório",
    labDescription:
      "Trilhas, laboratórios e recursos oficiais da Microsoft para as certificações DP-600 e DP-700.",
    // Hero
    heroSubtitle: "Microsoft Fabric Analytics & Data Engineering",
    heroDescription:
      "Prepare-se para as certificações Microsoft DP-600 e DP-700 com bancos de questões separados, modos de treino e prova e acompanhamento do progresso.",
    trainingMode: "Modo Treino",
    examMode: "Modo Prova",
    // Stats
    quizzesTaken: "Simulados Realizados",
    avgCorrect: "Média de Acertos",
    bestGrade: "Melhor Nota",
    questionsAnswered: "Questões Respondidas",
    correctOnes: "corretas",
    // Domain
    domainProgress: "Progresso por Domínio",
    noQuizYet: "Nenhum simulado realizado ainda. Comece agora!",
    // Quick actions
    trainingDesc: "Pratique com feedback imediato e explicações detalhadas",
    examDesc: "Modo Prova",
    examTimeDesc: "Simule o exame real com tempo limitado de 60 minutos",
    // About exam
    aboutExam: "Sobre os Exames DP-600 e DP-700",
    examDuration: "Duração: 120 minutos",
    minScore: "Nota mínima: 700 pontos",
    availableQuestions: "questões disponíveis",
    // Certification
    certTitle: "Sobre a Certificação",
    certSummary:
      "A DP-600 é voltada a soluções analíticas e modelos semânticos; a DP-700 valida engenharia de dados, ingestão, orquestração, monitoramento e otimização no Microsoft Fabric.",
    guideIdentity: "Identidade",
    guideIdentityDesc: "Seu nome na Microsoft deve ser idêntico ao do documento (RG/CNH).",
    guideAccount: "Conta",
    guideAccountDesc:
      "Agende sempre com uma conta pessoal (@outlook/@hotmail) para manter seus selos.",
    guideCancellation: "Cancelamento",
    guideCancellationDesc: "Reagende com pelo menos 24h de antecedência para evitar taxas.",
    guideRetake: "Retomada",
    guideRetakeDesc: "Caso falhe, a primeira espera é de 24h; a partir da segunda, 14 dias.",
    officialLinks: "Links Oficiais",
    officialLinksDesc: "Acesse a documentação, agendamento e diretrizes diretamente da Microsoft.",
    examPage: "Página da Prova DP-600",
    scheduleVia: "Agendar via Pearson VUE",
    onlineExamGuide: "Guia de Exame Online",
    startSimulator: "Iniciar Simulado",
    signOut: "Sair",
    importantInfo: "Informações Importantes",
    audienceProfile: "Perfil do Candidato",
    audienceProfileText:
      "Como candidato a esta certificação, você deve ter expertise em projetar, criar e gerenciar ativos analíticos como modelos semânticos, warehouses e lakehouses. Suas responsabilidades incluem preparar e enriquecer dados, proteger e manter ativos de análise, e implementar e gerenciar modelos semânticos. Você deve dominar SQL, KQL e DAX.",
    skillsTitle: "Habilidades Avaliadas",
    skillsSubtitle:
      "Distribuição oficial dos tópicos cobrados no exame DP-600 (atualizado em abril de 2026).",
    skillMaintain: "Manter uma solução de análise de dados",
    skillMaintainPct: "25–30%",
    skillMaintainDesc:
      "Implementar segurança e governança (controles de acesso em workspace, item, linha, coluna, objeto e arquivo; rótulos de sensibilidade) e manter o ciclo de vida (controle de versão, projetos .pbip, deployment pipelines, análise de impacto, endpoint XMLA).",
    skillPrepare: "Preparar dados",
    skillPreparePct: "45–50%",
    skillPrepareDesc:
      "Obter dados (conexões, OneLake catalog, Real-Time hub), transformar (views, funções, stored procedures, star schema, denormalização, agregação, joins, limpeza) e consultar/analisar com SQL, KQL e DAX em lakehouse, warehouse e KQL database.",
    skillSemantic: "Implementar e gerenciar modelos semânticos",
    skillSemanticPct: "25–30%",
    skillSemanticDesc:
      "Projetar e construir modelos semânticos (storage modes, relacionamentos, hierarquias, medidas DAX, RLS/OLS) e otimizar performance (DirectQuery, modo de importação, agregações, Performance Analyzer, DAX Studio, Tabular Editor).",
    examFormat: "Formato do Exame",
    examFormatDesc:
      "40–60 questões — múltipla escolha, cenários de caso, drag-and-drop e estudos de caso interativos.",
    passingScore: "Nota de Aprovação",
    passingScoreDesc: "700 de 1000 pontos. Resultado entregue imediatamente após o término.",
    examLanguages: "Idiomas Disponíveis",
    examLanguagesDesc:
      "Inglês, Espanhol, Japonês, Coreano, Chinês simplificado, Alemão, Francês e Português (Brasil).",
    recommendedPlaylists: "Playlists Indicadas",
    englishContent: "Conteúdo em Inglês",
    portugueseContent: "Conteúdo em Português",
  },
  "en-us": {
    appTitle: "DP-600 Exam Simulator",
    progress: "Progress",
    performance: "Performance Indicators",
    overallScore: "Overall Score",
    avgTime: "Avg Time",
    accuracyByCategory: "Accuracy by Category",
    previous: "Previous",
    next: "Next",
    checkAnswer: "Check Answer",
    scenario: "Scenario",
    question: "Question",
    of: "of",
    correct: "Correct!",
    incorrect: "Incorrect",
    explanation: "Explanation",
    weakTopics: "User Pain Points",
    weakTopicsDesc: "Topics with most difficulty",
    completed: "Completed",
    notAnswered: "Not answered",
    answered: "Answered",
    questionsLabel: "questions",
    seconds: "sec",
    lowPerformance: "Low performance in",
    difficulty: "Difficulty in",
    resetQuiz: "Reset Quiz",
    navHome: "Home",
    navAbout: "About Certification",
    navTraining: "Training Mode",
    navExam: "Exam Mode",
    navLab: "Lab",
    labDescription:
      "Official Microsoft learning paths, labs, and resources for the DP-600 and DP-700 certifications.",
    heroSubtitle: "Microsoft Fabric Analytics & Data Engineering",
    heroDescription:
      "Prepare for Microsoft DP-600 and DP-700 with separate question banks, training and exam modes, and detailed progress tracking.",
    trainingMode: "Training Mode",
    examMode: "Exam Mode",
    quizzesTaken: "Quizzes Taken",
    avgCorrect: "Average Score",
    bestGrade: "Best Score",
    questionsAnswered: "Questions Answered",
    correctOnes: "correct",
    domainProgress: "Progress by Domain",
    noQuizYet: "No quizzes taken yet. Start now!",
    trainingDesc: "Practice with immediate feedback and detailed explanations",
    examDesc: "Exam Mode",
    examTimeDesc: "Simulate the real exam with a 60-minute time limit",
    aboutExam: "About the DP-600 and DP-700 Exams",
    examDuration: "Duration: 120 minutes",
    minScore: "Minimum score: 700 points",
    availableQuestions: "available questions",
    certTitle: "About the Certification",
    certSummary:
      "DP-600 focuses on analytics solutions and semantic models; DP-700 validates data engineering, ingestion, orchestration, monitoring, and optimization in Microsoft Fabric.",
    guideIdentity: "Identity",
    guideIdentityDesc: "Your Microsoft name must match your official ID document exactly.",
    guideAccount: "Account",
    guideAccountDesc:
      "Always schedule with a personal account (@outlook/@hotmail) to keep your badges.",
    guideCancellation: "Cancellation",
    guideCancellationDesc: "Reschedule at least 24 hours in advance to avoid fees.",
    guideRetake: "Retake",
    guideRetakeDesc: "If you fail, the first wait is 24 hours; from the second attempt, 14 days.",
    officialLinks: "Official Links",
    officialLinksDesc: "Access Microsoft documentation, scheduling and guidelines directly.",
    examPage: "DP-600 Exam Page",
    scheduleVia: "Schedule via Pearson VUE",
    onlineExamGuide: "Online Exam Guide",
    startSimulator: "Start Simulator",
    signOut: "Sign out",
    importantInfo: "Important Information",
    audienceProfile: "Candidate Profile",
    audienceProfileText:
      "As a candidate, you should have expertise in designing, creating and managing analytical assets such as semantic models, warehouses and lakehouses. Responsibilities include preparing data, securing analytics assets, and managing semantic models. SQL, KQL and DAX proficiency is expected.",
    skillsTitle: "Skills Measured",
    skillsSubtitle: "Official topic distribution for the DP-600 exam (updated April 2026).",
    skillMaintain: "Maintain a data analytics solution",
    skillMaintainPct: "25–30%",
    skillMaintainDesc:
      "Implement security and governance (workspace, item, row, column, object and file-level access controls; sensitivity labels) and maintain the lifecycle (version control, .pbip projects, deployment pipelines, impact analysis, XMLA endpoint).",
    skillPrepare: "Prepare data",
    skillPreparePct: "45–50%",
    skillPrepareDesc:
      "Get data (connections, OneLake catalog, Real-Time hub), transform (views, functions, stored procedures, star schema, denormalization, joins, cleansing) and query with SQL, KQL and DAX across lakehouse, warehouse and KQL database.",
    skillSemantic: "Implement and manage semantic models",
    skillSemanticPct: "25–30%",
    skillSemanticDesc:
      "Design and build semantic models (storage modes, relationships, hierarchies, DAX measures, RLS/OLS) and optimize performance (DirectQuery, import, aggregations, Performance Analyzer, DAX Studio, Tabular Editor).",
    examFormat: "Exam Format",
    examFormatDesc:
      "40–60 questions — multiple choice, case scenarios, drag-and-drop and interactive case studies.",
    passingScore: "Passing Score",
    passingScoreDesc: "700 out of 1000. Results delivered immediately after completion.",
    examLanguages: "Available Languages",
    examLanguagesDesc:
      "English, Spanish, Japanese, Korean, Simplified Chinese, German, French and Portuguese (Brazil).",
    recommendedPlaylists: "Recommended Playlists",
    englishContent: "English Content",
    portugueseContent: "Portuguese Content",
  },
  es: {
    appTitle: "Simulacro DP-600",
    progress: "Progreso",
    performance: "Indicadores de Rendimiento",
    overallScore: "Puntuación General",
    avgTime: "Tiempo Promedio",
    accuracyByCategory: "Precisión por Categoría",
    previous: "Anterior",
    next: "Siguiente",
    checkAnswer: "Verificar Respuesta",
    scenario: "Escenario",
    question: "Pregunta",
    of: "de",
    correct: "¡Correcto!",
    incorrect: "Incorrecto",
    explanation: "Explicación",
    weakTopics: "Puntos Débiles",
    weakTopicsDesc: "Temas con mayor dificultad",
    completed: "Completadas",
    notAnswered: "No respondida",
    answered: "Respondida",
    questionsLabel: "preguntas",
    seconds: "seg",
    lowPerformance: "Bajo rendimiento en",
    difficulty: "Dificultad en",
    resetQuiz: "Reiniciar Simulacro",
    navHome: "Inicio",
    navAbout: "Sobre la Certificación",
    navTraining: "Modo Entrenamiento",
    navExam: "Modo Examen",
    navLab: "Laboratorio",
    labDescription:
      "Rutas, laboratorios y recursos oficiales de Microsoft para las certificaciones DP-600 y DP-700.",
    heroSubtitle: "Microsoft Fabric Analytics & Data Engineering",
    heroDescription:
      "Prepárate para Microsoft DP-600 y DP-700 con bancos de preguntas separados, modos de entrenamiento y examen y seguimiento del progreso.",
    trainingMode: "Modo Entrenamiento",
    examMode: "Modo Examen",
    quizzesTaken: "Simulacros Realizados",
    avgCorrect: "Promedio de Aciertos",
    bestGrade: "Mejor Nota",
    questionsAnswered: "Preguntas Respondidas",
    correctOnes: "correctas",
    domainProgress: "Progreso por Dominio",
    noQuizYet: "Ningún simulacro realizado aún. ¡Comienza ahora!",
    trainingDesc: "Practica con retroalimentación inmediata y explicaciones detalladas",
    examDesc: "Modo Examen",
    examTimeDesc: "Simula el examen real con un tiempo límite de 60 minutos",
    aboutExam: "Sobre los Exámenes DP-600 y DP-700",
    examDuration: "Duración: 120 minutos",
    minScore: "Puntuación mínima: 700 puntos",
    availableQuestions: "preguntas disponibles",
    certTitle: "Sobre la Certificación",
    certSummary:
      "DP-600 se centra en soluciones analíticas y modelos semánticos; DP-700 valida ingeniería de datos, ingesta, orquestación, supervisión y optimización en Microsoft Fabric.",
    guideIdentity: "Identidad",
    guideIdentityDesc: "Tu nombre en Microsoft debe ser idéntico al de tu documento de identidad.",
    guideAccount: "Cuenta",
    guideAccountDesc:
      "Agenda siempre con una cuenta personal (@outlook/@hotmail) para mantener tus insignias.",
    guideCancellation: "Cancelación",
    guideCancellationDesc: "Reprograma con al menos 24h de anticipación para evitar cargos.",
    guideRetake: "Retomar",
    guideRetakeDesc:
      "Si fallas, la primera espera es de 24h; a partir del segundo intento, 14 días.",
    officialLinks: "Enlaces Oficiales",
    officialLinksDesc: "Accede a la documentación, agendamiento y directrices de Microsoft.",
    examPage: "Página del Examen DP-600",
    scheduleVia: "Agendar vía Pearson VUE",
    onlineExamGuide: "Guía de Examen Online",
    startSimulator: "Iniciar Simulacro",
    signOut: "Salir",
    importantInfo: "Información Importante",
    audienceProfile: "Perfil del Candidato",
    audienceProfileText:
      "Como candidato debes tener experiencia diseñando, creando y gestionando activos analíticos como modelos semánticos, warehouses y lakehouses. Las responsabilidades incluyen preparar datos, proteger activos analíticos y gestionar modelos semánticos. Se requiere dominio de SQL, KQL y DAX.",
    skillsTitle: "Habilidades Evaluadas",
    skillsSubtitle: "Distribución oficial de temas del examen DP-600 (actualizado abril 2026).",
    skillMaintain: "Mantener una solución de análisis de datos",
    skillMaintainPct: "25–30%",
    skillMaintainDesc:
      "Implementar seguridad y gobernanza (controles de acceso por workspace, ítem, fila, columna, objeto y archivo; etiquetas de sensibilidad) y mantener el ciclo de vida (control de versiones, proyectos .pbip, pipelines, análisis de impacto, endpoint XMLA).",
    skillPrepare: "Preparar datos",
    skillPreparePct: "45–50%",
    skillPrepareDesc:
      "Obtener datos (conexiones, OneLake catalog, Real-Time hub), transformar (vistas, funciones, procedimientos, star schema, denormalización, joins, limpieza) y consultar con SQL, KQL y DAX en lakehouse, warehouse y KQL database.",
    skillSemantic: "Implementar y gestionar modelos semánticos",
    skillSemanticPct: "25–30%",
    skillSemanticDesc:
      "Diseñar y construir modelos semánticos (storage modes, relaciones, jerarquías, medidas DAX, RLS/OLS) y optimizar el rendimiento (DirectQuery, importación, agregaciones, Performance Analyzer, DAX Studio, Tabular Editor).",
    examFormat: "Formato del Examen",
    examFormatDesc:
      "40–60 preguntas — opción múltiple, escenarios, drag-and-drop y estudios de caso interactivos.",
    passingScore: "Puntuación de Aprobación",
    passingScoreDesc: "700 de 1000 puntos. Resultado entregado inmediatamente.",
    examLanguages: "Idiomas Disponibles",
    examLanguagesDesc:
      "Inglés, Español, Japonés, Coreano, Chino simplificado, Alemán, Francés y Portugués (Brasil).",
    recommendedPlaylists: "Playlists Recomendadas",
    englishContent: "Contenido en Inglés",
    portugueseContent: "Contenido en Portugués",
  },
  fr: {
    appTitle: "Simulateur DP-600",
    progress: "Progression",
    performance: "Indicateurs de Performance",
    overallScore: "Score Global",
    avgTime: "Temps Moyen",
    accuracyByCategory: "Précision par Catégorie",
    previous: "Précédent",
    next: "Suivant",
    checkAnswer: "Vérifier la Réponse",
    scenario: "Scénario",
    question: "Question",
    of: "de",
    correct: "Correct !",
    incorrect: "Incorrect",
    explanation: "Explication",
    weakTopics: "Points Faibles",
    weakTopicsDesc: "Sujets les plus difficiles",
    completed: "Terminées",
    notAnswered: "Non répondue",
    answered: "Répondue",
    questionsLabel: "questions",
    seconds: "sec",
    lowPerformance: "Faible performance en",
    difficulty: "Difficulté en",
    resetQuiz: "Réinitialiser le Quiz",
    navHome: "Accueil",
    navAbout: "À propos de la Certification",
    navTraining: "Mode Entraînement",
    navExam: "Mode Examen",
    navLab: "Laboratoire",
    labDescription:
      "Parcours, laboratoires et ressources officiels Microsoft pour les certifications DP-600 et DP-700.",
    heroSubtitle: "Microsoft Fabric Analytics & Data Engineering",
    heroDescription:
      "Préparez-vous aux certifications Microsoft DP-600 et DP-700 avec des banques de questions séparées, des modes entraînement et examen et le suivi des progrès.",
    trainingMode: "Mode Entraînement",
    examMode: "Mode Examen",
    quizzesTaken: "Simulateurs Réalisés",
    avgCorrect: "Moyenne de Réussite",
    bestGrade: "Meilleur Score",
    questionsAnswered: "Questions Répondues",
    correctOnes: "correctes",
    domainProgress: "Progression par Domaine",
    noQuizYet: "Aucun simulateur réalisé. Commencez maintenant !",
    trainingDesc: "Pratiquez avec un retour immédiat et des explications détaillées",
    examDesc: "Mode Examen",
    examTimeDesc: "Simulez l'examen réel avec une limite de 60 minutes",
    aboutExam: "À propos des Examens DP-600 et DP-700",
    examDuration: "Durée : 120 minutes",
    minScore: "Score minimum : 700 points",
    availableQuestions: "questions disponibles",
    certTitle: "À propos de la Certification",
    certSummary:
      "DP-600 cible les solutions analytiques et les modèles sémantiques ; DP-700 valide l’ingénierie des données, l’ingestion, l’orchestration, la supervision et l’optimisation dans Microsoft Fabric.",
    guideIdentity: "Identité",
    guideIdentityDesc:
      "Votre nom Microsoft doit être identique à celui de votre document d'identité.",
    guideAccount: "Compte",
    guideAccountDesc:
      "Planifiez toujours avec un compte personnel (@outlook/@hotmail) pour conserver vos badges.",
    guideCancellation: "Annulation",
    guideCancellationDesc: "Reportez au moins 24h à l'avance pour éviter les frais.",
    guideRetake: "Reprise",
    guideRetakeDesc:
      "En cas d'échec, la première attente est de 24h ; à partir de la deuxième, 14 jours.",
    officialLinks: "Liens Officiels",
    officialLinksDesc:
      "Accédez à la documentation, à la planification et aux directives Microsoft.",
    examPage: "Page de l'Examen DP-600",
    scheduleVia: "Planifier via Pearson VUE",
    onlineExamGuide: "Guide d'Examen en Ligne",
    startSimulator: "Démarrer le Simulateur",
    signOut: "Déconnexion",
    importantInfo: "Informations Importantes",
    audienceProfile: "Profil du Candidat",
    audienceProfileText:
      "En tant que candidat, vous devez maîtriser la conception, la création et la gestion d'actifs analytiques tels que modèles sémantiques, warehouses et lakehouses. Les responsabilités incluent la préparation des données, la sécurisation des actifs et la gestion des modèles sémantiques. Maîtrise de SQL, KQL et DAX requise.",
    skillsTitle: "Compétences Évaluées",
    skillsSubtitle:
      "Répartition officielle des sujets de l'examen DP-600 (mise à jour avril 2026).",
    skillMaintain: "Maintenir une solution d'analyse de données",
    skillMaintainPct: "25–30%",
    skillMaintainDesc:
      "Implémenter la sécurité et la gouvernance (contrôles d'accès au niveau workspace, item, ligne, colonne, objet et fichier; étiquettes de sensibilité) et maintenir le cycle de vie (contrôle de version, projets .pbip, pipelines, analyse d'impact, endpoint XMLA).",
    skillPrepare: "Préparer les données",
    skillPreparePct: "45–50%",
    skillPrepareDesc:
      "Obtenir des données (connexions, OneLake catalog, Real-Time hub), transformer (vues, fonctions, procédures, star schema, dénormalisation, joins, nettoyage) et interroger avec SQL, KQL et DAX sur lakehouse, warehouse et KQL database.",
    skillSemantic: "Implémenter et gérer les modèles sémantiques",
    skillSemanticPct: "25–30%",
    skillSemanticDesc:
      "Concevoir et construire des modèles sémantiques (storage modes, relations, hiérarchies, mesures DAX, RLS/OLS) et optimiser les performances (DirectQuery, import, agrégations, Performance Analyzer, DAX Studio, Tabular Editor).",
    examFormat: "Format de l'Examen",
    examFormatDesc:
      "40–60 questions — choix multiples, scénarios, drag-and-drop et études de cas interactives.",
    passingScore: "Note de Réussite",
    passingScoreDesc: "700 sur 1000. Résultat délivré immédiatement.",
    examLanguages: "Langues Disponibles",
    examLanguagesDesc:
      "Anglais, Espagnol, Japonais, Coréen, Chinois simplifié, Allemand, Français et Portugais (Brésil).",
    recommendedPlaylists: "Playlists Recommandées",
    englishContent: "Contenu en Anglais",
    portugueseContent: "Contenu en Portugais",
  },
};

export const languageLabels: Record<Language, string> = {
  "pt-br": "PT-BR",
  "en-us": "EN-US",
  es: "Español",
  fr: "Français",
};
