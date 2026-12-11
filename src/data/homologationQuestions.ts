import type { CertificationCode } from "./certifications";

export type ReviewQuestionFormat =
  "single-choice" | "multiple-choice" | "ordering" | "code-completion";

export interface ReviewCaseStudy {
  id: string;
  title: string;
  overview: string;
  environment: string;
  requirements: string;
}

export interface ReviewQuestion {
  id: string;
  certification: CertificationCode;
  domain: string;
  format: ReviewQuestionFormat;
  difficulty: "Intermediária" | "Avançada";
  caseStudy?: ReviewCaseStudy;
  scenario: string;
  exhibit?: {
    title: string;
    content: string;
  };
  prompt: string;
  options: Array<{ key: string; text: string }>;
  correctAnswer: string;
  rationale: string;
  documentationUrl: string;
}

const contosoCommerce: ReviewCaseStudy = {
  id: "contoso-commerce",
  title: "Contoso Commerce — Análise corporativa",
  overview:
    "A Contoso centraliza vendas digitais e de lojas físicas no Microsoft Fabric. O volume diário é alto e os executivos acompanham receita, margem e ruptura de estoque.",
  environment:
    "Os dados transacionais chegam a um lakehouse em tabelas Delta. Um warehouse contém dimensões conformadas. O modelo semântico atual usa Import e tem 900 GB. Analistas externos acessam apenas suas regiões.",
  requirements:
    "Reduzir a latência, preservar a segurança por região, evitar cópias desnecessárias e permitir implantações Dev/Test/Prod. Onde o SQL analytics endpoint for obrigatório, manter os relatórios disponíveis mesmo quando for necessário recorrer a DirectQuery.",
};

const fabrikamMobility: ReviewCaseStudy = {
  id: "fabrikam-mobility",
  title: "Fabrikam Mobility — Telemetria em tempo real",
  overview:
    "A Fabrikam opera uma frota de ônibus conectados. Cada veículo envia localização, temperatura do motor, velocidade e horário a cada dois segundos.",
  environment:
    "Os eventos chegam pelo Azure Event Hubs. Ordens de manutenção ficam em um warehouse. A equipe usa notebooks PySpark para processamento em lote e quer adotar Eventhouse para análise operacional.",
  requirements:
    "Exibir anomalias em menos de 30 segundos, manter o histórico bruto por cinco anos, evitar registros duplicados, alertar a operação e permitir reprocessamento idempotente após falhas.",
};

export const homologationQuestions: ReviewQuestion[] = [
  {
    id: "H600-01",
    certification: "DP-600",
    domain: "Modelos semânticos",
    format: "multiple-choice",
    difficulty: "Avançada",
    scenario:
      "Um modelo Direct Lake sobre o SQL analytics endpoint usa uma tabela protegida por RLS no endpoint SQL. Os relatórios não podem falhar, mas a equipe precisa identificar quando uma consulta deixa o modo Direct Lake.",
    prompt: "Quais duas ações atendem aos requisitos?",
    options: [
      { key: "A", text: "Definir DirectLakeBehavior como Automatic" },
      { key: "B", text: "Executar EVALUATE TABLETRAITS() para diagnosticar o fallback" },
      { key: "C", text: "Definir DirectLakeBehavior como DirectLakeOnly" },
      { key: "D", text: "Converter todas as tabelas para o modo Import" },
    ],
    correctAnswer: "A,B",
    rationale:
      "Automatic preserva a disponibilidade ao permitir fallback para DirectQuery. TABLETRAITS expõe o motivo do fallback por tabela. DirectLakeOnly faria a consulta falhar quando as condições não fossem atendidas.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works",
  },
  {
    id: "H600-02",
    certification: "DP-600",
    domain: "Segurança e governança",
    format: "code-completion",
    difficulty: "Intermediária",
    scenario:
      "O modelo possui UserAccess(UPN, RegionKey), DimRegion(RegionKey) e FactSales(RegionKey). As relações propagam o filtro de UserAccess até FactSales.",
    exhibit: {
      title: "Esquema de segurança",
      content:
        "UserAccess [UPN, RegionKey]\n          *  │\n             │  filtro de segurança bidirecional\n          1  │\n       DimRegion [RegionKey]\n          1  │\n             ▼  *\n       FactSales [RegionKey, Amount]",
    },
    prompt: "Qual expressão DAX deve ser usada no filtro da role em UserAccess?",
    options: [
      { key: "A", text: "UserAccess[UPN] = USERPRINCIPALNAME()" },
      { key: "B", text: "DimRegion[RegionKey] = USERNAME()" },
      { key: "C", text: "FactSales[RegionKey] = USERPRINCIPALNAME()" },
      { key: "D", text: "UserAccess[UPN] = CUSTOMDATA() && TRUE()" },
    ],
    correctAnswer: "A",
    rationale:
      "A role dinâmica compara o UPN armazenado na tabela de mapeamento com USERPRINCIPALNAME(). As relações propagam o conjunto de regiões permitido até a tabela fato.",
    documentationUrl: "https://learn.microsoft.com/en-us/power-bi/service-admin-rls",
  },
  {
    id: "H600-03",
    certification: "DP-600",
    domain: "DAX e desempenho",
    format: "code-completion",
    difficulty: "Avançada",
    scenario:
      'Uma medida percorre toda a tabela FactSales com SUMX(FILTER(...)) apenas para somar Amount quando Status = "Closed". O modelo possui centenas de milhões de linhas.',
    prompt: "Qual reescrita tende a produzir um plano mais eficiente?",
    options: [
      {
        key: "A",
        text: 'CALCULATE(SUM(FactSales[Amount]), KEEPFILTERS(FactSales[Status] = "Closed"))',
      },
      { key: "B", text: "SUMX(ALL(FactSales), FactSales[Amount])" },
      { key: "C", text: 'COUNTROWS(FILTER(FactSales, FactSales[Status] = "Closed"))' },
      { key: "D", text: "CALCULATE(AVERAGE(FactSales[Amount]), REMOVEFILTERS())" },
    ],
    correctAnswer: "A",
    rationale:
      "CALCULATE com um filtro booleano permite que o storage engine aplique o predicado e evita a iteração explícita sobre a tabela inteira. KEEPFILTERS preserva filtros existentes sobre Status.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/dax/best-practices/dax-avoid-avoid-filter-as-filter-argument",
  },
  {
    id: "H600-04",
    certification: "DP-600",
    domain: "Modelagem dimensional",
    format: "single-choice",
    difficulty: "Avançada",
    scenario:
      "Clientes podem participar de várias contas e cada conta pode ter vários clientes. As transações pertencem a uma conta. O relatório deve filtrar transações por cliente sem relacionar diretamente duas dimensões com cardinalidade muitos-para-muitos.",
    exhibit: {
      title: "Tabelas disponíveis",
      content:
        "DimCustomer (CustomerKey)\nBridgeCustomerAccount (CustomerKey, AccountKey)\nDimAccount (AccountKey)\nFactTransaction (AccountKey, DateKey, Amount)",
    },
    prompt: "Qual desenho de relacionamentos deve ser implementado?",
    options: [
      {
        key: "A",
        text: "DimCustomer 1:* Bridge *:1 DimAccount 1:* FactTransaction, com propagação controlada pelo bridge",
      },
      { key: "B", text: "DimCustomer *:* DimAccount e remover o bridge" },
      { key: "C", text: "FactTransaction *:* DimCustomer em ambas as direções" },
      { key: "D", text: "Mesclar todas as tabelas em uma única tabela plana" },
    ],
    correctAnswer: "A",
    rationale:
      "A tabela bridge materializa as associações entre clientes e contas e permite relacionamentos um-para-muitos, evitando uma relação direta muitos-para-muitos entre dimensões.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many",
  },
  {
    id: "H600-05",
    certification: "DP-600",
    domain: "Transformação de dados",
    format: "ordering",
    difficulty: "Avançada",
    scenario:
      "Uma dimensão de clientes usa SCD Tipo 2. Um lote contém clientes novos e alterações de atributos históricos. O processo deve ser repetível e preservar o histórico.",
    prompt: "Ordene as etapas do processamento.",
    options: [
      { key: "A", text: "Comparar o lote com a versão atual pela chave de negócio" },
      { key: "B", text: "Encerrar a versão atual dos registros alterados" },
      { key: "C", text: "Inserir novas versões com nova chave substituta" },
      { key: "D", text: "Registrar o watermark somente após a transação ser concluída" },
    ],
    correctAnswer: "A>B>C>D",
    rationale:
      "Primeiro detectam-se mudanças, depois fecha-se a versão vigente, insere-se a nova versão e somente então avança-se o watermark, evitando perda de dados em reexecuções.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-factory/slowly-changing-dimension-type-two",
  },
  {
    id: "H600-06",
    certification: "DP-600",
    domain: "Ciclo de vida",
    format: "ordering",
    difficulty: "Intermediária",
    scenario:
      "Uma equipe usa arquivos PBIP, integração Git e workspaces separados de desenvolvimento, teste e produção.",
    prompt: "Ordene o fluxo recomendado para publicar uma alteração.",
    options: [
      { key: "A", text: "Alterar e validar o projeto PBIP no ambiente de desenvolvimento" },
      { key: "B", text: "Confirmar e enviar as alterações ao repositório Git" },
      { key: "C", text: "Sincronizar o workspace de desenvolvimento e implantar em teste" },
      { key: "D", text: "Validar em teste e promover para produção" },
    ],
    correctAnswer: "A>B>C>D",
    rationale:
      "O código deve ser validado e versionado antes de sincronizar o workspace. A promoção ocorre somente depois da validação no estágio de teste.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration",
  },
  {
    id: "H600-07",
    certification: "DP-600",
    domain: "Modelos semânticos",
    format: "multiple-choice",
    difficulty: "Avançada",
    scenario:
      "A equipe precisa automatizar alterações de medidas, calculation groups e partições de um modelo semântico corporativo sem republicar o arquivo PBIX.",
    prompt: "Quais duas condições são necessárias?",
    options: [
      { key: "A", text: "Habilitar o XMLA endpoint para leitura e gravação" },
      {
        key: "B",
        text: "Usar uma ferramenta compatível com XMLA/TOM, como Tabular Editor ou SSMS",
      },
      { key: "C", text: "Converter o modelo para um dashboard de streaming" },
      { key: "D", text: "Conceder apenas permissão de Viewer no workspace" },
    ],
    correctAnswer: "A,B",
    rationale:
      "Operações de metadados exigem XMLA read-write e uma ferramenta cliente compatível com TOM/TMSL. Permissão somente de visualização não permite alterar o modelo.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-connect-tools",
  },
  {
    id: "H600-08",
    certification: "DP-600",
    domain: "SQL analítico",
    format: "code-completion",
    difficulty: "Avançada",
    scenario:
      "Uma auditoria compara as duas últimas leituras de cada medidor. Cada linha deve receber uma posição única por medidor, da leitura mais recente para a mais antiga. ReadingId desempata leituras com o mesmo CapturedAt.",
    exhibit: {
      title: "Consulta de auditoria",
      content:
        "WITH RankedReadings AS (\n  SELECT MeterId, CapturedAt, ReadingId, UsageKWh,\n         /* expressão */ AS rn\n  FROM audit.MeterReading\n)\nSELECT * FROM RankedReadings WHERE rn <= 2;",
    },
    prompt: "Qual expressão completa corretamente a coluna rn?",
    options: [
      {
        key: "A",
        text: "ROW_NUMBER() OVER(PARTITION BY MeterId ORDER BY CapturedAt DESC, ReadingId DESC)",
      },
      { key: "B", text: "DENSE_RANK() OVER(PARTITION BY MeterId ORDER BY CapturedAt DESC)" },
      { key: "C", text: "ROW_NUMBER() OVER(ORDER BY CapturedAt DESC, ReadingId DESC)" },
      {
        key: "D",
        text: "ROW_NUMBER() OVER(PARTITION BY MeterId ORDER BY CapturedAt ASC, ReadingId ASC)",
      },
    ],
    correctAnswer: "A",
    rationale:
      "ROW_NUMBER numera as leituras de cada medidor separadamente. A ordem decrescente seleciona as leituras mais recentes, e ReadingId resolve empates. DENSE_RANK pode atribuir a mesma posição a várias leituras e retornar mais de duas linhas.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/sql/t-sql/functions/row-number-transact-sql",
  },
  {
    id: "H600-09",
    certification: "DP-600",
    domain: "Arquitetura analítica",
    format: "single-choice",
    difficulty: "Avançada",
    caseStudy: contosoCommerce,
    scenario:
      "O modelo de vendas usa somente tabelas Delta do lakehouse. A equipe quer consultar os dados atuais sem agendar importações e com desempenho de memória, evitando uma cópia adicional.",
    prompt: "Qual modo de armazenamento deve ser priorizado?",
    options: [
      { key: "A", text: "Direct Lake on OneLake" },
      { key: "B", text: "Import com atualização diária" },
      { key: "C", text: "DirectQuery para uma fonte externa" },
      { key: "D", text: "Push semantic model" },
    ],
    correctAnswer: "A",
    rationale:
      "Direct Lake on OneLake consulta as tabelas Delta diretamente, carrega colunas em memória quando necessário e evita a duplicação de um processo Import.",
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
  },
  {
    id: "H600-10",
    certification: "DP-600",
    domain: "Segurança e desempenho",
    format: "multiple-choice",
    difficulty: "Avançada",
    caseStudy: contosoCommerce,
    scenario:
      "Neste relatório, é obrigatório usar Direct Lake sobre o SQL analytics endpoint. Os parceiros acessam apenas o relatório, sem consultar o endpoint diretamente. Quando possível, a consulta deve permanecer em Direct Lake e cada parceiro deve enxergar apenas sua região.",
    prompt: "Quais duas ações devem ser realizadas?",
    options: [
      { key: "A", text: "Implementar RLS dinâmica no modelo semântico" },
      { key: "B", text: "Validar a role com View As antes da publicação" },
      { key: "C", text: "Aplicar RLS somente no SQL analytics endpoint" },
      { key: "D", text: "Dar a todos os parceiros a role Member do workspace" },
    ],
    correctAnswer: "A,B",
    rationale:
      "Mover a RLS para o modelo evita uma causa de fallback do Direct Lake sobre SQL. A role precisa ser testada com identidades representativas antes da publicação.",
    documentationUrl: "https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance",
  },
  {
    id: "H700-01",
    certification: "DP-700",
    domain: "Streaming e Real-Time Intelligence",
    format: "multiple-choice",
    difficulty: "Avançada",
    scenario:
      "Eventos de sensores chegam pelo Event Hubs. A operação precisa de consultas KQL com baixa latência, enquanto a equipe de ciência de dados precisa do histórico em tabelas Delta.",
    prompt: "Quais dois destinos devem ser configurados no eventstream?",
    options: [
      { key: "A", text: "Eventhouse/KQL database para análise operacional" },
      { key: "B", text: "Lakehouse para retenção histórica e uso com Spark" },
      { key: "C", text: "Semantic model Import como único destino" },
      { key: "D", text: "Arquivo PBIP no Git" },
    ],
    correctAnswer: "A,B",
    rationale:
      "O eventstream pode encaminhar o fluxo ao Eventhouse para KQL de baixa latência e ao lakehouse para persistência Delta e processamento posterior.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview",
  },
  {
    id: "H700-02",
    certification: "DP-700",
    domain: "KQL",
    format: "code-completion",
    difficulty: "Avançada",
    scenario:
      "Telemetry contém DeviceId, EventTime e Temperature. Um evento pode ser entregue mais de uma vez, mas duas leituras distintas do mesmo dispositivo têm horários diferentes. A consulta deve retornar uma linha com a leitura mais recente de cada dispositivo.",
    prompt: "Qual operador completa a consulta após `Telemetry |`?",
    options: [
      { key: "A", text: "summarize arg_max(EventTime, *) by DeviceId" },
      { key: "B", text: "summarize count() by EventTime" },
      { key: "C", text: "top 1 by DeviceId asc" },
      { key: "D", text: "distinct EventTime" },
    ],
    correctAnswer: "A",
    rationale:
      "arg_max retorna a linha associada ao maior EventTime dentro de cada grupo DeviceId, preservando as demais colunas da linha vencedora.",
    documentationUrl: "https://learn.microsoft.com/en-us/kusto/query/arg-max-aggregation-function",
  },
  {
    id: "H700-03",
    certification: "DP-700",
    domain: "KQL e janelas",
    format: "code-completion",
    difficulty: "Avançada",
    scenario:
      "Uma equipe precisa calcular a temperatura média por dispositivo em janelas fixas de cinco minutos.",
    prompt: "Qual trecho KQL produz as janelas necessárias?",
    options: [
      { key: "A", text: "summarize AvgTemp=avg(Temperature) by DeviceId, bin(EventTime, 5m)" },
      { key: "B", text: "project DeviceId, avg(Temperature), EventTime" },
      { key: "C", text: "distinct DeviceId, EventTime" },
      { key: "D", text: "sort by EventTime asc | take 5" },
    ],
    correctAnswer: "A",
    rationale:
      "bin(EventTime, 5m) agrupa timestamps em intervalos fixos de cinco minutos e summarize calcula a agregação por dispositivo e janela.",
    documentationUrl: "https://learn.microsoft.com/en-us/kusto/query/bin-function",
  },
  {
    id: "H700-04",
    certification: "DP-700",
    domain: "Ingestão incremental",
    format: "ordering",
    difficulty: "Avançada",
    scenario:
      "Uma tabela SQL possui ModifiedAt confiável e crescente para inserts e updates. A origem não oferece CDC. O pipeline deve copiar somente alterações e ser reiniciável.",
    prompt: "Ordene as etapas de uma execução incremental por watermark.",
    options: [
      { key: "A", text: "Ler o último watermark confirmado" },
      { key: "B", text: "Obter o novo valor máximo de ModifiedAt na origem" },
      { key: "C", text: "Copiar linhas no intervalo aberto-fechado entre os dois valores" },
      { key: "D", text: "Persistir o novo watermark somente após a cópia concluir" },
    ],
    correctAnswer: "A>B>C>D",
    rationale:
      "O watermark anterior define o início, o máximo capturado fixa o fim consistente, os dados são copiados e o estado só avança após sucesso.",
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/data-factory/incremental-copy-job",
  },
  {
    id: "H700-05",
    certification: "DP-700",
    domain: "Otimização Spark",
    format: "multiple-choice",
    difficulty: "Avançada",
    scenario:
      "Um job Spark faz join entre FactEvent com 2 TB e DimVehicle com 40 MB. A interface mostra shuffle intenso e poucas tarefas muito mais lentas por causa de chaves concentradas.",
    prompt: "Quais duas ações devem ser avaliadas primeiro?",
    options: [
      { key: "A", text: "Usar broadcast join para DimVehicle, se couber com segurança na memória" },
      {
        key: "B",
        text: "Verificar a otimização de skew no AQE ou aplicar salting às chaves concentradas",
      },
      { key: "C", text: "Coletar FactEvent inteira para o driver" },
      { key: "D", text: "Reduzir todas as tabelas para uma única partição" },
    ],
    correctAnswer: "A,B",
    rationale:
      "Broadcast pode evitar o shuffle do join. Se ainda houver um join por shuffle, o AQE pode dividir partições muito grandes; salting é uma alternativa para distribuir chaves frequentes. Mover a tabela fato para o driver ou para uma partição pioraria o gargalo.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-engineering/spark-best-practices-development-monitoring",
  },
  {
    id: "H700-06",
    certification: "DP-700",
    domain: "OneLake",
    format: "single-choice",
    difficulty: "Intermediária",
    scenario:
      "Dados Delta permanecem em uma conta ADLS Gen2 administrada por outra equipe. O lakehouse deve consultá-los sem duplicar arquivos e refletir as alterações na origem.",
    prompt: "Qual recurso deve ser criado?",
    options: [
      { key: "A", text: "Atalho do OneLake para a pasta de origem" },
      { key: "B", text: "Pipeline de cópia completa a cada hora" },
      { key: "C", text: "Modelo semântico Import" },
      { key: "D", text: "Dashboard em tempo real" },
    ],
    correctAnswer: "A",
    rationale:
      "O atalho virtualiza o acesso aos dados externos sem copiá-los e mantém a referência à origem dentro do namespace do OneLake.",
    documentationUrl: "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts",
  },
  {
    id: "H700-07",
    certification: "DP-700",
    domain: "Segurança e governança",
    format: "multiple-choice",
    difficulty: "Avançada",
    scenario:
      "Um grupo deve consultar somente a pasta curated/finance de um lakehouse. Os usuários não podem editar itens nem receber acesso aos demais dados do workspace.",
    prompt: "Quais duas configurações atendem ao menor privilégio?",
    options: [
      { key: "A", text: "Conceder acesso ao item somente ao grupo necessário" },
      { key: "B", text: "Aplicar segurança de pasta/arquivo do OneLake em curated/finance" },
      { key: "C", text: "Adicionar o grupo como Admin do workspace" },
      { key: "D", text: "Compartilhar o workspace inteiro com permissão de edição" },
    ],
    correctAnswer: "A,B",
    rationale:
      "A combinação de acesso limitado ao item e segurança granular do OneLake restringe o escopo sem elevar os usuários a papéis de edição no workspace.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-security",
  },
  {
    id: "H700-08",
    certification: "DP-700",
    domain: "Ciclo de vida",
    format: "ordering",
    difficulty: "Intermediária",
    scenario:
      "Um warehouse é mantido como projeto de banco de dados e precisa ser promovido com rastreabilidade entre desenvolvimento, teste e produção.",
    prompt: "Ordene o fluxo de entrega.",
    options: [
      { key: "A", text: "Alterar o projeto de banco de dados e validar o build" },
      { key: "B", text: "Revisar e confirmar as alterações no Git" },
      { key: "C", text: "Implantar no ambiente de teste e executar validações" },
      { key: "D", text: "Promover o artefato validado para produção" },
    ],
    correctAnswer: "A>B>C>D",
    rationale:
      "O artefato deve ser construído e versionado antes da implantação em teste. Somente a versão validada deve seguir para produção.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-warehouse/how-to-git-integration",
  },
  {
    id: "H700-09",
    certification: "DP-700",
    domain: "Arquitetura de streaming",
    format: "multiple-choice",
    difficulty: "Avançada",
    caseStudy: fabrikamMobility,
    scenario:
      "A solução deve detectar superaquecimento rapidamente, manter os eventos brutos para replay e acionar a equipe sem polling customizado.",
    exhibit: {
      title: "Fluxo proposto",
      content:
        "Azure Event Hubs → Fabric Eventstream\n  ├──→ Eventhouse → Real-Time Dashboard\n  ├──→ Lakehouse (histórico)\n  └──→ Fluxo derivado (filtro) → Activator (alertas)",
    },
    prompt: "Quais duas partes do desenho atendem diretamente à detecção e ao alerta?",
    options: [
      { key: "A", text: "Fluxo derivado para filtrar eventos de superaquecimento" },
      { key: "B", text: "Activator para disparar a ação operacional" },
      { key: "C", text: "Atualização Import diária" },
      { key: "D", text: "Commit manual de arquivo CSV" },
    ],
    correctAnswer: "A,B",
    rationale:
      "O fluxo derivado separa os eventos que excedem o limite de temperatura, e o Activator dispara uma ação automaticamente. O destino Lakehouse preserva o histórico bruto, mas não é responsável pelo alerta.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/add-manage-eventstream-destinations",
  },
  {
    id: "H700-10",
    certification: "DP-700",
    domain: "Confiabilidade e monitoramento",
    format: "single-choice",
    difficulty: "Avançada",
    caseStudy: fabrikamMobility,
    scenario:
      "Uma execução falha depois de gravar parte do lote no lakehouse. Ao reiniciar, o processo não pode duplicar eventos e o checkpoint só deve avançar depois da gravação confirmada.",
    prompt: "Qual estratégia é mais adequada?",
    options: [
      {
        key: "A",
        text: "Usar uma chave de evento determinística com MERGE/idempotência e confirmar o checkpoint após o commit",
      },
      { key: "B", text: "Sempre anexar o lote inteiro e ignorar o checkpoint" },
      { key: "C", text: "Excluir a tabela antes de cada nova tentativa" },
      { key: "D", text: "Mover o checkpoint antes de iniciar a gravação" },
    ],
    correctAnswer: "A",
    rationale:
      "Uma chave determinística permite reaplicar o lote sem duplicar registros. O estado de progresso precisa avançar somente depois do commit para impedir perda de eventos.",
    documentationUrl:
      "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-and-delta-tables",
  },
];
