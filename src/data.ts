import { Subject } from './types';

export const subjects: Subject[] = [
  {
    id: 'lingua-portuguesa',
    title: 'Língua Portuguesa',
    category: 'Conhecimentos Gerais',
    topics: [
      { id: 'lp-1', title: 'Ortografia e acentuação.' },
      { id: 'lp-2', title: 'Emprego do sinal indicativo de crase.' },
      { id: 'lp-3', title: 'Compreensão e interpretação de textos de gêneros variados.' },
      { id: 'lp-4', title: 'Relação do texto com seu contexto histórico.' },
      { id: 'lp-5', title: 'Denotação e conotação.' },
      { id: 'lp-6', title: 'Discurso direto, discurso indireto e discurso indireto livre.' },
      { id: 'lp-7', title: 'Intertextualidade.' },
      { id: 'lp-8', title: 'Figuras de linguagem.' },
      { id: 'lp-9', title: 'Morfossintaxe.' },
      { id: 'lp-10', title: 'Elementos estruturais e processos de formação de palavras.' },
      { id: 'lp-11', title: 'Sinonímia e antonímia.' },
      { id: 'lp-12', title: 'Pontuação.' },
      { id: 'lp-13', title: 'Pronomes.' },
      { id: 'lp-14', title: 'Concordância nominal e concordância verbal.' },
      { id: 'lp-15', title: 'Flexão nominal e flexão verbal.' },
      { id: 'lp-16', title: 'Vozes do verbo.' },
      { id: 'lp-17', title: 'Correlação de tempos e modos verbais.' },
      { id: 'lp-18', title: 'Regência nominal e regência verbal.' },
      { id: 'lp-19', title: 'Coordenação e subordinação.' },
      { id: 'lp-20', title: 'Conectivos.' },
      { id: 'lp-21', title: 'Redação (confronto e reconhecimento de frases corretas e incorretas; organização e reorganização de orações e períodos; equivalência e transformação de estruturas).' }
    ]
  },
  {
    id: 'raciocinio-logico',
    title: 'Raciocínio Lógico-Matemático',
    category: 'Conhecimentos Gerais',
    topics: [
      { id: 'rl-1', title: 'Estrutura lógica de relações arbitrárias entre pessoas, lugares, objetos ou eventos fictícios; deduzir novas informações das relações fornecidas e avaliar as condições usadas para estabelecer a estrutura daquelas relações.' },
      { id: 'rl-2', title: 'Compreensão e elaboração da lógica das situações por meio de: raciocínio verbal, raciocínio matemático, raciocínio sequencial, orientação espacial e temporal, formação de conceitos, discriminação de elementos.' },
      { id: 'rl-3', title: 'Compreensão do processo lógico que, a partir de um conjunto de hipóteses, conduz, de forma válida, a conclusões determinadas.' },
      { id: 'rl-4', title: 'Noções básicas de proporcionalidade e porcentagem: problemas envolvendo regra de três simples, cálculos de porcentagem, acréscimos e descontos.' },
      { id: 'rl-5', title: 'Noções de Estatística: medidas de tendência central (moda, mediana, média aritmética simples e ponderada) e de dispersão (desvio médio, amplitude, variância, desvio padrão); leitura e interpretação de gráficos (histogramas, setores, infográficos) e tabelas.' }
    ]
  },
  {
    id: 'pcd',
    title: 'Noções sobre Direitos das Pessoas com Deficiência',
    category: 'Conhecimentos Gerais',
    topics: [
      { id: 'pcd-1', title: 'Inclusão, direitos e garantias legais e constitucionais das pessoas com deficiência (Lei nº 13.146/2015; Lei nº 11.126/2005 e Constituição Federal).' },
      { id: 'pcd-2', title: 'Normas gerais e critérios básicos para a promoção da acessibilidade das pessoas portadoras de deficiência ou com mobilidade reduzida (Lei nº 10.098/2000 e Decreto 5.296/2004).' },
      { id: 'pcd-3', title: 'Prioridade de atendimento às pessoas portadoras de deficiência (Lei nº 10.048/2000 e Decreto 5.296/2004).' },
      { id: 'pcd-4', title: 'Direitos no sistema de transporte coletivo (Lei nº 8.899/1994 e Decreto 3.691/2000).' },
      { id: 'pcd-5', title: 'Símbolo de identificação de pessoas portadoras de deficiência auditiva (Lei nº 8.160/1991).' },
      { id: 'pcd-6', title: 'Normas de apoio às pessoas portadoras de deficiência e sua integração social (Lei nº 7.853/1989 e Decreto 3.298/1999).' }
    ]
  },
  {
    id: 'legislacao',
    title: 'Legislação',
    category: 'Conhecimentos Gerais',
    topics: [
      { id: 'leg-1', title: 'Lei Estadual nº 9.826/1974 (Estatuto dos Funcionários Públicos Civis do Estado do Ceará) e suas alterações.' },
      { id: 'leg-2', title: 'Legislação Previdenciária do Ceará.' },
      { id: 'leg-3', title: 'Lei Estadual nº 16.397/2017 (Lei de Organização Judiciária do Estado do Ceará).' }
    ]
  },
  {
    id: 'constitucional',
    title: 'Noções Direito Constitucional',
    category: 'Conhecimentos Específicos',
    topics: [
      { id: 'const-1', title: 'Da aplicabilidade e interpretação das normas constitucionais; vigência e eficácia das normas constitucionais.' },
      { id: 'const-2', title: 'Controle de constitucionalidade: sistemas difuso e concentrado; ação direta de inconstitucionalidade' },
      { id: 'const-3', title: 'Princípios fundamentais constitucionais.' },
      { id: 'const-4', title: 'Dos direitos e garantias fundamentais: dos direitos e deveres individuais e coletivos; dos direitos sociais; dos direitos de nacionalidade; dos direitos políticos; dos partidos políticos.' },
      { id: 'const-5', title: 'Da Organização dos Poderes' },
      { id: 'const-6', title: 'Do Poder Executivo: do Presidente e do Vice-Presidente da República. Das atribuições e responsabilidades do Presidente da República.' },
      { id: 'const-7', title: 'Do Poder Legislativo: do processo legislativo.' },
      { id: 'const-8', title: 'Do Poder Judiciário: disposições gerais; do Supremo Tribunal Federal; do Conselho Nacional de Justiça; do Superior Tribunal de Justiça; Dos Tribunais e Juízes dos Estados.' },
      { id: 'const-9', title: 'Das funções essenciais à Justiça: do Ministério Público; da Advocacia Pública da Advocacia e da Defensoria Pública.' }
    ]
  },
  {
    id: 'administrativo',
    title: 'Noções de Direito Administrativo',
    category: 'Conhecimentos Específicos',
    topics: [
      { id: 'adm-1', title: 'Princípios da Administração Pública.' },
      { id: 'adm-2', title: 'Regime jurídico administrativo.' },
      { id: 'adm-3', title: 'Poderes administrativos: poder hierárquico, poder disciplinar, poder normativo, poder de polícia, poder discricionário.' },
      { id: 'adm-4', title: 'Poderes e deveres dos administradores públicos.' },
      { id: 'adm-5', title: 'Uso e abuso de poder.' },
      { id: 'adm-6', title: 'Ato administrativo. Conceito, características e tributos. Elementos e requisitos de validade. Classificação dos atos administrativos. Formação e efeitos. Extinção, revogação, invalidação e convalidação. Cassação e caducidade.' },
      { id: 'adm-7', title: 'Controle da Administração Pública. Controle interno e controle externo. Controles exercidos pelo Poder Judiciário, pelo Poder Legislativo e pelos Tribunais de Contas.' },
      { id: 'adm-8', title: 'Lei de Improbidade Administrativa (Lei no 8.429/1992, com a redação dada pela Lei no 14.230/2021).' },
      { id: 'adm-9', title: 'Licitações e Contratos administrativos. Lei no 14.133/2021 e alterações. Licitação. Conceito, natureza jurídica, objetivos e princípios. Obrigatoriedade, dispensa e inexigibilidade. Procedimentos, fases, modalidades e critérios de julgamento.' },
      { id: 'adm-10', title: 'Contrato administrativo. Conceito, principais características e espécies. Duração, prorrogação, alteração e extinção. Parcerias entre a Administração Pública e o terceiro setor.' },
      { id: 'adm-11', title: 'Lei no 13.019/2014 e alterações. Parcerias público-privadas. Lei no 11.079/2004 e alterações.' },
      { id: 'adm-12', title: 'Serviço público. Conceito. Classificação. Princípios. Formas de delegação de serviço público. Regime jurídico da concessão e da permissão de serviço público.' },
      { id: 'adm-13', title: 'Lei no 8.987/1995 e alterações. Parcerias público-privadas. Lei nº 11.079/2004 e alterações.' },
      { id: 'adm-14', title: 'Agentes públicos: Classificação. Cargo, emprego e função pública. Provimento e investidura. Exercício e afastamentos. Regime dos servidores públicos na Constituição Federal.' },
      { id: 'adm-15', title: 'Lei de Introdução às Normas do Direito Brasileiro e sua aplicação na Administração Pública.' },
      { id: 'adm-16', title: 'Lei de acesso à informação. Lei no 12.527/2011 e alterações. Lei Geral de Proteção de Dados Pessoais (Lei no 13.709/2018 e alterações).' }
    ]
  },
  {
    id: 'civil',
    title: 'Noções Direito Civil',
    category: 'Conhecimentos Específicos',
    topics: [
      { id: 'civ-1', title: 'Lei de Introdução às Normas do Direito Brasileiro.' },
      { id: 'civ-2', title: 'Eficácia da lei no tempo e no espaço. Conflito de leis no tempo.' },
      { id: 'civ-3', title: 'Formas de expressão do Direito. Princípios gerais. Costumes. Interpretação e integração das normas jurídicas.' },
      { id: 'civ-4', title: 'Pessoas: Pessoas naturais: Personalidade e capacidade. Direitos da personalidade.' },
      { id: 'civ-5', title: 'Pessoas jurídicas: Disposições gerais: conceito, classificação, princípios, início, dissolução, desconsideração da personalidade jurídica e responsabilidade da pessoa jurídica, de sócios, de associados e de instituidores.' },
      { id: 'civ-6', title: 'Associações.' },
      { id: 'civ-7', title: 'Fundações.' },
      { id: 'civ-8', title: 'Domicílio.' },
      { id: 'civ-9', title: 'Bens. Bens considerados em si mesmos. Bens reciprocamente considerados.' },
      { id: 'civ-10', title: 'Fatos jurídicos. Negócio jurídico. Disposições gerais: conceito, requisitos, classificação, princípios e interpretação. Representação. Defeitos do negócio jurídico. Invalidade do negócio jurídico. Atos jurídicos lícitos e ilícitos.' },
      { id: 'civ-11', title: 'Prescrição e decadência.' },
      { id: 'civ-12', title: 'Direito das obrigações: Modalidades das obrigações. Obrigações de dar. Obrigações de fazer. Obrigações de não fazer. Obrigações alternativas. Obrigações divisíveis e indivisíveis. Obrigações solidárias. Transmissão das obrigações.' },
      { id: 'civ-13', title: 'Adimplemento e extinção das obrigações: Pagamento.' },
      { id: 'civ-14', title: 'Inadimplemento das obrigações. Disposições gerais. Mora. Perdas e danos. Juros legais. Cláusula penal. Arras ou sinal.' },
      { id: 'civ-15', title: 'Contratos em geral. Disposições gerais: conceito, classificação, princípios e interpretação, contrato de adesão, contratos atípicos, formação dos contratos, vícios do produto e do serviço, contratos aleatórios, contrato preliminar e contrato com pessoa a declarar.' },
      { id: 'civ-16', title: 'Extinção dos contratos: conceito e classificação.' },
      { id: 'civ-17', title: 'Distrato. Cláusula resolutiva. Exceção do contrato não cumprido e resolução por onerosidade excessiva.' },
      { id: 'civ-18', title: 'Contratos em espécie. Compra e venda. Troca ou permuta. Doação. Prestação de serviço.' },
      { id: 'civ-19', title: 'Direito das coisas. Posse: Conceito e classificação. Aquisição, efeitos e perda da posse.' },
      { id: 'civ-20', title: 'Direitos reais: Disposições gerais: conceito, classificação e princípios.' },
      { id: 'civ-21', title: 'Propriedade: Propriedade em geral. Aquisição da propriedade imóvel. Aquisição da propriedade móvel. Perda da propriedade.' },
      { id: 'civ-22', title: 'Direito de família: Direito pessoal de família. Casamento: princípios, capacidade, impedimentos, causas suspensivas, invalidade e eficácia. Dissolução da sociedade e do vínculo conjugal. Proteção da pessoa dos filhos. Relações de parentesco.' },
      { id: 'civ-23', title: 'Direito patrimonial de família. Regime de bens entre os cônjuges. Disposições gerais. Pacto antenupcial. Regimes da comunhão parcial, da comunhão universal, da participação final nos aquestos e da separação de bens. Alimentos. Bem de família. União estável. Tutela, curatela e tomada de decisão apoiada.' },
      { id: 'civ-24', title: 'Direito das sucessões: Sucessão em geral. Disposições gerais. Herança e sua administração. Vocação hereditária. Aceitação e renúncia da herança. Excluídos da sucessão. Sucessão legítima. Ordem de vocação hereditária. Herdeiros necessários. Direito de representação.' },
      { id: 'civ-25', title: 'Disposições finais e transitórias do Código Civil.' },
      { id: 'civ-26', title: 'Legislação especial: Lei 6.015/1973, Lei 10.741/2003 e Lei 8.078/1990. Súmulas vinculantes e julgados com repercussão geral em matéria Civil. Temas Repetitivos do Superior Tribunal de Justiça em matéria civil.' }
    ]
  },
  {
    id: 'processo-civil',
    title: 'Noções Direito Processual Civil',
    category: 'Conhecimentos Específicos',
    topics: [
      { id: 'proc-civ-1', title: 'Teoria Geral do Processo Civil e Código de Processo Civil: normas fundamentais, aplicação, interpretação, eficácia, princípios, fontes e direito intertemporal.' },
      { id: 'proc-civ-2', title: 'Jurisdição e ação: conceito, natureza, características, espécies e princípios. Organização judiciária e arbitragem.' },
      { id: 'proc-civ-3', title: 'Processo: conceito, princípios, relação jurídica processual, garantias constitucionais, pressupostos, espécies, procedimento, mérito e questões (principal, preliminares e prejudiciais).' },
      { id: 'proc-civ-4', title: 'Competência: conceito, classificação, critérios, competência absoluta e relativa, modificação, prorrogação, conexão, continência, prevenção, conflito e incompetência.' },
      { id: 'proc-civ-5', title: 'Sujeitos do processo: partes, procuradores, capacidade, deveres, responsabilidade, despesas, honorários, gratuidade, sucessão e litisconsórcio.' },
      { id: 'proc-civ-6', title: 'Intervenção de terceiros: assistência, denunciação, chamamento, desconsideração da personalidade jurídica e amicus curiae. Funções essenciais à justiça: juiz e auxiliares (poderes, deveres, impedimento e suspeição), advogado, MP, Advocacia Pública, Defensoria e prerrogativas da Fazenda Pública.' },
      { id: 'proc-civ-7', title: 'Atos processuais: espécies, forma, tempo, lugar, prazos, preclusão e comunicação (citação, intimação), nulidades, distribuição e valor da causa. Tutela provisória: tutela de urgência e evidência, princípios, procedimentos e medidas cautelares típicas. Fases do processo e procedimento comum: petição inicial, resposta do réu, revelia, saneamento, audiência, julgamento e provas.' },
      { id: 'proc-civ-8', title: 'Provas: modalidades, ônus, produção e valoração. Sentença e coisa julgada: conceito, espécies, efeitos e limites. Cumprimento de sentença e execução: liquidação, cumprimento, impugnação, espécies de execução, penhora e expropriação; execução contra a Fazenda Pública e alimentos; embargos e exceção de préexecutividade.' },
      { id: 'proc-civ-9', title: 'Procedimentos especiais e jurisdição voluntária. Processos coletivos e ações constitucionais. Recursos: princípios e espécies, tribunais superiores, repercussão geral, súmulas vinculantes, repetitivos e reclamação. Leis especiais e jurisprudência.' }
    ]
  },
  {
    id: 'penal',
    title: 'Noções de Direito Penal',
    category: 'Conhecimentos Específicos',
    topics: [
      { id: 'pen-1', title: 'Princípios aplicáveis ao Direito Penal.' },
      { id: 'pen-2', title: 'Aplicação da lei penal. A lei penal no tempo e no espaço.' },
      { id: 'pen-3', title: 'Tempo e lugar do crime.' },
      { id: 'pen-4', title: 'Irretroatividade da lei penal. Conflito aparente de normas penais.' },
      { id: 'pen-5', title: 'Ilicitude.' },
      { id: 'pen-6', title: 'Culpabilidade.' },
      { id: 'pen-7', title: 'Concurso de Pessoas.' },
      { id: 'pen-8', title: 'Penas. Espécies de penas. Cominação das penas.' },
      { id: 'pen-9', title: 'Ação penal.' },
      { id: 'pen-10', title: 'Punibilidade e causas de extinção.' },
      { id: 'pen-11', title: 'Prescrição.' },
      { id: 'pen-12', title: 'Crimes contra a pessoa.' },
      { id: 'pen-13', title: 'Crimes Contra o Patrimônio.' },
      { id: 'pen-14', title: 'Crimes contra a fé pública.' },
      { id: 'pen-15', title: 'Crimes contra a dignidade sexual.' },
      { id: 'pen-16', title: 'Crimes contra a Administração Pública.' },
      { id: 'pen-17', title: 'Crimes de abuso de autoridade (Lei no 13.869/2019 e alterações).' },
      { id: 'pen-18', title: 'Lei no 9.613/1998 e alterações (Dispõe sobre os crimes de "lavagem" ou ocultação de bens, direitos e valores; a prevenção da utilização do sistema financeiro para os ilícitos previstos na referida lei.' },
      { id: 'pen-19', title: 'Disposições constitucionais aplicáveis ao direito penal.' },
      { id: 'pen-20', title: 'Crimes e sanções penais na licitação (Lei no 14.133/2021).' }
    ]
  },
  {
    id: 'processo-penal',
    title: 'Noções de Direito Processual Penal',
    category: 'Conhecimentos Específicos',
    topics: [
      { id: 'proc-pen-1', title: 'Processo penal brasileiro. Processo penal constitucional. Sistemas e princípios fundamentais.' },
      { id: 'proc-pen-2', title: 'Aplicação da lei processual no tempo, no espaço e em relação às pessoas. Disposições preliminares do Código de Processo Penal.' },
      { id: 'proc-pen-3', title: 'Fase pré-processual. Inquérito policial. Processo, procedimento e relação jurídica processual. Elementos identificadores da relação processual.' },
      { id: 'proc-pen-4', title: 'Tipos de processo penal. Ação penal. Jurisdição e competência. Prova.' },
      { id: 'proc-pen-5', title: 'Sujeitos do processo: Juiz, Acusador, Ofendido, Defensor, Assistente, Curador do réu menor, Auxiliar da Justiça.' },
      { id: 'proc-pen-6', title: 'Prisão, medidas cautelares, e liberdade provisória e prisão temporária (Lei no 7.960/1989 e alterações).' },
      { id: 'proc-pen-7', title: 'Citações e intimações. Atos processuais e atos judiciais.' },
      { id: 'proc-pen-8', title: 'Do processo comum. Da Instrução criminal. Do procedimento relativo aos processos da competência do tribunal do júri. Da acusação e da instrução preliminar. Da pronúncia, da impronúncia e da absolvição sumária. Da preparação do processo para julgamento em plenário. Do alistamento dos jurados.' },
      { id: 'proc-pen-9', title: 'Do desaforamento. Da organização da pauta. Do sorteio e da convocação dos jurados. Da função do jurado. Da composição do tribunal do júri e da formação do conselho de sentença. Da reunião e das sessões do tribunal do júri. Da instrução em plenário. Dos debates. Do questionário e sua votação Da sentença. Da ata dos trabalhos.' },
      { id: 'proc-pen-10', title: 'Das atribuições do presidente do tribunal do júri. Do processo e do julgamento dos crimes da competência do juiz singular.' },
      { id: 'proc-pen-11', title: 'Do processo sumário. Juizados Especiais Criminais (Lei nº 9.099/1995 e alterações). Lei nº 10.259/2001 e alterações (juizados especiais cíveis e criminais).' },
      { id: 'proc-pen-12', title: 'Prazos: características, princípios e contagem. Nulidades. Recursos em geral. Habeas corpus.' },
      { id: 'proc-pen-13', title: 'Normas processuais da Lei nº 7.210/1984 e alterações (Lei de Execução Penal). Disposições gerais do Código de Processo Penal. Súmulas do STF e do STJ.' }
    ]
  }
];
