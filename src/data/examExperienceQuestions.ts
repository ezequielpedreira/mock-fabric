import type { CaseStudy, Language, Question } from "./questions";

type LocalizedText = Record<Language, string>;

const l = (pt: string, en: string, es: string, fr: string): LocalizedText => ({
  "pt-br": pt,
  "en-us": en,
  es,
  fr,
});

const option = (key: string, text: LocalizedText) => ({ key, text });

const retailCaseStudy: CaseStudy = {
  id: "fabrikam-retail",
  title: l(
    "Estudo de caso — Fabrikam Retail",
    "Case study — Fabrikam Retail",
    "Caso práctico — Fabrikam Retail",
    "Étude de cas — Fabrikam Retail",
  ),
  overview: l(
    "A Fabrikam opera 120 lojas em três regiões e está consolidando sua plataforma analítica no Microsoft Fabric.",
    "Fabrikam operates 120 stores in three regions and is consolidating its analytics platform in Microsoft Fabric.",
    "Fabrikam opera 120 tiendas en tres regiones y está consolidando su plataforma analítica en Microsoft Fabric.",
    "Fabrikam exploite 120 magasins dans trois régions et consolide sa plateforme analytique dans Microsoft Fabric.",
  ),
  environment: l(
    "Arquivos Parquet históricos estão no ADLS Gen2. O ERP financeiro permanece no SQL Server local. A solução possui os workspaces Dev, Test e Prod, o lakehouse RetailLake, o warehouse FinanceDW e o modelo semântico ExecModel.",
    "Historical Parquet files are in ADLS Gen2. The finance ERP remains on an on-premises SQL Server. The solution has Dev, Test, and Prod workspaces, the RetailLake lakehouse, the FinanceDW warehouse, and the ExecModel semantic model.",
    "Los archivos Parquet históricos están en ADLS Gen2. El ERP financiero permanece en SQL Server local. La solución tiene áreas de trabajo Dev, Test y Prod, el lakehouse RetailLake, el warehouse FinanceDW y el modelo semántico ExecModel.",
    "Les fichiers Parquet historiques sont dans ADLS Gen2. L’ERP financier reste sur SQL Server local. La solution comprend les espaces Dev, Test et Prod, le lakehouse RetailLake, l’entrepôt FinanceDW et le modèle sémantique ExecModel.",
  ),
  requirements: l(
    "Evitar cópias desnecessárias dos arquivos do ADLS; restringir gerentes às linhas de sua região; ocultar colunas de folha de pagamento dos analistas; promover alterações por Git e pipelines de implantação; maximizar o uso do Direct Lake.",
    "Avoid unnecessary copies of ADLS files; restrict managers to rows for their region; hide payroll columns from analysts; promote changes through Git and deployment pipelines; maximize Direct Lake usage.",
    "Evitar copias innecesarias de los archivos de ADLS; restringir a los gerentes a las filas de su región; ocultar columnas de nómina a los analistas; promover cambios mediante Git y canalizaciones de implementación; maximizar Direct Lake.",
    "Éviter les copies inutiles des fichiers ADLS ; limiter les responsables aux lignes de leur région ; masquer les colonnes de paie aux analystes ; promouvoir les changements via Git et les pipelines de déploiement ; maximiser Direct Lake.",
  ),
};

const fleetCaseStudy: CaseStudy = {
  id: "contoso-fleet",
  title: l(
    "Estudo de caso — Contoso Fleet",
    "Case study — Contoso Fleet",
    "Caso práctico — Contoso Fleet",
    "Étude de cas — Contoso Fleet",
  ),
  overview: l(
    "A Contoso monitora 40 mil veículos e precisa combinar telemetria em tempo quase real com dados relacionais de manutenção.",
    "Contoso monitors 40,000 vehicles and must combine near-real-time telemetry with relational maintenance data.",
    "Contoso supervisa 40 000 vehículos y debe combinar telemetría casi en tiempo real con datos relacionales de mantenimiento.",
    "Contoso surveille 40 000 véhicules et doit combiner la télémétrie quasi temps réel avec les données relationnelles de maintenance.",
  ),
  environment: l(
    "Os eventos chegam continuamente com DeviceId, Timestamp, Temperature e Speed. Ordens de serviço e peças são mantidas em tabelas relacionais. Analistas usam KQL e T-SQL; executivos consomem relatórios Power BI.",
    "Events arrive continuously with DeviceId, Timestamp, Temperature, and Speed. Work orders and parts are kept in relational tables. Analysts use KQL and T-SQL; executives consume Power BI reports.",
    "Los eventos llegan continuamente con DeviceId, Timestamp, Temperature y Speed. Las órdenes de servicio y piezas se mantienen en tablas relacionales. Los analistas usan KQL y T-SQL; los ejecutivos consumen informes de Power BI.",
    "Les événements arrivent en continu avec DeviceId, Timestamp, Temperature et Speed. Les ordres de travail et les pièces sont conservés dans des tables relationnelles. Les analystes utilisent KQL et T-SQL ; les dirigeants consultent des rapports Power BI.",
  ),
  requirements: l(
    "Detectar anomalias em minutos; manter integridade relacional nas ordens de serviço; reduzir a latência dos relatórios; permitir análise por veículo, oficina, região e período.",
    "Detect anomalies within minutes; preserve relational integrity for work orders; reduce report latency; enable analysis by vehicle, service center, region, and period.",
    "Detectar anomalías en minutos; mantener la integridad relacional de las órdenes de servicio; reducir la latencia de los informes; permitir análisis por vehículo, taller, región y período.",
    "Détecter les anomalies en quelques minutes ; préserver l’intégrité relationnelle des ordres de travail ; réduire la latence des rapports ; permettre l’analyse par véhicule, atelier, région et période.",
  ),
};

export const examExperienceQuestions: Question[] = [
  {
    id: 168,
    category: "Obter Dados",
    questionType: "single-choice",
    caseStudy: retailCaseStudy,
    scenario: l(
      "Considere o requisito de evitar duplicação dos arquivos históricos do ADLS Gen2.",
      "Consider the requirement to avoid duplicating the historical ADLS Gen2 files.",
      "Considere el requisito de evitar la duplicación de los archivos históricos de ADLS Gen2.",
      "Considérez l’exigence visant à éviter la duplication des fichiers historiques ADLS Gen2.",
    ),
    question: l(
      "Como disponibilizar os arquivos no RetailLake com o menor movimento de dados?",
      "How should the files be exposed in RetailLake with the least data movement?",
      "¿Cómo se deben exponer los archivos en RetailLake con el menor movimiento de datos?",
      "Comment exposer les fichiers dans RetailLake avec le moins de déplacement de données ?",
    ),
    options: [
      option(
        "A",
        l(
          "Criar um atalho do OneLake para o ADLS Gen2",
          "Create a OneLake shortcut to ADLS Gen2",
          "Crear un acceso directo de OneLake a ADLS Gen2",
          "Créer un raccourci OneLake vers ADLS Gen2",
        ),
      ),
      option(
        "B",
        l(
          "Copiar diariamente os arquivos com um pipeline",
          "Copy the files daily with a pipeline",
          "Copiar diariamente los archivos con una canalización",
          "Copier les fichiers chaque jour avec un pipeline",
        ),
      ),
      option(
        "C",
        l(
          "Importar os arquivos para um dataflow Gen2",
          "Import the files into a Dataflow Gen2",
          "Importar los archivos a un Dataflow Gen2",
          "Importer les fichiers dans un Dataflow Gen2",
        ),
      ),
      option(
        "D",
        l(
          "Criar uma réplica do storage em outra região",
          "Create a storage replica in another region",
          "Crear una réplica del almacenamiento en otra región",
          "Créer une réplique du stockage dans une autre région",
        ),
      ),
    ],
    correctAnswer: "A",
    explanation: l(
      "Um atalho do OneLake referencia os dados externos sem copiá-los, reduzindo movimentação e duplicação.",
      "A OneLake shortcut references external data without copying it, reducing movement and duplication.",
      "Un acceso directo de OneLake referencia datos externos sin copiarlos, reduciendo el movimiento y la duplicación.",
      "Un raccourci OneLake référence les données externes sans les copier, ce qui réduit les déplacements et la duplication.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts",
  },
  {
    id: 169,
    category: "Segurança e Governança",
    questionType: "multiple-choice",
    caseStudy: retailCaseStudy,
    scenario: l(
      "O ExecModel contém vendas por região e uma tabela com detalhes de folha de pagamento.",
      "ExecModel contains sales by region and a table with payroll details.",
      "ExecModel contiene ventas por región y una tabla con detalles de nómina.",
      "ExecModel contient les ventes par région et une table avec les détails de paie.",
    ),
    question: l(
      "Quais dois controles devem ser usados? Selecione todas as respostas aplicáveis.",
      "Which two controls should be used? Select all that apply.",
      "¿Qué dos controles se deben usar? Seleccione todas las respuestas aplicables.",
      "Quels sont les deux contrôles à utiliser ? Sélectionnez toutes les réponses applicables.",
    ),
    options: [
      option(
        "A",
        l(
          "RLS para filtrar as linhas por região",
          "RLS to filter rows by region",
          "RLS para filtrar filas por región",
          "RLS pour filtrer les lignes par région",
        ),
      ),
      option(
        "B",
        l(
          "Função Viewer do workspace para cada região",
          "Workspace Viewer role for each region",
          "Rol Viewer del área de trabajo para cada región",
          "Rôle Viewer de l’espace de travail pour chaque région",
        ),
      ),
      option(
        "C",
        l(
          "OLS para ocultar a tabela ou colunas de folha",
          "OLS to hide the payroll table or columns",
          "OLS para ocultar la tabla o columnas de nómina",
          "OLS pour masquer la table ou les colonnes de paie",
        ),
      ),
      option(
        "D",
        l(
          "Rótulo de confidencialidade para filtrar linhas",
          "Sensitivity label to filter rows",
          "Etiqueta de confidencialidad para filtrar filas",
          "Étiquette de confidentialité pour filtrer les lignes",
        ),
      ),
    ],
    correctAnswer: "A,C",
    explanation: l(
      "RLS restringe linhas conforme a identidade; OLS protege tabelas ou colunas. Funções do workspace e rótulos não substituem esses filtros do modelo.",
      "RLS restricts rows by identity; OLS protects tables or columns. Workspace roles and labels do not replace model-level filters.",
      "RLS restringe filas según la identidad; OLS protege tablas o columnas. Los roles del área de trabajo y las etiquetas no sustituyen estos filtros.",
      "RLS limite les lignes selon l’identité ; OLS protège les tables ou colonnes. Les rôles d’espace et les étiquettes ne remplacent pas ces filtres.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security",
  },
  {
    id: 170,
    category: "Ciclo de Vida",
    questionType: "ordering",
    caseStudy: retailCaseStudy,
    scenario: l(
      "A equipe precisa versionar o conteúdo e promovê-lo de Dev até Prod.",
      "The team must version the content and promote it from Dev to Prod.",
      "El equipo debe versionar el contenido y promoverlo de Dev a Prod.",
      "L’équipe doit versionner le contenu et le promouvoir de Dev vers Prod.",
    ),
    question: l(
      "Ordene as ações do primeiro ao último passo.",
      "Order the actions from first to last.",
      "Ordene las acciones del primer al último paso.",
      "Classez les actions de la première à la dernière étape.",
    ),
    options: [
      option(
        "A",
        l(
          "Conectar o workspace Dev a um repositório e branch Git",
          "Connect the Dev workspace to a Git repository and branch",
          "Conectar el área Dev a un repositorio y rama Git",
          "Connecter l’espace Dev à un dépôt et une branche Git",
        ),
      ),
      option(
        "B",
        l(
          "Sincronizar e confirmar as alterações no repositório",
          "Synchronize and commit the changes to the repository",
          "Sincronizar y confirmar los cambios en el repositorio",
          "Synchroniser et valider les changements dans le dépôt",
        ),
      ),
      option(
        "C",
        l(
          "Atribuir Dev, Test e Prod aos estágios do pipeline",
          "Assign Dev, Test, and Prod to deployment pipeline stages",
          "Asignar Dev, Test y Prod a las etapas de la canalización",
          "Affecter Dev, Test et Prod aux étapes du pipeline",
        ),
      ),
      option(
        "D",
        l(
          "Configurar regras, implantar e validar o conteúdo",
          "Configure rules, deploy, and validate the content",
          "Configurar reglas, implementar y validar el contenido",
          "Configurer les règles, déployer et valider le contenu",
        ),
      ),
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "Primeiro estabeleça o controle de versão e confirme o estado desejado; depois associe os workspaces ao pipeline, configure regras e promova o conteúdo.",
      "First establish version control and commit the desired state; then associate workspaces with the pipeline, configure rules, and promote content.",
      "Primero establezca el control de versiones y confirme el estado deseado; después asocie las áreas a la canalización, configure reglas y promueva el contenido.",
      "Établissez d’abord le contrôle de version et validez l’état souhaité ; associez ensuite les espaces au pipeline, configurez les règles et promouvez le contenu.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/get-started-with-deployment-pipelines",
  },
  {
    id: 171,
    category: "Projetar Modelos Semânticos",
    questionType: "single-choice",
    caseStudy: retailCaseStudy,
    scenario: l(
      "O ExecModel deve consultar diretamente as tabelas Delta do RetailLake com baixa latência e sem importação agendada.",
      "ExecModel must query the RetailLake Delta tables directly with low latency and no scheduled import.",
      "ExecModel debe consultar directamente las tablas Delta de RetailLake con baja latencia y sin importación programada.",
      "ExecModel doit interroger directement les tables Delta de RetailLake avec une faible latence et sans importation planifiée.",
    ),
    question: l(
      "Qual modo de armazenamento atende melhor ao requisito?",
      "Which storage mode best meets the requirement?",
      "¿Qué modo de almacenamiento cumple mejor el requisito?",
      "Quel mode de stockage répond le mieux à l’exigence ?",
    ),
    options: [
      option("A", l("Importação", "Import", "Importación", "Importation")),
      option("B", l("DirectQuery", "DirectQuery", "DirectQuery", "DirectQuery")),
      option(
        "C",
        l(
          "Direct Lake no OneLake",
          "Direct Lake on OneLake",
          "Direct Lake en OneLake",
          "Direct Lake sur OneLake",
        ),
      ),
      option(
        "D",
        l(
          "Conexão dinâmica a outro modelo",
          "Live connection to another model",
          "Conexión en vivo a otro modelo",
          "Connexion active à un autre modèle",
        ),
      ),
    ],
    correctAnswer: "C",
    explanation: l(
      "Direct Lake no OneLake lê tabelas Delta diretamente, combinando desempenho próximo ao modo Import com baixa latência de atualização.",
      "Direct Lake on OneLake reads Delta tables directly, combining near-Import performance with low refresh latency.",
      "Direct Lake en OneLake lee las tablas Delta directamente, combinando rendimiento cercano a Import con baja latencia de actualización.",
      "Direct Lake sur OneLake lit directement les tables Delta, combinant des performances proches du mode Import et une faible latence d’actualisation.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
  },
  {
    id: 172,
    category: "Obter Dados",
    questionType: "multiple-choice",
    caseStudy: fleetCaseStudy,
    scenario: l(
      "A arquitetura precisa separar telemetria de alta velocidade dos registros transacionais.",
      "The architecture must separate high-velocity telemetry from transactional records.",
      "La arquitectura debe separar la telemetría de alta velocidad de los registros transaccionales.",
      "L’architecture doit séparer la télémétrie à haute vélocité des enregistrements transactionnels.",
    ),
    question: l(
      "Quais dois armazenamentos devem ser usados? Selecione todas as respostas aplicáveis.",
      "Which two stores should be used? Select all that apply.",
      "¿Qué dos almacenes se deben usar? Seleccione todas las respuestas aplicables.",
      "Quels sont les deux stockages à utiliser ? Sélectionnez toutes les réponses applicables.",
    ),
    options: [
      option(
        "A",
        l(
          "Eventhouse para a telemetria",
          "Eventhouse for telemetry",
          "Eventhouse para la telemetría",
          "Eventhouse pour la télémétrie",
        ),
      ),
      option(
        "B",
        l(
          "Dataflow Gen2 para servir consultas em tempo real",
          "Dataflow Gen2 to serve real-time queries",
          "Dataflow Gen2 para servir consultas en tiempo real",
          "Dataflow Gen2 pour servir les requêtes temps réel",
        ),
      ),
      option(
        "C",
        l(
          "Warehouse para ordens de serviço e peças",
          "Warehouse for work orders and parts",
          "Warehouse para órdenes de servicio y piezas",
          "Warehouse pour les ordres de travail et les pièces",
        ),
      ),
      option(
        "D",
        l(
          "Modelo semântico para substituir o armazenamento dos eventos",
          "Semantic model to replace event storage",
          "Modelo semántico para sustituir el almacenamiento de eventos",
          "Modèle sémantique pour remplacer le stockage des événements",
        ),
      ),
    ],
    correctAnswer: "A,C",
    explanation: l(
      "Eventhouse é otimizado para eventos e KQL; Warehouse atende dados relacionais e consultas T-SQL com integridade estruturada.",
      "Eventhouse is optimized for events and KQL; Warehouse serves relational data and T-SQL queries with structured integrity.",
      "Eventhouse está optimizado para eventos y KQL; Warehouse sirve datos relacionales y consultas T-SQL con integridad estructurada.",
      "Eventhouse est optimisé pour les événements et KQL ; Warehouse sert les données relationnelles et les requêtes T-SQL avec une intégrité structurée.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/eventhouse",
  },
  {
    id: 173,
    category: "Consultar e Analisar",
    questionType: "ordering",
    caseStudy: fleetCaseStudy,
    scenario: l(
      "Você precisa calcular a temperatura média por veículo na última hora e listar os maiores valores primeiro.",
      "You need to calculate average temperature by vehicle for the last hour and list the highest values first.",
      "Debe calcular la temperatura promedio por vehículo durante la última hora y mostrar primero los valores más altos.",
      "Vous devez calculer la température moyenne par véhicule sur la dernière heure et afficher d’abord les valeurs les plus élevées.",
    ),
    question: l(
      "Ordene os blocos para formar a consulta KQL.",
      "Order the blocks to form the KQL query.",
      "Ordene los bloques para formar la consulta KQL.",
      "Classez les blocs pour former la requête KQL.",
    ),
    options: [
      option("A", l("TelemetryEvents", "TelemetryEvents", "TelemetryEvents", "TelemetryEvents")),
      option(
        "B",
        l(
          "| where Timestamp > ago(1h)",
          "| where Timestamp > ago(1h)",
          "| where Timestamp > ago(1h)",
          "| where Timestamp > ago(1h)",
        ),
      ),
      option(
        "C",
        l(
          "| summarize AvgTemp = avg(Temperature) by DeviceId",
          "| summarize AvgTemp = avg(Temperature) by DeviceId",
          "| summarize AvgTemp = avg(Temperature) by DeviceId",
          "| summarize AvgTemp = avg(Temperature) by DeviceId",
        ),
      ),
      option(
        "D",
        l(
          "| order by AvgTemp desc",
          "| order by AvgTemp desc",
          "| order by AvgTemp desc",
          "| order by AvgTemp desc",
        ),
      ),
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "KQL inicia na tabela, filtra o período, agrega por dispositivo e só então ordena o resultado agregado.",
      "KQL starts from the table, filters the time range, aggregates by device, and then orders the aggregated result.",
      "KQL comienza en la tabla, filtra el período, agrega por dispositivo y después ordena el resultado agregado.",
      "KQL part de la table, filtre la période, agrège par appareil, puis trie le résultat agrégé.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/kusto/query/tutorials/learn-common-operators",
  },
  {
    id: 174,
    category: "Projetar Modelos Semânticos",
    questionType: "single-choice",
    caseStudy: fleetCaseStudy,
    scenario: l(
      "Um veículo pode ser atendido por várias oficinas e uma oficina atende vários veículos ao longo do tempo.",
      "A vehicle can be serviced by multiple service centers, and a service center handles multiple vehicles over time.",
      "Un vehículo puede ser atendido por varios talleres y un taller atiende varios vehículos a lo largo del tiempo.",
      "Un véhicule peut être pris en charge par plusieurs ateliers, et un atelier dessert plusieurs véhicules au fil du temps.",
    ),
    question: l(
      "Como modelar essa relação mantendo um esquema estrela?",
      "How should this relationship be modeled while preserving a star schema?",
      "¿Cómo se debe modelar esta relación manteniendo un esquema estrella?",
      "Comment modéliser cette relation tout en conservant un schéma en étoile ?",
    ),
    options: [
      option(
        "A",
        l(
          "Relacionamento bidirecional direto entre as duas dimensões",
          "Direct bidirectional relationship between the two dimensions",
          "Relación bidireccional directa entre las dos dimensiones",
          "Relation bidirectionnelle directe entre les deux dimensions",
        ),
      ),
      option(
        "B",
        l(
          "Tabela ponte com chaves de veículo e oficina",
          "Bridge table with vehicle and service-center keys",
          "Tabla puente con claves de vehículo y taller",
          "Table de pont avec les clés du véhicule et de l’atelier",
        ),
      ),
      option(
        "C",
        l(
          "Mesclar todas as colunas na tabela fato",
          "Merge every column into the fact table",
          "Combinar todas las columnas en la tabla de hechos",
          "Fusionner toutes les colonnes dans la table de faits",
        ),
      ),
      option(
        "D",
        l(
          "Criar uma tabela calculada sem relacionamentos",
          "Create an unrelated calculated table",
          "Crear una tabla calculada sin relaciones",
          "Créer une table calculée sans relations",
        ),
      ),
    ],
    correctAnswer: "B",
    explanation: l(
      "Uma tabela ponte resolve a relação muitos-para-muitos de forma controlada e mantém dimensões e fatos com granularidade clara.",
      "A bridge table resolves the many-to-many relationship in a controlled way while keeping dimensions and facts at clear grains.",
      "Una tabla puente resuelve la relación muchos a muchos de forma controlada y mantiene dimensiones y hechos con granularidad clara.",
      "Une table de pont résout la relation plusieurs-à-plusieurs de manière contrôlée tout en conservant une granularité claire.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many",
  },
  {
    id: 175,
    category: "Otimizar Modelos Semânticos",
    questionType: "multiple-choice",
    caseStudy: fleetCaseStudy,
    scenario: l(
      "Os relatórios consultam bilhões de eventos Delta e precisam refletir novos dados rapidamente.",
      "Reports query billions of Delta events and must reflect new data quickly.",
      "Los informes consultan miles de millones de eventos Delta y deben reflejar nuevos datos rápidamente.",
      "Les rapports interrogent des milliards d’événements Delta et doivent refléter rapidement les nouvelles données.",
    ),
    question: l(
      "Quais duas ações melhoram o desempenho sem criar um processo de importação completo?",
      "Which two actions improve performance without creating a full import process?",
      "¿Qué dos acciones mejoran el rendimiento sin crear un proceso de importación completo?",
      "Quelles sont les deux actions qui améliorent les performances sans créer un processus d’importation complet ?",
    ),
    options: [
      option(
        "A",
        l(
          "Usar Direct Lake para as tabelas Delta",
          "Use Direct Lake for the Delta tables",
          "Usar Direct Lake para las tablas Delta",
          "Utiliser Direct Lake pour les tables Delta",
        ),
      ),
      option(
        "B",
        l(
          "Converter o modelo inteiro para DirectQuery",
          "Convert the entire model to DirectQuery",
          "Convertir todo el modelo a DirectQuery",
          "Convertir tout le modèle en DirectQuery",
        ),
      ),
      option(
        "C",
        l(
          "Adicionar colunas de texto de alta cardinalidade ao fato",
          "Add high-cardinality text columns to the fact",
          "Agregar columnas de texto de alta cardinalidad a la tabla de hechos",
          "Ajouter des colonnes texte à forte cardinalité à la table de faits",
        ),
      ),
      option(
        "D",
        l(
          "Otimizar as tabelas Delta com V-Order",
          "Optimize the Delta tables with V-Order",
          "Optimizar las tablas Delta con V-Order",
          "Optimiser les tables Delta avec V-Order",
        ),
      ),
    ],
    correctAnswer: "A,D",
    explanation: l(
      "Direct Lake reduz a latência sem importação tradicional, enquanto V-Order melhora a leitura dos arquivos Delta para cargas analíticas.",
      "Direct Lake reduces latency without traditional import, while V-Order improves Delta file reads for analytics workloads.",
      "Direct Lake reduce la latencia sin importación tradicional, mientras V-Order mejora la lectura de archivos Delta para cargas analíticas.",
      "Direct Lake réduit la latence sans importation traditionnelle, tandis que V-Order améliore la lecture des fichiers Delta pour les charges analytiques.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order",
  },
  {
    id: 176,
    category: "Otimizar Modelos Semânticos",
    questionType: "ordering",
    scenario: l(
      "Um modelo Import contém cinco anos de vendas e deve atualizar diariamente apenas os últimos dez dias.",
      "An Import model contains five years of sales and should refresh only the last ten days each day.",
      "Un modelo Import contiene cinco años de ventas y debe actualizar diariamente solo los últimos diez días.",
      "Un modèle Import contient cinq années de ventes et ne doit actualiser chaque jour que les dix derniers jours.",
    ),
    question: l(
      "Ordene as etapas para configurar a atualização incremental.",
      "Order the steps to configure incremental refresh.",
      "Ordene los pasos para configurar la actualización incremental.",
      "Classez les étapes pour configurer l’actualisation incrémentielle.",
    ),
    options: [
      option(
        "A",
        l(
          "Criar os parâmetros DateTime RangeStart e RangeEnd",
          "Create DateTime parameters RangeStart and RangeEnd",
          "Crear los parámetros DateTime RangeStart y RangeEnd",
          "Créer les paramètres DateTime RangeStart et RangeEnd",
        ),
      ),
      option(
        "B",
        l(
          "Filtrar a coluna de data usando os dois parâmetros",
          "Filter the date column using both parameters",
          "Filtrar la columna de fecha usando ambos parámetros",
          "Filtrer la colonne de date avec les deux paramètres",
        ),
      ),
      option(
        "C",
        l(
          "Definir a política de armazenamento e atualização incremental",
          "Define the incremental storage and refresh policy",
          "Definir la política de almacenamiento y actualización incremental",
          "Définir la stratégie de stockage et d’actualisation incrémentielle",
        ),
      ),
      option(
        "D",
        l(
          "Publicar e executar a primeira atualização",
          "Publish and run the initial refresh",
          "Publicar y ejecutar la primera actualización",
          "Publier et exécuter la première actualisation",
        ),
      ),
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "Os parâmetros e o filtro precisam existir antes da política; após publicar, a primeira atualização cria as partições.",
      "The parameters and filter must exist before the policy; after publishing, the first refresh creates the partitions.",
      "Los parámetros y el filtro deben existir antes de la política; tras publicar, la primera actualización crea las particiones.",
      "Les paramètres et le filtre doivent exister avant la stratégie ; après publication, la première actualisation crée les partitions.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-configure",
  },
  {
    id: 177,
    category: "Segurança e Governança",
    questionType: "multiple-choice",
    scenario: l(
      "Gerentes regionais devem abrir relatórios publicados, mas não podem editar conteúdo nem ver dados de outras regiões.",
      "Regional managers must open published reports but cannot edit content or see data from other regions.",
      "Los gerentes regionales deben abrir informes publicados, pero no pueden editar contenido ni ver datos de otras regiones.",
      "Les responsables régionaux doivent ouvrir les rapports publiés, sans pouvoir modifier le contenu ni voir les données des autres régions.",
    ),
    question: l(
      "Quais duas configurações devem ser combinadas?",
      "Which two configurations should be combined?",
      "¿Qué dos configuraciones se deben combinar?",
      "Quelles sont les deux configurations à combiner ?",
    ),
    options: [
      option(
        "A",
        l(
          "Função Contributor do workspace",
          "Workspace Contributor role",
          "Rol Contributor del área de trabajo",
          "Rôle Contributor de l’espace de travail",
        ),
      ),
      option(
        "B",
        l(
          "Função Viewer ou acesso pelo aplicativo",
          "Viewer role or app access",
          "Rol Viewer o acceso mediante la aplicación",
          "Rôle Viewer ou accès via l’application",
        ),
      ),
      option(
        "C",
        l(
          "OLS em todas as medidas",
          "OLS on every measure",
          "OLS en todas las medidas",
          "OLS sur toutes les mesures",
        ),
      ),
      option(
        "D",
        l(
          "RLS dinâmico usando a identidade do usuário",
          "Dynamic RLS using user identity",
          "RLS dinámico usando la identidad del usuario",
          "RLS dynamique utilisant l’identité de l’utilisateur",
        ),
      ),
    ],
    correctAnswer: "B,D",
    explanation: l(
      "Viewer ou o aplicativo fornece consumo sem edição; RLS dinâmico restringe as linhas pela identidade do gerente.",
      "Viewer or app access provides consumption without editing; dynamic RLS restricts rows by the manager's identity.",
      "Viewer o la aplicación permite consumir sin editar; RLS dinámico restringe las filas según la identidad del gerente.",
      "Viewer ou l’application permet la consultation sans modification ; RLS dynamique limite les lignes selon l’identité du responsable.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls",
  },
  {
    id: 178,
    category: "Consultar e Analisar",
    questionType: "ordering",
    scenario: l(
      "Você precisa consultar eventos críticos, calcular a duração em minutos e retornar somente DeviceId e DurationMinutes.",
      "You need to query critical events, calculate duration in minutes, and return only DeviceId and DurationMinutes.",
      "Debe consultar eventos críticos, calcular la duración en minutos y devolver solo DeviceId y DurationMinutes.",
      "Vous devez interroger les événements critiques, calculer la durée en minutes et retourner uniquement DeviceId et DurationMinutes.",
    ),
    question: l(
      "Ordene os blocos da consulta KQL.",
      "Order the KQL query blocks.",
      "Ordene los bloques de la consulta KQL.",
      "Classez les blocs de la requête KQL.",
    ),
    options: [
      option("A", l("Events", "Events", "Events", "Events")),
      option(
        "B",
        l(
          "| where Severity == 'Critical'",
          "| where Severity == 'Critical'",
          "| where Severity == 'Critical'",
          "| where Severity == 'Critical'",
        ),
      ),
      option(
        "C",
        l(
          "| extend DurationMinutes = datetime_diff('minute', EndTime, StartTime)",
          "| extend DurationMinutes = datetime_diff('minute', EndTime, StartTime)",
          "| extend DurationMinutes = datetime_diff('minute', EndTime, StartTime)",
          "| extend DurationMinutes = datetime_diff('minute', EndTime, StartTime)",
        ),
      ),
      option(
        "D",
        l(
          "| project DeviceId, DurationMinutes",
          "| project DeviceId, DurationMinutes",
          "| project DeviceId, DurationMinutes",
          "| project DeviceId, DurationMinutes",
        ),
      ),
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "A consulta inicia na tabela, filtra, cria a coluna calculada com extend e limita a saída com project.",
      "The query starts at the table, filters, creates the calculated column with extend, and limits output with project.",
      "La consulta comienza en la tabla, filtra, crea la columna calculada con extend y limita la salida con project.",
      "La requête part de la table, filtre, crée la colonne calculée avec extend, puis limite la sortie avec project.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/kusto/query/extend-operator",
  },
  {
    id: 179,
    category: "Obter Dados",
    questionType: "multiple-choice",
    scenario: l(
      "Uma equipe precisa analisar tabelas Delta mantidas por outra unidade em um lakehouse diferente, sem copiar os dados.",
      "A team must analyze Delta tables maintained by another unit in a different lakehouse without copying the data.",
      "Un equipo debe analizar tablas Delta mantenidas por otra unidad en un lakehouse diferente sin copiar los datos.",
      "Une équipe doit analyser des tables Delta gérées par une autre unité dans un autre lakehouse sans copier les données.",
    ),
    question: l(
      "Quais duas ações são necessárias?",
      "Which two actions are required?",
      "¿Qué dos acciones son necesarias?",
      "Quelles sont les deux actions nécessaires ?",
    ),
    options: [
      option(
        "A",
        l(
          "Criar um atalho do OneLake no lakehouse consumidor",
          "Create a OneLake shortcut in the consuming lakehouse",
          "Crear un acceso directo de OneLake en el lakehouse consumidor",
          "Créer un raccourci OneLake dans le lakehouse consommateur",
        ),
      ),
      option(
        "B",
        l(
          "Exportar os dados para CSV diariamente",
          "Export the data to CSV daily",
          "Exportar los datos a CSV diariamente",
          "Exporter les données en CSV chaque jour",
        ),
      ),
      option(
        "C",
        l(
          "Conceder ao consumidor permissão sobre o item ou dados de origem",
          "Grant the consumer permission to the source item or data",
          "Conceder al consumidor permiso sobre el elemento o los datos de origen",
          "Accorder au consommateur l’autorisation sur l’élément ou les données sources",
        ),
      ),
      option(
        "D",
        l(
          "Desabilitar a segurança do workspace de origem",
          "Disable security on the source workspace",
          "Deshabilitar la seguridad del área de origen",
          "Désactiver la sécurité de l’espace source",
        ),
      ),
    ],
    correctAnswer: "A,C",
    explanation: l(
      "O atalho fornece acesso sem cópia, mas o usuário ainda precisa das permissões adequadas sobre o destino do atalho.",
      "The shortcut provides no-copy access, but the user still needs appropriate permissions on the shortcut target.",
      "El acceso directo permite acceder sin copiar, pero el usuario aún necesita permisos adecuados sobre el destino.",
      "Le raccourci fournit un accès sans copie, mais l’utilisateur doit toujours disposer des autorisations appropriées sur la cible.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcut-security",
  },
  {
    id: 180,
    category: "Projetar Modelos Semânticos",
    questionType: "single-choice",
    scenario: l(
      "Um modelo semântico precisa usar uma view SQL que aplica lógica de negócio no endpoint de análise SQL de um lakehouse.",
      "A semantic model must use a SQL view that applies business logic in a lakehouse SQL analytics endpoint.",
      "Un modelo semántico debe usar una vista SQL que aplica lógica de negocio en el punto de conexión de análisis SQL de un lakehouse.",
      "Un modèle sémantique doit utiliser une vue SQL qui applique une logique métier dans le point de terminaison analytique SQL d’un lakehouse.",
    ),
    question: l(
      "Qual opção do Direct Lake deve ser escolhida?",
      "Which Direct Lake option should be selected?",
      "¿Qué opción de Direct Lake se debe seleccionar?",
      "Quelle option Direct Lake faut-il choisir ?",
    ),
    options: [
      option(
        "A",
        l(
          "Direct Lake no OneLake",
          "Direct Lake on OneLake",
          "Direct Lake en OneLake",
          "Direct Lake sur OneLake",
        ),
      ),
      option(
        "B",
        l(
          "Direct Lake no endpoint de análise SQL",
          "Direct Lake on the SQL analytics endpoint",
          "Direct Lake en el punto de conexión de análisis SQL",
          "Direct Lake sur le point de terminaison analytique SQL",
        ),
      ),
      option(
        "C",
        l(
          "Importação com gateway pessoal",
          "Import with a personal gateway",
          "Importación con puerta de enlace personal",
          "Importation avec une passerelle personnelle",
        ),
      ),
      option(
        "D",
        l(
          "Streaming semantic model",
          "Streaming semantic model",
          "Modelo semántico de streaming",
          "Modèle sémantique de streaming",
        ),
      ),
    ],
    correctAnswer: "B",
    explanation: l(
      "Quando o modelo precisa consumir objetos SQL, como views, o Direct Lake no endpoint de análise SQL é a escolha apropriada.",
      "When the model must consume SQL objects such as views, Direct Lake on the SQL analytics endpoint is the appropriate choice.",
      "Cuando el modelo debe consumir objetos SQL como vistas, Direct Lake en el punto de conexión de análisis SQL es la opción adecuada.",
      "Lorsque le modèle doit consommer des objets SQL tels que des vues, Direct Lake sur le point de terminaison analytique SQL est le choix approprié.",
    ),
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
  },
  {
    id: 181,
    category: "Ciclo de Vida",
    questionType: "ordering",
    scenario: l(
      "Um pipeline de implantação já possui os estágios Dev, Test e Prod. A cadeia de conexão deve mudar em cada estágio.",
      "A deployment pipeline already has Dev, Test, and Prod stages. The connection string must change in each stage.",
      "Una canalización de implementación ya tiene etapas Dev, Test y Prod. La cadena de conexión debe cambiar en cada etapa.",
      "Un pipeline de déploiement possède déjà les étapes Dev, Test et Prod. La chaîne de connexion doit changer à chaque étape.",
    ),
    question: l(
      "Ordene as ações para promover uma versão com segurança.",
      "Order the actions to safely promote a version.",
      "Ordene las acciones para promover una versión de forma segura.",
      "Classez les actions pour promouvoir une version en toute sécurité.",
    ),
    options: [
      option(
        "A",
        l(
          "Selecionar o item e criar uma regra de fonte de dados para o estágio de destino",
          "Select the item and create a data-source rule for the target stage",
          "Seleccionar el elemento y crear una regla de origen de datos para la etapa de destino",
          "Sélectionner l’élément et créer une règle de source de données pour l’étape cible",
        ),
      ),
      option(
        "B",
        l(
          "Revisar a comparação entre os estágios",
          "Review the comparison between stages",
          "Revisar la comparación entre etapas",
          "Examiner la comparaison entre les étapes",
        ),
      ),
      option(
        "C",
        l(
          "Implantar o conteúdo no estágio de destino",
          "Deploy the content to the target stage",
          "Implementar el contenido en la etapa de destino",
          "Déployer le contenu vers l’étape cible",
        ),
      ),
      option(
        "D",
        l(
          "Validar a conexão e executar testes antes da próxima promoção",
          "Validate the connection and run tests before the next promotion",
          "Validar la conexión y ejecutar pruebas antes de la siguiente promoción",
          "Valider la connexion et exécuter les tests avant la promotion suivante",
        ),
      ),
    ],
    correctAnswer: "A>B>C>D",
    explanation: l(
      "A regra deve existir antes da implantação. Compare o conteúdo, implante e valide o estágio antes de continuar para Prod.",
      "The rule must exist before deployment. Compare content, deploy, and validate the stage before continuing to Prod.",
      "La regla debe existir antes de la implementación. Compare el contenido, implemente y valide la etapa antes de continuar a Prod.",
      "La règle doit exister avant le déploiement. Comparez le contenu, déployez et validez l’étape avant de poursuivre vers Prod.",
    ),
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules",
  },
];
