import type { Language, Question, QuestionType } from "./questions";

type L = Record<Language, string>;
type Category =
  | "Gerenciar Soluções de Engenharia"
  | "Ingerir e Transformar Dados"
  | "Monitorar e Otimizar Soluções";
type Blueprint = {
  category: Category;
  context: L;
  options: string[];
  correctAnswer: string;
  explanation: L;
  documentationUrl: string;
  questionType?: QuestionType;
};

const l = (pt: string, en: string, es: string, fr: string): L => ({
  "pt-br": pt,
  "en-us": en,
  es,
  fr,
});

const frames: L[] = [
  l("Na Contoso, {x}", "At Contoso, {x}", "En Contoso, {x}", "Chez Contoso, {x}"),
  l(
    "A Fabrikam precisa reduzir o esforço operacional. {x}",
    "Fabrikam must reduce operational effort. {x}",
    "Fabrikam debe reducir el esfuerzo operativo. {x}",
    "Fabrikam doit réduire l’effort opérationnel. {x}",
  ),
  l(
    "Durante uma revisão da Adventure Works, foi identificado que {x}",
    "During an Adventure Works review, it was identified that {x}",
    "Durante una revisión de Adventure Works, se identificó que {x}",
    "Lors d’une revue d’Adventure Works, il a été constaté que {x}",
  ),
];

const prompts: Record<NonNullable<QuestionType>, L> = {
  "single-choice": l(
    "Qual opção atende melhor ao requisito?",
    "Which option best meets the requirement?",
    "¿Qué opción cumple mejor el requisito?",
    "Quelle option répond le mieux à l’exigence ?",
  ),
  "multiple-choice": l(
    "Quais duas ações devem ser implementadas?",
    "Which two actions should be implemented?",
    "¿Qué dos acciones deben implementarse?",
    "Quelles sont les deux actions à mettre en œuvre ?",
  ),
  ordering: l(
    "Ordene as ações na sequência recomendada.",
    "Order the actions in the recommended sequence.",
    "Ordene las acciones en la secuencia recomendada.",
    "Classez les actions dans l’ordre recommandé.",
  ),
  "code-completion": l(
    "Qual trecho completa corretamente o código?",
    "Which snippet correctly completes the code?",
    "¿Qué fragmento completa correctamente el código?",
    "Quel extrait complète correctement le code ?",
  ),
};

const GUIDE =
  "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700";
const MANAGE: Category = "Gerenciar Soluções de Engenharia";
const INGEST: Category = "Ingerir e Transformar Dados";
const OPTIMIZE: Category = "Monitorar e Otimizar Soluções";

const blueprints: Blueprint[] = [
  {
    category: MANAGE,
    context: l(
      "todas as novas sessões Spark devem usar o mesmo runtime, bibliotecas e propriedades aprovadas.",
      "every new Spark session must use the same approved runtime, libraries, and properties.",
      "todas las sesiones Spark nuevas deben usar el mismo runtime, bibliotecas y propiedades aprobados.",
      "toutes les nouvelles sessions Spark doivent utiliser le même runtime, les mêmes bibliothèques et propriétés approuvés.",
    ),
    options: [
      "Workspace Spark settings and a default Fabric environment",
      "Semantic model refresh policy",
      "Sensitivity label",
      "Browser profile",
    ],
    correctAnswer: "A",
    explanation: l(
      "As configurações de Spark e um ambiente padrão centralizam runtime, bibliotecas e propriedades das novas sessões.",
      "Spark settings and a default environment centralize runtime, libraries, and properties for new sessions.",
      "La configuración de Spark y un entorno predeterminado centralizan el runtime, las bibliotecas y las propiedades.",
      "Les paramètres Spark et un environnement par défaut centralisent le runtime, les bibliothèques et les propriétés.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-engineering/environment-admin",
  },
  {
    category: MANAGE,
    context: l(
      "workspaces regionais devem ser agrupados para descoberta e governança delegada por área de negócio.",
      "regional workspaces must be grouped for discovery and delegated governance by business area.",
      "las áreas regionales deben agruparse para descubrimiento y gobernanza delegada por área de negocio.",
      "les espaces régionaux doivent être regroupés pour la découverte et la gouvernance déléguée par domaine métier.",
    ),
    options: ["Fabric domains", "Deployment pipelines", "OneLake shortcuts", "Spark pools"],
    correctAnswer: "A",
    explanation: l(
      "Domínios agrupam workspaces por área de negócio e permitem delegar responsabilidades de governança.",
      "Domains group workspaces by business area and allow governance responsibilities to be delegated.",
      "Los dominios agrupan áreas de trabajo por área de negocio y permiten delegar la gobernanza.",
      "Les domaines regroupent les espaces par domaine métier et permettent de déléguer la gouvernance.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/governance/domains",
  },
  {
    category: MANAGE,
    questionType: "multiple-choice",
    context: l(
      "somente FinanceReaders pode ler uma pasta financeira do lakehouse, sem acesso indireto para outros membros.",
      "only FinanceReaders may read a finance folder in the lakehouse, with no indirect access for other members.",
      "solo FinanceReaders puede leer una carpeta financiera del lakehouse, sin acceso indirecto para otros miembros.",
      "seul FinanceReaders peut lire un dossier financier du lakehouse, sans accès indirect pour les autres membres.",
    ),
    options: [
      "Grant access only to FinanceReaders",
      "Apply OneLake folder/file security",
      "Make everyone Workspace Admin",
      "Disable auditing",
    ],
    correctAnswer: "A,B",
    explanation: l(
      "O menor privilégio combina acesso apenas ao grupo necessário com segurança granular de pasta e arquivo.",
      "Least privilege combines access limited to the required group with granular folder and file security.",
      "El privilegio mínimo combina acceso solo al grupo necesario con seguridad granular de carpetas y archivos.",
      "Le moindre privilège combine un accès limité au groupe requis et une sécurité granulaire des dossiers et fichiers.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-security",
  },
  {
    category: MANAGE,
    context: l(
      "DAGs Python com dependências precisam de agendamento e monitoramento gerenciados no Fabric.",
      "Python DAGs with dependencies need managed scheduling and monitoring in Fabric.",
      "los DAG de Python con dependencias necesitan programación y supervisión administradas en Fabric.",
      "les DAG Python avec dépendances nécessitent une planification et une surveillance gérées dans Fabric.",
    ),
    options: ["Apache Airflow Job", "Power BI dashboard", "KQL queryset", "Sensitivity label"],
    correctAnswer: "A",
    explanation: l(
      "Apache Airflow Job cria, agenda e monitora DAGs do Airflow no Fabric.",
      "Apache Airflow Job creates, schedules, and monitors Airflow DAGs in Fabric.",
      "Apache Airflow Job crea, programa y supervisa DAG de Airflow en Fabric.",
      "Apache Airflow Job crée, planifie et surveille les DAG Airflow dans Fabric.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-factory/apache-airflow-jobs-concepts",
  },
  {
    category: MANAGE,
    questionType: "ordering",
    context: l(
      "uma alteração validada deve sair do desenvolvimento e chegar à produção com rastreabilidade.",
      "a validated change must move from development to production with traceability.",
      "un cambio validado debe pasar de desarrollo a producción con trazabilidad.",
      "une modification validée doit passer du développement à la production avec traçabilité.",
    ),
    options: [
      "Create and test in development",
      "Commit and push to Git",
      "Deploy and validate in test",
      "Promote to production",
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "O fluxo recomendado é desenvolver, versionar, validar no estágio de teste e promover para produção.",
      "The recommended flow is develop, version, validate in test, and promote to production.",
      "El flujo recomendado es desarrollar, versionar, validar en pruebas y promover a producción.",
      "Le flux recommandé consiste à développer, versionner, valider en test et promouvoir en production.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/cicd/cicd-overview",
  },
  {
    category: MANAGE,
    context: l(
      "o esquema de um warehouse deve ser versionado, revisado por pull request e implantado automaticamente.",
      "a warehouse schema must be versioned, reviewed by pull request, and deployed automatically.",
      "el esquema de un warehouse debe versionarse, revisarse mediante pull request e implementarse automáticamente.",
      "le schéma d’un warehouse doit être versionné, révisé par pull request et déployé automatiquement.",
    ),
    options: ["SQL database project", "Dataflow Gen2", "Eventstream", "Real-Time Dashboard"],
    correctAnswer: "A",
    explanation: l(
      "Projetos de banco representam objetos SQL como código declarativo e permitem build e implantação controlada.",
      "Database projects represent SQL objects as declarative code and support controlled build and deployment.",
      "Los proyectos de base de datos representan objetos SQL como código declarativo y permiten compilación e implementación controladas.",
      "Les projets de base de données représentent les objets SQL comme du code déclaratif et permettent une compilation et un déploiement contrôlés.",
    ),
    documentationUrl: GUIDE,
  },
  {
    category: MANAGE,
    context: l(
      "o mesmo pipeline deve usar conexões diferentes em desenvolvimento, teste e produção sem edição manual.",
      "the same pipeline must use different connections in development, test, and production without manual edits.",
      "la misma canalización debe usar conexiones diferentes en desarrollo, pruebas y producción sin edición manual.",
      "le même pipeline doit utiliser des connexions différentes en développement, test et production sans modification manuelle.",
    ),
    options: ["Deployment rules", "OneLake shortcut", "KQL function", "Workspace label"],
    correctAnswer: "A",
    explanation: l(
      "Regras de implantação substituem parâmetros e conexões conforme o estágio.",
      "Deployment rules substitute parameters and connections according to stage.",
      "Las reglas de implementación sustituyen parámetros y conexiones según la etapa.",
      "Les règles de déploiement remplacent les paramètres et connexions selon l’étape.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process",
  },
  {
    category: MANAGE,
    context: l(
      "um usuário deve consultar um lakehouse específico sem criar ou excluir outros itens do workspace.",
      "a user must query one lakehouse without creating or deleting other workspace items.",
      "un usuario debe consultar un lakehouse sin crear ni eliminar otros elementos del área.",
      "un utilisateur doit interroger un lakehouse sans créer ni supprimer d’autres éléments de l’espace.",
    ),
    options: ["Item-level sharing", "Workspace Admin", "Workspace Member", "Capacity Admin"],
    correctAnswer: "A",
    explanation: l(
      "O compartilhamento no nível do item concede acesso sem ampliar permissões para todo o workspace.",
      "Item-level sharing grants access without broadening permissions across the workspace.",
      "El uso compartido a nivel de elemento concede acceso sin ampliar permisos en toda el área.",
      "Le partage au niveau de l’élément accorde l’accès sans étendre les autorisations à tout l’espace.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/security/permission-model",
  },
  {
    category: MANAGE,
    questionType: "multiple-choice",
    context: l(
      "dados pessoais precisam ser classificados, e investigadores devem identificar quem alterou itens críticos.",
      "personal data must be classified, and investigators must identify who changed critical items.",
      "los datos personales deben clasificarse y los investigadores deben identificar quién cambió elementos críticos.",
      "les données personnelles doivent être classifiées et les enquêteurs doivent identifier qui a modifié les éléments critiques.",
    ),
    options: ["Purview sensitivity labels", "Purview audit logs", "Spark autoscale", "V-Order"],
    correctAnswer: "A,B",
    explanation: l(
      "Rótulos classificam informações; logs de auditoria registram atividades para investigação.",
      "Labels classify information; audit logs record activity for investigation.",
      "Las etiquetas clasifican información; los registros de auditoría guardan actividades para investigación.",
      "Les étiquettes classifient les informations ; les journaux d’audit enregistrent les activités pour les enquêtes.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/governance/information-protection",
  },
  {
    category: MANAGE,
    context: l(
      "uma carga deve iniciar na chegada de um arquivo, passar seu nome a um notebook e copiar apenas após validação.",
      "a load must start when a file arrives, pass its name to a notebook, and copy only after validation.",
      "una carga debe iniciarse al llegar un archivo, pasar su nombre a un notebook y copiar solo después de validar.",
      "un chargement doit démarrer à l’arrivée d’un fichier, transmettre son nom à un notebook et copier uniquement après validation.",
    ),
    options: [
      "Event trigger plus a parameterized pipeline",
      "Scheduled semantic refresh",
      "Manual Dataflow run",
      "Sensitivity label",
    ],
    correctAnswer: "A",
    explanation: l(
      "O gatilho inicia o pipeline; parâmetros e dependências controlam o notebook e a cópia condicional.",
      "The trigger starts the pipeline; parameters and dependencies control the notebook and conditional copy.",
      "El desencadenador inicia la canalización; parámetros y dependencias controlan el notebook y la copia condicional.",
      "Le déclencheur démarre le pipeline ; paramètres et dépendances contrôlent le notebook et la copie conditionnelle.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-runs",
  },

  {
    category: INGEST,
    questionType: "multiple-choice",
    context: l(
      "após a primeira carga, somente linhas novas ou alteradas com base em LastModified devem ser copiadas.",
      "after the first load, only new or changed rows based on LastModified must be copied.",
      "después de la primera carga, solo deben copiarse filas nuevas o modificadas según LastModified.",
      "après le premier chargement, seules les lignes nouvelles ou modifiées selon LastModified doivent être copiées.",
    ),
    options: [
      "Persist a LastModified watermark",
      "Filter between previous and current watermarks",
      "Truncate every run",
      "Disable source indexes",
    ],
    correctAnswer: "A,B",
    explanation: l(
      "O padrão de watermark persiste o último valor e limita a próxima extração ao intervalo ainda não carregado.",
      "The watermark pattern persists the last value and limits the next extraction to the not-yet-loaded interval.",
      "El patrón de marca de agua conserva el último valor y limita la siguiente extracción al intervalo pendiente.",
      "Le modèle de filigrane conserve la dernière valeur et limite l’extraction suivante à l’intervalle non chargé.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-factory/tutorial-incremental-copy-data-warehouse-lakehouse",
  },
  {
    category: INGEST,
    questionType: "ordering",
    context: l(
      "uma dimensão Cliente deve manter histórico completo com chaves substitutas e datas de vigência.",
      "a Customer dimension must retain full history with surrogate keys and effective dates.",
      "una dimensión Cliente debe conservar el historial con claves sustitutas y fechas de vigencia.",
      "une dimension Client doit conserver l’historique avec des clés de substitution et des dates d’effet.",
    ),
    options: [
      "Find current row by business key",
      "Expire current version",
      "Insert new surrogate-key version",
      "Link future facts to new version",
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "O SCD Tipo 2 expira a linha atual, insere nova versão e associa fatos futuros à nova chave.",
      "SCD Type 2 expires the current row, inserts a new version, and links future facts to the new key.",
      "SCD Tipo 2 finaliza la fila actual, inserta una versión nueva y vincula hechos futuros a la nueva clave.",
      "Le SCD de type 2 clôture la ligne actuelle, insère une nouvelle version et associe les faits futurs à la nouvelle clé.",
    ),
    documentationUrl: GUIDE,
  },
  {
    category: INGEST,
    context: l(
      "telemetria do Event Hubs deve ser filtrada, enriquecida e roteada para Eventhouse e lakehouse com baixa latência.",
      "Event Hubs telemetry must be filtered, enriched, and routed to Eventhouse and lakehouse with low latency.",
      "la telemetría de Event Hubs debe filtrarse, enriquecerse y enviarse a Eventhouse y lakehouse con baja latencia.",
      "la télémétrie Event Hubs doit être filtrée, enrichie et acheminée vers Eventhouse et lakehouse avec une faible latence.",
    ),
    options: ["Eventstream", "Deployment pipeline", "SQL database project", "Sensitivity label"],
    correctAnswer: "A",
    explanation: l(
      "Eventstream ingere, transforma e encaminha eventos para múltiplos destinos do Fabric.",
      "Eventstream ingests, transforms, and routes events to multiple Fabric destinations.",
      "Eventstream ingiere, transforma y dirige eventos a varios destinos de Fabric.",
      "Eventstream ingère, transforme et achemine les événements vers plusieurs destinations Fabric.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview",
  },
  {
    category: INGEST,
    context: l(
      "analistas precisam de T-SQL, transações e tabelas relacionais para um modelo dimensional empresarial.",
      "analysts need T-SQL, transactions, and relational tables for an enterprise dimensional model.",
      "los analistas necesitan T-SQL, transacciones y tablas relacionales para un modelo dimensional empresarial.",
      "les analystes ont besoin de T-SQL, de transactions et de tables relationnelles pour un modèle dimensionnel d’entreprise.",
    ),
    options: ["Fabric Warehouse", "Eventhouse", "Eventstream", "Power BI dashboard"],
    correctAnswer: "A",
    explanation: l(
      "Warehouse é otimizado para cargas relacionais e analíticas T-SQL e modelos dimensionais.",
      "Warehouse is optimized for relational, T-SQL analytical workloads and dimensional models.",
      "Warehouse está optimizado para cargas relacionales y analíticas T-SQL y modelos dimensionales.",
      "Warehouse est optimisé pour les charges relationnelles et analytiques T-SQL et les modèles dimensionnels.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing",
  },
  {
    category: INGEST,
    context: l(
      "uma equipe low-code precisa combinar arquivos, alterar tipos e carregar um lakehouse por interface visual.",
      "a low-code team must combine files, change types, and load a lakehouse through a visual interface.",
      "un equipo low-code debe combinar archivos, cambiar tipos y cargar un lakehouse mediante una interfaz visual.",
      "une équipe low-code doit combiner des fichiers, modifier les types et charger un lakehouse via une interface visuelle.",
    ),
    options: ["Dataflow Gen2", "Spark Job Definition", "KQL queryset", "Deployment pipeline"],
    correctAnswer: "A",
    explanation: l(
      "Dataflow Gen2 fornece Power Query Online para transformações visuais e destinos do Fabric.",
      "Dataflow Gen2 provides Power Query Online for visual transformations and Fabric destinations.",
      "Dataflow Gen2 proporciona Power Query Online para transformaciones visuales y destinos de Fabric.",
      "Dataflow Gen2 fournit Power Query Online pour les transformations visuelles et les destinations Fabric.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-overview",
  },
  {
    category: INGEST,
    context: l(
      "dados do ADLS Gen2 devem aparecer no OneLake sem cópia e permanecer gerenciados na origem.",
      "ADLS Gen2 data must appear in OneLake without copying and remain managed at the source.",
      "los datos de ADLS Gen2 deben aparecer en OneLake sin copiarse y seguir administrados en el origen.",
      "les données ADLS Gen2 doivent apparaître dans OneLake sans copie et rester gérées à la source.",
    ),
    options: ["OneLake shortcut", "Full copy activity", "Deployment rule", "Semantic model import"],
    correctAnswer: "A",
    explanation: l(
      "Um atalho cria uma referência virtual aos dados externos e evita duplicação.",
      "A shortcut creates a virtual reference to external data and avoids duplication.",
      "Un acceso directo crea una referencia virtual a datos externos y evita duplicación.",
      "Un raccourci crée une référence virtuelle aux données externes et évite la duplication.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts",
  },
  {
    category: INGEST,
    context: l(
      "consultas KQL frequentes em dados Delta via atalho precisam de menor latência sem cópia manual permanente.",
      "frequent KQL queries over shortcut Delta data need lower latency without a manually maintained permanent copy.",
      "las consultas KQL frecuentes sobre datos Delta mediante acceso directo necesitan menor latencia sin copia permanente manual.",
      "les requêtes KQL fréquentes sur des données Delta via raccourci nécessitent une latence réduite sans copie permanente manuelle.",
    ),
    options: [
      "Query acceleration for OneLake shortcuts",
      "Browser cache",
      "Deployment pipeline",
      "Dynamic data masking",
    ],
    correctAnswer: "A",
    explanation: l(
      "A aceleração armazena em cache e indexa dados do atalho para melhorar consultas KQL.",
      "Query acceleration caches and indexes shortcut data to improve KQL queries.",
      "La aceleración almacena en caché e indexa datos del acceso directo para mejorar KQL.",
      "L’accélération met en cache et indexe les données du raccourci pour améliorer KQL.",
    ),
    documentationUrl: GUIDE,
  },
  {
    category: INGEST,
    context: l(
      "alterações de Azure SQL devem aparecer no Fabric quase em tempo real com configuração mínima de ETL.",
      "Azure SQL changes must appear in Fabric near real time with minimal ETL configuration.",
      "los cambios de Azure SQL deben aparecer en Fabric casi en tiempo real con configuración ETL mínima.",
      "les modifications Azure SQL doivent apparaître dans Fabric presque en temps réel avec une configuration ETL minimale.",
    ),
    options: ["Mirroring", "Daily CSV export", "Deployment pipeline", "Semantic model refresh"],
    correctAnswer: "A",
    explanation: l(
      "Mirroring replica continuamente alterações de fontes compatíveis com baixa latência e pouca manutenção.",
      "Mirroring continuously replicates changes from supported sources with low latency and little maintenance.",
      "Mirroring replica continuamente cambios de orígenes compatibles con baja latencia y poco mantenimiento.",
      "Mirroring réplique en continu les modifications de sources prises en charge avec une faible latence et peu de maintenance.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/database/mirrored-database/overview",
  },
  {
    category: INGEST,
    context: l(
      "arquivos particionados devem ser copiados em paralelo, com repetição apenas das atividades que falharem.",
      "partitioned files must be copied in parallel, retrying only failed activities.",
      "los archivos particionados deben copiarse en paralelo, repitiendo solo las actividades fallidas.",
      "les fichiers partitionnés doivent être copiés en parallèle, en relançant uniquement les activités en échec.",
    ),
    options: [
      "Pipeline with ForEach, Copy, retry, and failure dependencies",
      "Power BI visual",
      "Sensitivity label",
      "Manual notebook run",
    ],
    correctAnswer: "A",
    explanation: l(
      "Pipelines oferecem paralelismo, políticas de repetição e caminhos condicionais para tratar falhas.",
      "Pipelines provide parallelism, retry policies, and conditional paths to handle failures.",
      "Las canalizaciones ofrecen paralelismo, reintentos y rutas condicionales para controlar errores.",
      "Les pipelines offrent le parallélisme, les nouvelles tentatives et les chemins conditionnels pour gérer les échecs.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity",
  },
  {
    category: INGEST,
    questionType: "multiple-choice",
    context: l(
      "eventos podem chegar duplicados e dez minutos atrasados; métricas usam janelas de cinco minutos.",
      "events can arrive duplicated and ten minutes late; metrics use five-minute windows.",
      "los eventos pueden llegar duplicados y con diez minutos de retraso; las métricas usan ventanas de cinco minutos.",
      "les événements peuvent être dupliqués et arriver avec dix minutes de retard ; les métriques utilisent des fenêtres de cinq minutes.",
    ),
    options: [
      "Deduplicate by event key",
      "Configure windows and late-event tolerance",
      "Discard every out-of-order event",
      "Run one daily full load",
    ],
    correctAnswer: "A,B",
    explanation: l(
      "Deduplicação evita contagens repetidas; janelas com tolerância incorporam eventos atrasados dentro do limite.",
      "Deduplication prevents repeated counts; lateness-aware windows include delayed events within the limit.",
      "La deduplicación evita conteos repetidos; las ventanas con tolerancia incluyen eventos tardíos dentro del límite.",
      "La déduplication évite les doubles comptes ; les fenêtres avec tolérance intègrent les événements retardés dans la limite.",
    ),
    documentationUrl: GUIDE,
  },

  {
    category: OPTIMIZE,
    context: l(
      "a equipe precisa de uma visão central de execuções recentes de pipelines, notebooks, Spark jobs e Dataflows.",
      "the team needs a central view of recent pipeline, notebook, Spark job, and Dataflow runs.",
      "el equipo necesita una vista central de ejecuciones recientes de canalizaciones, notebooks, trabajos Spark y Dataflows.",
      "l’équipe a besoin d’une vue centrale des exécutions récentes de pipelines, notebooks, travaux Spark et Dataflows.",
    ),
    options: ["Monitoring hub", "OneLake catalog only", "Deployment pipeline", "Sensitivity label"],
    correctAnswer: "A",
    explanation: l(
      "O hub de monitoramento reúne execuções de vários itens e permite filtrar status, horário e workspace.",
      "The monitoring hub brings together runs from multiple items and filters by status, time, and workspace.",
      "El centro de supervisión reúne ejecuciones de varios elementos y filtra por estado, hora y área.",
      "Le hub de surveillance regroupe les exécutions et filtre par état, heure et espace.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/admin/monitoring-hub",
  },
  {
    category: OPTIMIZE,
    questionType: "ordering",
    context: l(
      "uma atividade Copy falhou depois de processar parte dos dados e não se deve reiniciar todo o pipeline.",
      "a Copy activity failed after processing part of the data and the entire pipeline should not be restarted.",
      "una actividad Copy falló tras procesar parte de los datos y no debe reiniciarse toda la canalización.",
      "une activité Copy a échoué après avoir traité une partie des données et l’ensemble du pipeline ne doit pas être redémarré.",
    ),
    options: [
      "Open failed run history",
      "Inspect activity input/output/error",
      "Fix connection/expression/schema",
      "Rerun from failed activity",
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "Inspecione a execução, corrija a causa e repita seletivamente a partir da atividade com falha.",
      "Inspect the run, fix the cause, and selectively rerun from the failed activity.",
      "Inspeccione la ejecución, corrija la causa y repita selectivamente desde la actividad fallida.",
      "Inspectez l’exécution, corrigez la cause et relancez sélectivement à partir de l’activité en échec.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-factory/monitor-pipeline-runs",
  },
  {
    category: OPTIMIZE,
    questionType: "multiple-choice",
    context: l(
      "um Dataflow Gen2 falha após uma coluna ser renomeada, e a etapa quebrada deve ser identificada.",
      "a Dataflow Gen2 fails after a column is renamed, and the broken step must be identified.",
      "un Dataflow Gen2 falla tras cambiar el nombre de una columna y debe identificarse el paso roto.",
      "un Dataflow Gen2 échoue après le renommage d’une colonne et l’étape défaillante doit être identifiée.",
    ),
    options: [
      "Review refresh history/details",
      "Validate applied steps and schema",
      "Delete the destination",
      "Disable all data types",
    ],
    correctAnswer: "A,B",
    explanation: l(
      "Os detalhes mostram a falha; a validação das etapas e do esquema localiza a referência antiga.",
      "Refresh details expose the failure; validating steps and schema locates the stale reference.",
      "Los detalles muestran el error; validar pasos y esquema localiza la referencia antigua.",
      "Les détails exposent l’échec ; la validation des étapes et du schéma localise l’ancienne référence.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-monitor",
  },
  {
    category: OPTIMIZE,
    context: l(
      "um notebook falha com o conjunto completo porque o driver encerra por falta de memória.",
      "a notebook fails on the full dataset because the driver runs out of memory.",
      "un notebook falla con el conjunto completo porque el controlador se queda sin memoria.",
      "un notebook échoue sur le jeu complet car le pilote manque de mémoire.",
    ),
    options: [
      "Inspect Spark logs and remove large collect/toPandas operations",
      "Increase visual padding",
      "Add a sensitivity label",
      "Convert to dashboard",
    ],
    correctAnswer: "A",
    explanation: l(
      "collect e toPandas movem dados ao driver; logs confirmam a pressão e orientam a correção.",
      "collect and toPandas move data to the driver; logs confirm the pressure and guide remediation.",
      "collect y toPandas mueven datos al controlador; los registros confirman la presión y guían la corrección.",
      "collect et toPandas déplacent les données vers le pilote ; les journaux confirment la pression et guident la correction.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-monitoring",
  },
  {
    category: OPTIMIZE,
    context: l(
      "um Eventhouse recebe menos eventos e o painel de ingestão mostra falhas de mapeamento de colunas.",
      "an Eventhouse receives fewer events and the ingestion dashboard shows column-mapping failures.",
      "un Eventhouse recibe menos eventos y el panel de ingesta muestra errores de asignación de columnas.",
      "un Eventhouse reçoit moins d’événements et le tableau d’ingestion affiche des erreurs de mappage de colonnes.",
    ),
    options: [
      "Review ingestion failures and correct mapping/schema",
      "Create deployment pipeline",
      "Disable retention",
      "Refresh semantic model",
    ],
    correctAnswer: "A",
    explanation: l(
      "Falhas de ingestão registram o motivo; corrigir nomes e tipos de coluna restaura a carga.",
      "Ingestion failures record the reason; correcting column names and types restores ingestion.",
      "Los errores de ingesta registran el motivo; corregir nombres y tipos de columna restaura la carga.",
      "Les échecs d’ingestion enregistrent la cause ; corriger les noms et types de colonnes rétablit l’ingestion.",
    ),
    documentationUrl: GUIDE,
  },
  {
    category: OPTIMIZE,
    context: l(
      "um Eventstream parou de entregar dados após o produtor alterar o formato do evento.",
      "an Eventstream stopped delivering data after the producer changed the event format.",
      "un Eventstream dejó de entregar datos tras cambiar el productor el formato del evento.",
      "un Eventstream a cessé de livrer des données après une modification du format de l’événement.",
    ),
    options: [
      "Inspect runtime errors and update field mapping",
      "Increase report page size",
      "Create RLS role",
      "Run warehouse VACUUM",
    ],
    correctAnswer: "A",
    explanation: l(
      "Erros de runtime revelam incompatibilidades de esquema; o mapeamento deve acompanhar o novo formato.",
      "Runtime errors reveal schema mismatches; field mapping must be updated for the new format.",
      "Los errores de runtime revelan incompatibilidades; el mapeo debe actualizarse al nuevo formato.",
      "Les erreurs d’exécution révèlent les incompatibilités ; le mappage doit être mis à jour.",
    ),
    documentationUrl: GUIDE,
  },
  {
    category: OPTIMIZE,
    context: l(
      "uma consulta T-SQL lenta mostra varredura completa e grande movimentação de dados.",
      "a slow T-SQL query shows a full scan and substantial data movement.",
      "una consulta T-SQL lenta muestra un examen completo y gran movimiento de datos.",
      "une requête T-SQL lente montre un scan complet et d’importants mouvements de données.",
    ),
    options: [
      "Use query insights and reduce scans/data movement",
      "Add report colors",
      "Disable auditing",
      "Apply sensitivity label",
    ],
    correctAnswer: "A",
    explanation: l(
      "Planos e insights localizam scans; filtros antecipados, projeção mínima e joins adequados reduzem trabalho.",
      "Plans and insights locate scans; early filters, minimal projection, and proper joins reduce work.",
      "Los planes e insights localizan exámenes; filtros tempranos, proyección mínima y joins adecuados reducen trabajo.",
      "Les plans et insights localisent les scans ; filtres précoces, projection minimale et jointures adaptées réduisent le travail.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights-view",
  },
  {
    category: OPTIMIZE,
    questionType: "multiple-choice",
    context: l(
      "um atalho retorna acesso negado depois de uma rotação de credenciais na origem.",
      "a shortcut returns access denied after source credentials are rotated.",
      "un acceso directo devuelve acceso denegado tras rotar credenciales del origen.",
      "un raccourci renvoie un accès refusé après la rotation des identifiants de la source.",
    ),
    options: [
      "Validate connection and update credentials",
      "Confirm permissions on source path",
      "Delete lakehouse tables",
      "Disable logs",
    ],
    correctAnswer: "A,B",
    explanation: l(
      "Atalhos dependem de conexão válida e autorização no caminho externo; ambos devem ser verificados.",
      "Shortcuts depend on a valid connection and authorization to the external path; both must be checked.",
      "Los accesos directos dependen de conexión válida y autorización en la ruta externa; ambos deben revisarse.",
      "Les raccourcis dépendent d’une connexion valide et de l’autorisation sur le chemin externe ; les deux doivent être vérifiés.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts",
  },
  {
    category: OPTIMIZE,
    context: l(
      "uma tabela Delta recebe milhares de pequenos arquivos e as consultas degradam com o tempo.",
      "a Delta table receives thousands of small files and query performance degrades over time.",
      "una tabla Delta recibe miles de archivos pequeños y las consultas empeoran con el tiempo.",
      "une table Delta reçoit des milliers de petits fichiers et les performances se dégradent.",
    ),
    options: [
      "Run OPTIMIZE/compaction and use V-Order",
      "Create more small files",
      "Disable Delta log",
      "Move to Power BI visual",
    ],
    correctAnswer: "A",
    explanation: l(
      "A compactação reduz pequenos arquivos; V-Order melhora a organização física para leitura analítica.",
      "Compaction reduces small files; V-Order improves physical organization for analytical reads.",
      "La compactación reduce archivos pequeños; V-Order mejora la organización física para lecturas analíticas.",
      "La compaction réduit les petits fichiers ; V-Order améliore l’organisation physique pour les lectures analytiques.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-table-maintenance",
  },
  {
    category: OPTIMIZE,
    context: l(
      "um job Spark une uma tabela de fatos enorme a uma dimensão de poucos megabytes e causa shuffle excessivo.",
      "a Spark job joins a huge fact table with a dimension of a few megabytes and causes excessive shuffle.",
      "un trabajo Spark une una tabla de hechos enorme con una dimensión pequeña y causa shuffle excesivo.",
      "un travail Spark joint une énorme table de faits à une petite dimension et provoque un shuffle excessif.",
    ),
    options: [
      "Broadcast the small dimension",
      "Collect the fact table to driver",
      "Convert all columns to string",
      "Disable partitioning",
    ],
    correctAnswer: "A",
    explanation: l(
      "Broadcast distribui a pequena dimensão aos executores e evita o shuffle da grande tabela.",
      "Broadcast sends the small dimension to executors and avoids shuffling the large table.",
      "Broadcast distribuye la dimensión pequeña a los ejecutores y evita el shuffle de la tabla grande.",
      "Broadcast distribue la petite dimension aux exécuteurs et évite le shuffle de la grande table.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-best-practices",
  },
];

const keys = ["A", "B", "C", "D"];
const render = (frame: L, context: L): L => ({
  "pt-br": frame["pt-br"].replace("{x}", context["pt-br"]),
  "en-us": frame["en-us"].replace("{x}", context["en-us"]),
  es: frame.es.replace("{x}", context.es),
  fr: frame.fr.replace("{x}", context.fr),
});

export const dp700ExpandedQuestions: Question[] = blueprints.flatMap((blueprint, index) =>
  frames.map((frame, variant) => {
    const questionType = blueprint.questionType ?? "single-choice";
    return {
      id: 710000 + index * frames.length + variant,
      certification: "DP-700" as const,
      category: blueprint.category,
      questionType,
      scenario: render(frame, blueprint.context),
      question: prompts[questionType],
      options: blueprint.options.map((value, optionIndex) => ({
        key: keys[optionIndex],
        text: l(value, value, value, value),
      })),
      correctAnswer: blueprint.correctAnswer,
      explanation: blueprint.explanation,
      documentationUrl: blueprint.documentationUrl,
    };
  }),
);
