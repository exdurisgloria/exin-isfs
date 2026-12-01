// ==========================================
// 1. BANCO DE QUESTÕES OFICIAIS (EXIN) - 40 QUESTÕES
// ==========================================
const officialQuestions = [
    // 1 - OFICIAL EXIN
    {
        "q": "Um banco de dados contém alguns milhões de transações de uma empresa telefônica. Uma fatura foi gerada e enviada a um cliente. O que essa fatura contém para esse cliente?",
        "options": [
            "Dados",
            "Informação",
            "Dados e informação"
        ],
        "answer": 1,
        "explanations": [
            "O banco de dados contém dados brutos. No entanto, quando uma fatura é gerada e enviada a um destinatário, deixa de ser apenas dado e passa a ser informação.",
            "O valor da informação é determinado pelo destinatário. A fatura contém dados valiosos para o destinatário e processados num contexto, portanto, é informação.",
            "A fatura contém apenas informação (dados já organizados com significado) para o destinatário."
        ]
    },
    // 2 - OFICIAL EXIN
    {
        "q": "Qual é a diferença entre dados e informação?",
        "options": [
            "Dados podem ser quaisquer fatos ou números. Informação são dados que têm significado.",
            "Dados são compostos por números não estruturados. Informação consiste em números estruturados.",
            "Dados não exigem segurança. Informação exige segurança.",
            "Dados não têm valor. Informação, que são dados processados, tem valor."
        ],
        "answer": 0,
        "explanations": [
            "Informação origina-se de dados quando se dá a eles um significado num certo contexto.",
            "Dados podem ser estruturados ou não estruturados. A diferença real está no significado.",
            "Tanto dados brutos quanto a informação exigem segurança.",
            "Tanto dados quanto informação têm valor para a organização."
        ]
    },
    // 3 - OFICIAL EXIN
    {
        "q": "Qual é o foco do gerenciamento da informação?",
        "options": [
            "Permitir que atividades e processos de negócios continuem sem interrupção",
            "Assegurar que o valor da informação seja identificado e aproveitado",
            "Evitar que pessoas não autorizadas tenham acesso a sistemas automatizados",
            "Entender como a informação flui através de uma organização"
        ],
        "answer": 1,
        "explanations": [
            "Este é o foco do gerenciamento da continuidade de negócios (BCM).",
            "O gerenciamento da informação planeia, controla e organiza a informação, assegurando que o seu valor seja identificado e aproveitado ao máximo.",
            "Este é o foco restrito da gestão de acessos lógicos.",
            "Este é o foco da análise da informação ou mapeamento de processos, não da gestão corporativa."
        ]
    },
    // 4 - OFICIAL EXIN
    {
        "q": "Uma organização precisa entender os riscos que enfrenta antes que possa tomar medidas apropriadas. O que deve ser conhecido para determinar o risco?",
        "options": [
            "A probabilidade de algo acontecer e suas consequências para a organização.",
            "Os perigos mais comuns e como mitigá-los, conforme definido nas melhores práticas.",
            "As ameaças que a organização enfrenta e o quão vulnerável a organização é a elas.",
            "Os eventos não planejados que uma organização enfrenta e o que fazer em caso de tais eventos."
        ],
        "answer": 0,
        "explanations": [
            "Dois fatores principais determinam o risco: a probabilidade de algo acontecer e o seu impacto (consequências) no negócio.",
            "Fazer o que outras organizações fazem não torna a sua organização segura; o risco depende do seu contexto.",
            "Isso apenas descreve a Ameaça e a Vulnerabilidade, mas falta o impacto no negócio.",
            "Isso descreve a Gestão de Incidentes (o que fazer quando ocorrer), e não a determinação (avaliação) prévia do risco."
        ]
    },
    // 5 - OFICIAL EXIN
    {
        "q": "Além de integridade e confidencialidade, qual é o terceiro aspecto da confiabilidade da informação?",
        "options": [
            "Exatidão",
            "Disponibilidade",
            "Completude",
            "Valor"
        ],
        "answer": 1,
        "explanations": [
            "A exatidão é, na verdade, uma parte do princípio da Integridade.",
            "Os três aspetos fundamentais (Tríade CIA) são Disponibilidade, Integridade e Confidencialidade.",
            "A completude também faz parte do pilar da Integridade.",
            "O valor é um atributo do negócio, não um dos três pilares clássicos da segurança técnica."
        ]
    },
    // 6 - OFICIAL EXIN
    {
        "q": "Uma organização tem, em sua recepção, uma impressora ligada à rede. Muitos funcionários não recuperam suas impressões de imediato, deixando-as na impressora. Qual é a consequência disso para a confiabilidade da informação?",
        "options": [
            "Não se pode garantir a disponibilidade da informação.",
            "Não se pode garantir a confidencialidade da informação.",
            "Não se pode garantir a integridade da informação."
        ],
        "answer": 1,
        "explanations": [
            "A informação ainda está totalmente disponível no sistema que foi utilizado para a criar e imprimir.",
            "Ao ficarem expostos na impressora da receção, os documentos podem acabar nas mãos de, ou ser lidos por, pessoas não autorizadas, quebrando a confidencialidade.",
            "A integridade da informação impressa no papel não foi afetada ou alterada."
        ]
    },
    // 7 - OFICIAL EXIN
    {
        "q": "Qual é a diferença entre responsabilização e auditabilidade?",
        "options": [
            "Responsabilização significa que uma organização tem suas contas financeiras bem administradas. Auditabilidade significa que uma organização foi aprovada em uma auditoria.",
            "Responsabilização significa ser responsável pelos resultados das atividades de uma organização. Auditabilidade se refere à prontidão de uma organização para ser submetida a uma avaliação independentemente.",
            "Responsabilização significa ter responsabilidade pelas ações de uma pessoa. Auditabilidade significa ter responsabilidade pelas ações de uma organização.",
            "Responsabilização significa que a organização está em conformidade com a Sarbanes-Oxley (SOX). Auditabilidade se refere a uma organização estar em conformidade com a ISO/IEC 27001."
        ],
        "answer": 1,
        "explanations": [
            "Responsabilização na ISO não tem relação com contabilidade financeira, nem auditabilidade se resume a ser 'aprovado'.",
            "Responsabilização (*Accountability*) é responder pelos resultados; Auditabilidade é possuir evidências prontas para avaliações independentes.",
            "Auditabilidade não tem nada a ver com ser responsável pelas ações da organização, mas sim com prová-las.",
            "Estes termos da segurança da informação são genéricos e não estão atrelados exclusivamente à SOX ou ISO."
        ]
    },
    // 8 - OFICIAL EXIN
    {
        "q": "Como melhor se descreve a finalidade de uma política de segurança da informação?",
        "options": [
            "Uma política de segurança da informação documenta a análise dos riscos e a busca por controles apropriados.",
            "Uma política de segurança da informação dá orientação e suporte à organização com relação à segurança da informação.",
            "Uma política de segurança da informação concretiza o plano de segurança ao lhe fornecer os detalhes necessários.",
            "Uma política de segurança da informação fornece uma visão sobre as ameaças e suas eventuais consequências."
        ],
        "answer": 1,
        "explanations": [
            "A análise dos riscos e a busca por controlos são a finalidade do processo de 'gestão de riscos', e não da Política.",
            "Com a política de segurança, a gestão de topo (direção) dá o direcionamento, orientação e suporte com relação à segurança da informação corporativa.",
            "Pelo contrário, é o plano de segurança que concretiza a política, possuindo os detalhes operacionais.",
            "A finalidade da 'análise de ameaças' (Risk Assessment) é que fornece esta visão sobre ameaças, não a política."
        ]
    },
    // 9 - OFICIAL EXIN
    {
        "q": "Sara ficou encarregada de assegurar que a organização cumpra com a legislação de proteção de dados pessoais. Qual é a primeira medida que ela deve tomar?",
        "options": [
            "Nomear uma pessoa responsável por apoiar os gerentes na adesão à política",
            "Proibir a coleta e o armazenamento de informações pessoais",
            "Tornar os funcionários responsáveis pelo envio de seus dados pessoais",
            "Converter a legislação de proteção de dados pessoais em uma política de privacidade"
        ],
        "answer": 3,
        "explanations": [
            "Nomear alguém para apoio não é o requisito inicial. A política base deve alinhar-se à legislação primeiro.",
            "Proibir a coleta de dados paralisaria o negócio; esta não é a forma correta de cumprir a legislação.",
            "Isso não assegura de todo o cumprimento legal das regras de privacidade da organização.",
            "O primeiro e principal passo para o cumprimento legal (como RGPD) é traduzir e criar uma política de privacidade interna para a organização."
        ]
    },
    // 10 - OFICIAL EXIN
    {
        "q": "Uma organização decide terceirizar parte de sua TI. Qual a melhor forma de garantir segurança da informação quando se trabalha com um fornecedor?",
        "options": [
            "Nomear um novo information security officer (ISO) na organização do fornecedor",
            "Formalizar os requisitos de segurança da informação para o fornecedor em um acordo",
            "Manter as duas organizações totalmente separadas para tornar todos responsáveis por seus dados",
            "Exigir que o fornecedor siga os processos e os procedimentos da organização do cliente"
        ],
        "answer": 1,
        "explanations": [
            "Não é necessário ou papel do cliente nomear um ISO dentro da estrutura do fornecedor.",
            "Formalizar os requisitos contratuais num acordo/SLA é a forma prática mais eficaz e obrigatória de gerir o risco do fornecedor.",
            "O cliente continua a ser o responsável final legal pelos dados (não há como 'separar' essa responsabilidade).",
            "O fornecedor pode e deve ter o seu próprio processo certificado de segurança, desde que atenda ao SLA, não sendo obrigado a copiar os procedimentos do cliente."
        ]
    },
    // 11 - OFICIAL EXIN
    {
        "q": "Quem é responsável por converter a estratégia e os objetivos de negócio em estratégia e objetivos de segurança?",
        "options": [
            "Chief information security officer (CISO)",
            "Gestão geral",
            "Information security officer (ISO)",
            "Information security policy officer"
        ],
        "answer": 0,
        "explanations": [
            "O CISO ocupa o nível de gestão mais alto da organização e foca no desenvolvimento da estratégia de segurança geral em linha com o negócio.",
            "A Gestão geral/Conselho apenas aprova a estratégia global, mas a tradução tática para segurança cabe ao CISO.",
            "O ISO foca-se geralmente na aplicação prática da política ao nível de unidades de negócios ou departamentos específicos.",
            "Este profissional atua apenas na manutenção do texto da política, e não na formulação estratégica."
        ]
    },
    // 12 - OFICIAL EXIN
    {
        "q": "Qual é o melhor exemplo de uma ameaça humana?",
        "options": [
            "Um vazamento que provoca uma falha no fornecimento de energia.",
            "Um pen drive que transmite um vírus para a rede.",
            "Há muito pó na sala dos servidores."
        ],
        "answer": 1,
        "explanations": [
            "Inundações ou vazamentos de água são considerados ameaças não humanas / naturais.",
            "Um pen drive é sempre inserido de forma intencional ou acidental por uma pessoa. Portanto, se causa a entrada de um vírus, a ameaça de origem é humana.",
            "Pó ou poeira excessiva no servidor constitui uma ameaça não humana (ambiental)."
        ]
    },
    // 13 - OFICIAL EXIN
    {
        "q": "Um sistema de banco de dados não possui os patches de segurança mais recentes e foi hackeado. Os hackers conseguiram acessar os dados e eliminá-los. Que conceito de segurança da informação descreve a falta de patches de segurança?",
        "options": [
            "Impacto",
            "Risco",
            "Ameaça",
            "Vulnerabilidade"
        ],
        "answer": 3,
        "explanations": [
            "O impacto foi a consequência do ataque (os dados serem eliminados).",
            "O risco seria a probabilidade de o evento acontecer multiplicada pelo impacto.",
            "A ameaça externa neste cenário foram os hackers.",
            "A falta de uma proteção, falha de segurança ou ausência de patches de atualização representa estritamente uma Vulnerabilidade."
        ]
    },
    // 14 - OFICIAL EXIN
    {
        "q": "Houve um incêndio em uma empresa. Os bombeiros chegaram rapidamente ao local e conseguiram apagar o fogo antes que ele se espalhasse e atingisse todas as instalações da empresa. Entretanto, o incêndio destruiu o servidor. As fitas de backup (cópia de segurança) que ficavam em outra sala derreteram e muitos outros documentos foram perdidos. Que dano indireto foi causado por esse incêndio?",
        "options": [
            "Sistemas de computadores queimados",
            "Documentos queimados",
            "Fitas de backup derretidas",
            "Danos causados pela água"
        ],
        "answer": 3,
        "explanations": [
            "O sistema queimado pelas chamas representa um dano direto causado pelo incêndio.",
            "Os papéis queimados são um dano físico direto.",
            "As fitas derretidas pelo calor irradiado no local também representam um dano direto primário.",
            "Os danos causados pela água dos extintores/mangueiras são danos colaterais indiretos ocorridos no processo de combater o perigo inicial."
        ]
    },
    // 15 - OFICIAL EXIN
    {
        "q": "Empresas podem ter diferentes estratégias de risco dependendo do tipo de negócio. Que estratégia de risco é mais adequada para um hospital?",
        "options": [
            "Aceitar o risco",
            "Evitar o risco",
            "Suportar o risco",
            "Reduzir o risco"
        ],
        "answer": 1,
        "explanations": [
            "Aceitar falhas num ambiente clínico envolve o risco de mortes de pacientes ou multas massivas.",
            "Sempre que se lida com a vida humana em hospitais, a diretriz prioritária em gestão de risco é Evitar o Risco ao máximo.",
            "Suportar é o mesmo que aceitar; algo inviável quando se trata da segurança de doentes nos hospitais.",
            "Reduzir/Mitigar é usado em riscos corporativos normais, mas sempre que possível em ambiente de saúde, a norma exige Evitação completa de riscos críticos."
        ]
    },
    // 16 - OFICIAL EXIN
    {
        "q": "Uma análise de risco bem realizada fornece muita informação útil. Uma análise de risco tem diferentes objetivos principais. O que não é um objetivo principal de uma análise de risco?",
        "options": [
            "Balancear os custos de um incidente e os custos de um controle",
            "Determinar vulnerabilidades e ameaças importantes",
            "Identificar os ativos e seu valor",
            "Implementar medidas e controles"
        ],
        "answer": 3,
        "explanations": [
            "Calcular o custo-benefício financeiro das opções é uma parte essencial da análise (Análise Quantitativa).",
            "Cruzamento de ameaças vs vulnerabilidades é o passo central da análise de riscos.",
            "A identificação e valoração dos ativos (Asset Value) é a primeira etapa de qualquer análise.",
            "A implementação de medidas (controlos) acontece apenas na fase de Tratamento de Risco ('Do'), ou seja, logicamente após a Análise estar já concluída."
        ]
    },
    // 17 - OFICIAL EXIN
    {
        "q": "Em caso de incêndio, qual é um controle repressivo?",
        "options": [
            "Extinção do incêndio após sua detecção",
            "Reparação dos danos causados pelo incêndio",
            "Contratação de um seguro contra incêndio"
        ],
        "answer": 0,
        "explanations": [
            "Um controlo repressivo age DE IMEDIATO para limitar e minimizar os danos enquanto o incidente ocorre (ex: extintores apagando as chamas).",
            "Reparar as paredes após o rescaldo é classificado como um controlo Corretivo (ou de Recuperação).",
            "Contratar um seguro faz parte da Transferência/Compartilhamento financeiro do Risco."
        ]
    },
    // 18 - OFICIAL EXIN
    {
        "q": "Qual é o objetivo da classificação da informação?",
        "options": [
            "Rotular a informação para facilitar seu reconhecimento",
            "Criar um manual sobre como lidar com dispositivos móveis",
            "Estruturar a informação de acordo com sua sensibilidade"
        ],
        "answer": 2,
        "explanations": [
            "Colocar o rótulo é a 'Designação' (ação física), não o objetivo da etapa estratégica de classificação em si.",
            "A gestão de dispositivos móveis é abrangida pelas Políticas de Uso Aceitável, não pela classificação.",
            "O verdadeiro objetivo da classificação é categorizar a informação em diferentes níveis de sensibilidade e impacto corporativo (ex: Confidencial, Interno, Público)."
        ]
    },
    // 19 - OFICIAL EXIN
    {
        "q": "Qual é a razão mais importante para pôr em prática a segregação de funções?",
        "options": [
            "Assegurar que os funcionários não realizem o mesmo trabalho ao mesmo tempo",
            "Responsabilizar conjuntamente todos os funcionários pelos erros que cometem",
            "Tornar claro quem é responsável por quais tarefas e atividades",
            "Minimizar a possibilidade de alterações não autorizadas ou não intencionais"
        ],
        "answer": 3,
        "explanations": [
            "A segregação não é sobre cronograma ou paralelismo de trabalho.",
            "Pelo contrário, ao separar as tarefas previne-se o conluio, mas as pessoas têm responsabilidades individuais, não conjuntas.",
            "Tornar responsabilidades claras é papel do descritivo de funções e matriz RACI, não do princípio de segregação técnica.",
            "A segregação impede que uma única pessoa tenha controlo suficiente para cometer uma fraude/erro de princípio a fim sem que seja detetado por outro."
        ]
    },
    // 20 - OFICIAL EXIN
    {
        "q": "Qual é a melhor forma de assegurar um acesso apropriado à informação?",
        "options": [
            "Automatizar fluxos de trabalho",
            "Definir procedimentos operacionais",
            "Desenvolver instruções de trabalho para todas as tarefas",
            "Fornecer treinamento"
        ],
        "answer": 1,
        "explanations": [
            "A automação sem regras prévias definidas pode apenas acelerar procedimentos inseguros.",
            "O uso de procedimentos operacionais e políticas documentadas é a ferramenta formal para orientar quem, como e onde acede de forma estruturada.",
            "Microgerir com instruções de trabalho exaustivas 'para tudo' é irrealista na ISO e não lida focado no perfil de acesso geral.",
            "Treinamento é fundamental, mas sem um procedimento documentado prévio para basear a formação, não se assegura o controlo."
        ]
    },
    // 21 - OFICIAL EXIN
    {
        "q": "Houve um incêndio em uma filial de uma organização. Os funcionários foram transferidos para filiais próximas para continuar seu trabalho. No ciclo de vida de um incidente, onde se localiza a mudança para um stand-by arrangement?",
        "options": [
            "Entre as etapas de dano e de recuperação",
            "Entre as etapas de incidente e de dano",
            "Entre as etapas de recuperação e de ameaças",
            "Entre as etapas de ameaças e de incidente"
        ],
        "answer": 1,
        "explanations": [
            "Dano e recuperação são na verdade as etapas seguintes que são estritamente limitadas pelo uso de instalações suplentes.",
            "O uso imediato de instalações alternativas (stand-by arrangement) é uma medida ativa (repressiva) para interromper o impacto, localizada logo a seguir ao incidente estalar e antes do dano escalar gravemente.",
            "Cronologicamente errado no ciclo de incidente e BCP.",
            "Mover pessoal antes de o incidente acontecer requereria poderes de previsão; os sites alternativos ativam-se pós-desastre."
        ]
    },
    // 22 - OFICIAL EXIN
    {
        "q": "Uma funcionária descobre que a data de validade de uma política foi alterada sem seu conhecimento. Ela é a única pessoa autorizada a fazer essa alteração e notifica esse incidente de segurança ao help desk. O funcionário do help desk registra as seguintes informações sobre esse incidente: data e hora, descrição do incidente, eventuais consequências do incidente. Que informação importante sobre o incidente não foi registrada?",
        "options": [
            "O nome da pessoa que notifica o incidente",
            "O nome do pacote de software",
            "O número do computador"
        ],
        "answer": 0,
        "explanations": [
            "Os registos fundamentais iniciais exigidos incluem quem, quando e o quê. Faltou efetivamente documentar o nome de quem notificou o desvio.",
            "A identificação exata do software pode não ser imediatamente relevante no primeiro contacto e é adicionada pela triagem depois.",
            "O número físico da máquina é irrelevante neste instante se o ataque for focado em acesso de utilizador remoto à documentação."
        ]
    },
    // 23 - OFICIAL EXIN
    {
        "q": "Por que é importante auditar regularmente o sistema de gestão de segurança da informação (SGSI) da organização?",
        "options": [
            "Auditorias são um requisito comum em contratos de clientes para garantir segurança da informação.",
            "Auditorias são um elemento necessário para estar em conformidade com requisitos legais ou regulatórios.",
            "Auditorias detectam problemas relacionados à capacidade de cumprir os objetivos financeiros da organização.",
            "Auditorias detectam fragilidades na implementação de controles de segurança da informação."
        ],
        "answer": 3,
        "explanations": [
            "Os contratos de fornecimento raramente cobram auditorias de segurança específicas ao invés de SLAs rigorosos.",
            "A lei RGPD e equivalentes pedem boas práticas, mas não tornam as auditorias uma obrigatoriedade penal genérica.",
            "O objetivo da ISO 27001 não está centrado diretamente em medir desempenho financeiro de negócios.",
            "Auditorias (fase 'Check' do PDCA) servem estritamente para apontar brechas e avaliar se os controlos desenhados estão mesmo a ser seguidos e a funcionar."
        ]
    },
    // 24 - OFICIAL EXIN
    {
        "q": "Que documento contém uma regra que proíbe o uso do e-mail da empresa para fins pessoais?",
        "options": [
            "Certificado de boa índole",
            "Código de conduta",
            "Regulamento Geral sobre a Proteção de Dados (GDPR)",
            "Acordo de não divulgação (NDA)"
        ],
        "answer": 1,
        "explanations": [
            "O Registo Criminal de um colaborador não contém normas de acesso da empresa.",
            "As restrições de comportamento aceitável no escritório estão tipicamente consagradas no Código de Conduta ou Política de Uso Aceitável.",
            "O RGPD/GDPR não estipula como uma empresa gere o limite pessoal das ferramentas informáticas internas.",
            "O NDA (Termo de Sigilo) proíbe apenas vazamento de segredos, e não o simples uso civil da ferramenta."
        ]
    },
    // 25 - OFICIAL EXIN
    {
        "q": "Quando um funcionário detecta um incidente, normalmente quem ele deve notificar primeiro?",
        "options": [
            "Help desk",
            "Information security manager (ISM)",
            "Information security officer (ISO)",
            "Gerente"
        ],
        "answer": 0,
        "explanations": [
            "Incidentes devem ser notificados ao nível de suporte operacional (Help Desk/Service Desk) centralizado para realizar a primeira triagem técnica e categorização rápida.",
            "Escalamento imediato direto a gestores superiores (ISM) quebra o protocolo hierárquico e satura a gestão.",
            "O ISO atua numa camada normativa de supervisão e não na triagem operacional a frio.",
            "O chefe do departamento não é a área técnica especializada para conter o dano inicial (ex: formatar vírus)."
        ]
    },
    // 26 - OFICIAL EXIN
    {
        "q": "Qual é a forma mais eficaz de criar conscientização sobre segurança da informação entre os funcionários?",
        "options": [
            "Ter como foco treinamento sobre conscientização para o time de gestão",
            "Enviar todos os funcionários para um treinamento externo sobre segurança da informação",
            "Criar um programa de conscientização específico para a organização",
            "Utilizar um curso de treinamento genérico online sobre segurança da informação"
        ],
        "answer": 2,
        "explanations": [
            "Se treinar apenas a gestão, a base de funcionários continuará a ser a principal porta de entrada para ataques sociais.",
            "Formações de prateleira ou conferências externas geralmente omitem as particularidades de infraestrutura, termos e cultura da sua empresa específica.",
            "Na ISO 27001, a máxima eficácia acontece quando o plano reflete precisamente a política, a realidade e as funções internas específicas (Programa Específico).",
            "Treinamento online genérico perde apelo, interesse e não ensina como usar o processo disciplinar interno."
        ]
    },
    // 27 - OFICIAL EXIN
    {
        "q": "Que controle físico gerencia o acesso às informações de uma organização?",
        "options": [
            "Instalação de ar-condicionado",
            "Proibição do uso de pen drives",
            "Exigência de nome de usuário e senha",
            "Uso de vidro inquebrável"
        ],
        "answer": 3,
        "explanations": [
            "Ar condicionado é controlo ambiental, que gere temperatura, não restrição ao acesso da informação em si.",
            "A proibição documental de pen drives cai na categoria de 'Controlo Administrativo/Organizacional'.",
            "Senhas informáticas pertencem estritamente à classe de 'Controlos Lógicos/Técnicos'.",
            "Instalar paredes de alvenaria, biometria ou vidros blindados (inquebráveis) restringe fisicamente os indivíduos, enquadrando-se em Controlo Físico perimetral."
        ]
    },
    // 28 - OFICIAL EXIN
    {
        "q": "Um centro de dados usa bancos de baterias, mas não tem gerador de energia. Qual é o risco associado a essa situação para a disponibilidade do centro de dados?",
        "options": [
            "A energia principal pode não voltar automaticamente quando a energia for restabelecida, pois é preciso ter um gerador de energia para isso.",
            "O corte da energia principal pode durar mais do que alguns minutos ou horas, o que causará falta de energia.",
            "A vida útil dos bancos de baterias é limitada, então eles podem ficar sem diesel e parar de funcionar após alguns dias.",
            "Após algumas horas, os bancos de baterias devem ser alimentados pelo gerador de energia, logo eles oferecem apenas proteção limitada."
        ],
        "answer": 1,
        "explanations": [
            "A funcionalidade de retornar a infraestrutura quando a rede elétrica volta é automática e não carece de um gerador para comutar.",
            "Os bancos de UPS (No-breaks/baterias) suportam a carga apenas para oscilações ou para permitir um encerramento seguro (durando no máximo alguns minutos). A falta do gerador compromete apagões mais longos.",
            "A alternativa comete um erro primário: misturar 'bateria' com 'gasóleo/diesel', combustível usado apenas por geradores mecânicos.",
            "A formulação está incorreta; a bateria esgota rapidamente, quem protege de cortes de longa duração ativamente é unicamente o gerador."
        ]
    },
    // 29 - OFICIAL EXIN
    {
        "q": "Por que há ar-condicionado na sala dos servidores?",
        "options": [
            "As fitas de backup (cópia de segurança) são feitas de um plástico fino que não resiste a altas temperaturas.",
            "Os funcionários que trabalham na sala dos servidores não devem trabalhar no calor.",
            "Na sala dos servidores, o ar deve ser refrigerado e o calor produzido pelos equipamentos deve ser removido. O ar-condicionado também desumidifica e filtra o ar da sala.",
            "A sala dos servidores é a melhor forma de refrigerar o ar do escritório."
        ],
        "answer": 2,
        "explanations": [
            "Fitas de backup NUNCA devem estar guardadas fisicamente na mesma sala do servidor principal, pois um sinistro destruiria ambas.",
            "A prioridade regulatória do ar ambiente no Data Center centra-se nos equipamentos caros e não no conforto dos operadores.",
            "O hardware informático intensivo emite quantias perigosas de calor. O AC regula a temperatura (arrefecimento) e mantem as taxas de humidade apropriadas para prevenir estática (secos demais) e condensação (húmidos demais).",
            "Centralizar o AC de um edifício corporativo num Data Center isolado não faz qualquer sentido mecânico."
        ]
    },
    // 30 - OFICIAL EXIN
    {
        "q": "Na segurança física, diversos anéis de proteção podem ser usados, nos quais diferentes medidas podem ser tomadas. O que não é um anel de proteção?",
        "options": [
            "Prédio",
            "Área intermediária",
            "Área segura",
            "Anel externo"
        ],
        "answer": 1,
        "explanations": [
            "O perímetro/estrutura base do Prédio é o segundo anel típico da defesa em profundidade física.",
            "A literatura da EXIN descreve especificamente Anel externo, Prédio, Espaço de trabalho e Área Segura. Não existe nenhuma designação oficial de 'área intermediária'.",
            "A 'Área Segura' (como a Sala Cofre e Datacenter) representa o anel final mais protegido e restrito.",
            "O Anel Externo (Ex: cancelas, luzes, muros) é a primeira barreira do conceito."
        ]
    },
    // 31 - OFICIAL EXIN
    {
        "q": "O controle para proteger um ativo depende do tipo de ativo. Qual é a forma mais apropriada de proteger o ativo?",
        "options": [
            "Proteger um formulário preenchendo-o e assinando-o",
            "Proteger um laptop alocando-o a um único usuário",
            "Proteger um pen drive com criptografia",
            "Proteger uma conexão de internet com um backup (cópia de segurança)"
        ],
        "answer": 2,
        "explanations": [
            "Um preenchimento de papel em si não fornece defesa contra desastres, apenas validade administrativa (não protege confidencialidade, nem furto).",
            "Atrelar o portátil a uma só pessoa ajuda no inventário (Accounting), mas não impede a máquina de ser intercetada e os seus dados expostos.",
            "A criptografia de armazenamento em massa (Full-disk / Flash encryption) é o controlo universal aceite para anular o risco inerente à perda física ou roubo de pendrives portáteis.",
            "Os links de internet protegem-se com Links Redundantes de telecomunicações de diferentes vias, e não realizando um 'backup' da conexão."
        ]
    },
    // 32 - OFICIAL EXIN
    {
        "q": "Que controle de segurança da informação ajuda a desenvolver sistemas tendo em conta a segurança da informação?",
        "options": [
            "Garantir redundância dos servidores",
            "Implementar controles físicos nas entradas",
            "Verificar os antecedentes dos funcionários",
            "Utilizar classificação de dados nos ativos de informação"
        ],
        "answer": 0,
        "explanations": [
            "A redundância da arquitetura central deve ser considerada e incorporada logo na génese e desenvolvimento estrutural dos sistemas (Security by Design) para evitar quedas e SPOF (pontos únicos de falha).",
            "Isto está associado à infraestrutura predial física e RH, e não às diretrizes focadas no ciclo de programação e desenvolvimento de sistemas.",
            "Background checks lidam com segurança de Recursos Humanos (Controlo Administrativo), exterior ao código/sistema.",
            "A classificação de dados afeta quem acede ao dado, e não no desenvolvimento inicial arquitetónico da resistência estrutural do sistema per se."
        ]
    },
    // 33 - OFICIAL EXIN
    {
        "q": "Uma organização muda sua política. A partir de agora, os funcionários estão autorizados a trabalhar remotamente. Que controle deve ser implementado agora?",
        "options": [
            "Criar V-LANs para segmentar a rede corporativa",
            "Criptografar as informações da rede corporativa",
            "Instalar firewalls na rede corporativa",
            "Usar uma VPN para se conectar à rede corporativa"
        ],
        "answer": 3,
        "explanations": [
            "A segmentação por VLAN protege a lateralização interna, que deveria já estar feita independentemente da adição de escritórios em casa.",
            "A criptografia central na base de dados (Storage) é essencial sempre, não sendo uma especificidade apenas ativada pelo novo regime de teletrabalho.",
            "Os firewalls já deveriam ser a barreira padrão entre a empresa e o resto da Internet desde o dia 1 de operação corporativa.",
            "A adoção de VPN (Rede Privada Virtual) torna-se mandatória e essencial para que a via de comunicação (em trânsito) entre o router doméstico exposto do funcionário e o servidor corporativo seja blindada."
        ]
    },
    // 34 - OFICIAL EXIN
    {
        "q": "Os funcionários de uma organização trabalham com laptops protegidos por criptografia assimétrica. Todos os consultores usam o mesmo par de chaves para manter barato o gerenciamento das chaves. Se alguma informação for comprometida, novas chaves devem ser fornecidas. Em que caso novas chaves devem ser fornecidas?",
        "options": [
            "Quando a chave privada se torna conhecida",
            "Quando a chave pública se torna conhecida",
            "Quando a infraestrutura de chave pública (ICP) se torna conhecida"
        ],
        "answer": 0,
        "explanations": [
            "No algoritmo Assimétrico (Ex: RSA), o secretismo total da Chave Privada é o único sustentáculo da segurança da cifragem. Se vaza, os dados podem ser expostos em segundos e exige revogação e emissão instantânea.",
            "O nome diz tudo: a Chave Pública já é conhecida globalmente por definição; ela é entregue publicamente de propósito.",
            "A infraestrutura central tecnológica de emissão (ICP/PKI) não é secreta e tem métodos operacionais conhecidos globalmente (ex: Autoridades Certificadoras)."
        ]
    },
    // 35 - OFICIAL EXIN
    {
        "q": "Que tipo de segurança uma infraestrutura de chave pública (ICP) oferece?",
        "options": [
            "Uma ICP garante que os backups (cópias de segurança) dos dados da empresa sejam feitos regularmente.",
            "Uma ICP mostra aos clientes que um negócio na internet é seguro.",
            "Uma ICP verifica qual pessoa ou sistema pertence a uma chave pública específica."
        ],
        "answer": 2,
        "explanations": [
            "Os processos de backup referem-se à Continuidade do Negócio / Availability e não têm vinculação nenhuma com algoritmos ICP.",
            "Mostrar o cadeado da internet indica a presença de cifragem, mas um cibercriminoso pode comprar um certificado, logo a infraestrutura por si só não garante ao utilizador um 'negócio honesto'.",
            "A finalidade única de uma ICP (PKI - Public Key Infrastructure) e de uma Autoridade de Certificação (CA) é auditar e atestar indiscutivelmente (Não-Repúdio) a quem, pessoa ou IP de servidor, pertence o código público associado."
        ]
    },
    // 36 - OFICIAL EXIN
    {
        "q": "Que tipo de malware é um programa que, além da função que aparentemente desempenha, realiza propositalmente atividades secundárias?",
        "options": [
            "Bomba lógica",
            "Spyware",
            "Trojan",
            "Worm"
        ],
        "answer": 2,
        "explanations": [
            "A bomba de lógica acorda em silêncio ao atingir uma data ou condição paramétrica; não se mascara habitualmente através de um uso inofensivo simultâneo.",
            "Spywares operam maioritariamente escondidos sem oferecer nenhuma função primária de 'aparente utilidade' ao utilizador.",
            "O Cavalo de Troia (*Trojan*) disfarça-se enganadoramente como um ficheiro útil e apetecível (ex: um jogo inofensivo ou folha de cálculo), e paralelamente solta a sua carga maliciosa indesejada.",
            "O foco principal do Worm é arrastar-se lateralmente entre computadores por fraquezas de SMB, e não enganar pessoas simulando atividades úteis."
        ]
    },
    // 37 - OFICIAL EXIN
    {
        "q": "Que tipo de malware cria uma rede de computadores contaminados ao se replicar?",
        "options": [
            "Bomba lógica",
            "Spyware",
            "Trojan",
            "Worm"
        ],
        "answer": 3,
        "explanations": [
            "As bombas lógicas são detonadas localmente pela verificação de uma determinada cláusula e não atuam como agentes infeciosos espalhando-se.",
            "O spyware regista passivamente e transmite informações em formato de Keylogger, e não se propaga para redes infetadas com poder viral autônomo.",
            "O Trojan, como mencionado, requer a ação humana por desatenção para interagir com a camuflagem maliciosa, incapaz de voar sozinho de rede em rede.",
            "O Worm (Verme) tira partido autônomo de vulnerabilidades abertas em infraestrutura para multiplicar-se silenciosamente (replicação agressiva) por todas as máquinas adjacentes de rede."
        ]
    },
    // 38 - OFICIAL EXIN
    {
        "q": "Qual é o ato legislativo ou regulatório relacionado à segurança da informação que pode ser imposto a todas as organizações?",
        "options": [
            "Regulamento Geral sobre a Proteção de Dados (GDPR)",
            "Direitos de propriedade intelectual (PI)",
            "ISO/IEC 27001",
            "ISO/IEC 27002"
        ],
        "answer": 0,
        "explanations": [
            "Todas as organizações comerciais ou não comerciais são obrigadas a submeterem-se, pela força das coimas governamentais e normativas vigentes, aos princípios de Privacidade estipulados pela Lei (GDPR ou equivalentes estatais como a LGPD).",
            "Envolve infrações civis, mas não compele estruturalmente à segurança cibernética em todos os seus procedimentos vitais.",
            "A Norma ISO 27001 não detém caráter coercivo punitivo da lei – trata-se de um sistema de avaliação voluntária que uma corporação segue (ou não) por objetivos de qualidade / certificação competitiva.",
            "Representando o Manual Prático de Boas Ações, ninguém sofre repercussões judiciais ou fechamento de portas legais apenas por discordar da ISO 27002."
        ]
    },
    // 39 - OFICIAL EXIN
    {
        "q": "Que norma ISO tem como foco a implementação de controles de segurança da informação?",
        "options": [
            "ISO/IEC 27000",
            "ISO/IEC 27001",
            "ISO/IEC 27002",
            "ISO/IEC 27005"
        ],
        "answer": 2,
        "explanations": [
            "Serve meramente como vocabulário, definindo glossários terminológicos para a família de normas.",
            "A 27001 prescreve as obrigatoriedades mandatárias e os passos do Sistema SGSI a certificar (Foco na Gestão/Cláusulas).",
            "A Norma 27002 providencia as diretrizes não sancionáveis, sugestões detalhadas e as melhores táticas operacionais para guiar quem necessita de Implementar (na prática) os controlos selecionados do Anexo A.",
            "Esta está vocacionada estritamente e especializada apenas nos cálculos quantitativos e métodos de Avaliação de Risco."
        ]
    },
    // 40 - OFICIAL EXIN
    {
        "q": "Que organização tem as normas mais comumente usadas na Europa?",
        "options": [
            "Instituto Nacional Americano de Padrões (ANSI)",
            "Organização Internacional de Padronização (ISO)",
            "Instituto Nacional de Padrões e Tecnologia (NIST)"
        ],
        "answer": 1,
        "explanations": [
            "Como sugere o título, é um órgão restrito ao continente Norte Americano e às jurisdições regulatórias dos EUA.",
            "Devido à unificação global do seu código e ao alinhamento com a Comissão Europeia de Normalização, as matrizes suíças da ISO predominam expressamente sobre todos os procedimentos de governação do Continente Europeu.",
            "Referência gigante global de cibernética e agência civil vinculada ao Departamento de Comércio dos EUA, sendo padronização de compliance massiva, mas tipicamente mandatória e primária para o Estado Americano."
        ]
    }
];

// ==========================================
// 2. BANCO DE QUESTÕES DESAFIO — PADRÃO ESTRITO EXIN (160 QUESTÕES)
// Total: 200 Questões (40 Oficiais + 160 Geradas por IA com base na EXIN)
// ==========================================
const extraQuestions = [
    // 1 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Durante o inventário de ativos, um analista avalia um repositório contendo milhões de registros de chamadas ainda não processados e um relatório executivo de faturamento enviado à diretoria. Sobre esses dois elementos na literatura da EXIN, é correto afirmar que:",
        "options": [
            "O repositório contém apenas dados sem valor intrínseco, passando a exigir controles de segurança apenas após ser convertido em relatório.",
            "O repositório contém dados brutos e o relatório contém informação contextualizada, sendo que ambos possuem valor e exigem proteção.",
            "Ambos são classificados estritamente como informação, pois qualquer registro armazenado em banco de dados eletrônico já possui significado.",
            "O relatório contém dados estruturados para armazenamento, enquanto o repositório contém informação exclusiva para análise de fluxo."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: dados brutos também possuem valor para a organização e exigem controles de segurança antes mesmo do processamento.",
            "Correta: dados são fatos brutos e informação são dados dotados de significado e contexto para o destinatário; ambos têm valor e exigem segurança.",
            "Incorreta: registros brutos sem contexto atribuído a um destinatário são dados, e não informação.",
            "Incorreta: os conceitos foram invertidos; o relatório entregue ao destinatário é informação."
        ]
    },
    // 2 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Uma organização decide iniciar duas frentes de trabalho: a primeira visa mapear como os documentos tramitam entre os setores comercial e financeiro; a segunda visa garantir que o valor estratégico desses documentos seja identificado e explorado pelo negócio. Essas frentes correspondem, respectivamente, a:",
        "options": [
            "Gerenciamento da Informação e Classificação da Informação.",
            "Classificação da Informação e Designação de Ativos.",
            "Análise da Informação e Gerenciamento da Informação.",
            "Análise de Impacto no Negócio (BIA) e Gestão de Riscos."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: mapear o fluxo através da organização é o foco da Análise da Informação, e não do Gerenciamento.",
            "Incorreta: Classificação estrutura pela sensibilidade e Designação aplica rótulos.",
            "Correta: a Análise da Informação foca em entender como a informação flui pela organização; o Gerenciamento da Informação foca em identificar e aproveitar o seu valor.",
            "Incorreta: BIA e Gestão de Riscos tratam de continuidade e ameaças, não do fluxo e valor informacional primário."
        ]
    },
    // 3 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Em uma auditoria de banco de dados, constatou-se que os registros financeiros não sofreram qualquer acesso externo indevido e o servidor operou com 100% de tempo ativo. Contudo, uma falha de script truncou as casas decimais das transações e omitiu os registros do último turno. Quais conceitos foram diretamente comprometidos?",
        "options": [
            "Disponibilidade e Autenticidade, que compõem o controle de acesso lógico.",
            "Exatidão e Completude, que são subaspectos diretos do pilar da Integridade.",
            "Posse e Utilidade, que substituem a Integridade na norma ISO/IEC 27001.",
            "Confidencialidade e Não-repúdio, devido à omissão de transações no relatório."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: o servidor operou com 100% de disponibilidade e a origem dos dados não foi falsificada.",
            "Correta: a precisão dos valores (Exatidão) e a presença integral de todos os registros (Completude) são os dois componentes fundamentais da Integridade.",
            "Incorreta: o Hexagrama Parkeriano não substitui a Integridade na ISO 27001, e o problema descrito é de alteração/omissão de dados.",
            "Incorreta: não houve vazamento a terceiros nem negação de autoria."
        ]
    },
    // 4 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Um cofre portátil contendo fitas LTO de backup criptografadas com AES-256 é furtado durante o transporte externo. Considerando que a chave de descriptografia permaneceu exclusiva na matriz e que existe uma segunda cópia das fitas no servidor principal, qual atributo do Hexagrama Parkeriano foi imediatamente violado no furto?",
        "options": [
            "Confidencialidade da informação armazenada nas fitas.",
            "Utilidade dos dados mantidos na sede da organização.",
            "Posse ou Controle sobre o suporte físico furtado.",
            "Autenticidade da origem dos registros de backup."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: como as fitas estão fortemente criptografadas e a chave não foi levada, o conteúdo permanece ilegível para o ladrão.",
            "Incorreta: a sede possui cópia e a chave correspondente, mantendo a utilidade operacional na matriz.",
            "Correta: a perda da custódia física da mídia, mesmo sem quebra do sigilo criptográfico, viola imediatamente o atributo de Posse ou Controle.",
            "Incorreta: a autenticidade dos registros não é alterada pela perda física do cofre."
        ]
    },
    // 5 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Após uma atualização de sistema, uma base histórica de contratos continuou armazenada de forma íntegra, acessível na rede interna e protegida por controle de acesso, mas a tabela de conversão de caracteres foi corrompida, exibindo apenas símbolos indecifráveis para os analistas. Segundo o Hexagrama Parkeriano, houve perda primária de:",
        "options": [
            "Disponibilidade da infraestrutura de rede.",
            "Posse ou Controle sobre o banco de dados.",
            "Confidencialidade perimetral do servidor.",
            "Utilidade da informação para a sua finalidade."
        ],
        "answer": 3,
        "explanations": [
            "Incorreta: o servidor e os arquivos continuam online e acessíveis na rede.",
            "Incorreta: a organização mantém total detenção física e lógica do servidor.",
            "Incorreta: não houve exposição dos dados a usuários não autorizados.",
            "Correta: quando a informação está disponível e íntegra na origem, mas em formato ininterpretável ou inútil na prática, compromete-se a Utilidade."
        ]
    },
    // 6 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Na gestão de ativos de informação segundo a ISO/IEC 27002, qual é a distinção exata entre a finalidade da 'Classificação da Informação' e a da 'Designação (Rotulagem)'?",
        "options": [
            "A Classificação estrutura a informação conforme sua sensibilidade e criticidade; a Designação aplica a marcação física ou eletrônica para permitir seu reconhecimento.",
            "A Classificação é executada tecnicamente pelo Custodiante de TI; a Designação é aprovada estrategicamente pelo Proprietário do Ativo.",
            "A Classificação aplica-se exclusivamente a bancos de dados digitais; a Designação aplica-se exclusivamente a documentos impressos em papel.",
            "A Classificação define o tempo de retenção legal para descarte; a Designação criptografa automaticamente o conteúdo do arquivo."
        ],
        "answer": 0,
        "explanations": [
            "Correta: classificar categoriza o ativo pelo grau de sensibilidade; designar (rotular) materializa visualmente ou por metadados essa categoria.",
            "Incorreta: quem define a classificação é o Proprietário do Ativo, nunca o Custodiante.",
            "Incorreta: ambas as etapas aplicam-se tanto a meios físicos quanto digitais.",
            "Incorreta: rotular um arquivo não criptografa seu conteúdo automaticamente."
        ]
    },
    // 7 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "O Diretor Jurídico classificou os autos de uma fusão empresarial como 'Altamente Confidencial'. Concluída a operação e divulgado o fato relevante à bolsa de valores, o documento precisa ser reclassificado como 'Público'. Quem possui autoridade formal para autorizar essa alteração?",
        "options": [
            "O Administrador de Sistemas (Custodiante) responsável pelo servidor de arquivos.",
            "O Auditor Líder responsável pela certificação ISO/IEC 27001 da organização.",
            "O Diretor Jurídico na qualidade de Proprietário do Ativo (Asset Owner).",
            "O Analista de Políticas (Information Security Policy Officer) do SGSI."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: o Custodiante apenas implementa tecnicamente a mudança determinada pelo Proprietário.",
            "Incorreta: auditores verificam conformidade e não têm autoridade executiva sobre ativos.",
            "Correta: somente o Proprietário do Ativo detém autoridade para definir, revisar ou rebaixar o nível de classificação da informação sob sua responsabilidade.",
            "Incorreta: o Policy Officer mantém o texto das políticas corporativas, não gerenciando ativos individuais de negócio."
        ]
    },
    // 8 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Na estrutura de governança da segurança da informação, quatro papéis interagem com as diretrizes corporativas. Assinale a alternativa que relaciona corretamente o papel à sua responsabilidade exata segundo a literatura da EXIN:",
        "options": [
            "A Gestão Geral converte os objetivos de negócio em objetivos de segurança, enquanto o CISO executa os backups diários.",
            "O CISO converte a estratégia de negócios em estratégia de segurança, enquanto o ISO desenvolve e aplica a política no nível da sua unidade de negócios.",
            "O Information Security Policy Officer aprova o orçamento global do SGSI, enquanto o LISO emite a certificação ISO/IEC 27001 das filiais.",
            "O LISO define a estratégia global da matriz, enquanto o Custodiante determina o valor comercial e a classificação dos ativos."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: quem converte a estratégia de negócio em estratégia de segurança é o CISO, e backups cabem ao Custodiante.",
            "Correta: o CISO atua na tradução estratégica corporativa global, e o ISO desdobra e supervisiona a política dentro da unidade de negócios específica.",
            "Incorreta: o Policy Officer apenas redige/mantém o documento da política, e o LISO cuida da adesão às leis locais e segurança física da filial.",
            "Incorreta: a estratégia global vem da matriz (Gestão Geral/CISO) e a classificação cabe ao Proprietário do Ativo."
        ]
    },
    // 9 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Ao analisar a documentação de um SGSI, um auditor lê dois documentos: o Documento X declara o direcionamento e o apoio da alta administração para a segurança da informação; o Documento Y concretiza esse direcionamento detalhando os controles selecionados, prazos, orçamentos e responsáveis. Os Documentos X e Y são, respectivamente:",
        "options": [
            "Plano de Segurança da Informação e Política de Segurança da Informação.",
            "Declaração de Aplicabilidade (SoA) e Código de Conduta.",
            "Política de Segurança da Informação e Plano de Segurança da Informação.",
            "Diretriz de Segurança (Guideline) e Procedimento Operacional Padrão."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: a ordem está invertida; quem dá orientação geral é a Política e quem concretiza em detalhes é o Plano.",
            "Incorreta: a SoA lista a aplicabilidade do Anexo A e o Código de Conduta rege o comportamento dos colaboradores.",
            "Correta: a Política fornece orientação e suporte da direção; o Plano concretiza a política com o detalhamento tático/operacional.",
            "Incorreta: Diretrizes são apenas recomendações opcionais e Procedimentos são passos operacionais de tarefas."
        ]
    },
    // 10 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Na hierarquia normativa interna, qual é a diferença fundamental entre um 'Procedimento Operacional' e uma 'Diretriz de Segurança' (Guideline)?",
        "options": [
            "O Procedimento Operacional descreve passos obrigatórios para executar uma atividade; a Diretriz tem caráter orientativo e recomendatório, sem obrigatoriedade estrita.",
            "A Diretriz é um documento estratégico assinado pelo Presidente; o Procedimento é uma recomendação opcional criada por usuários finais.",
            "O Procedimento aplica-se exclusivamente a fornecedores externos; a Diretriz aplica-se exclusivamente a auditores internos.",
            "A Diretriz possui força de lei governamental; o Procedimento substitui a Política de Segurança da Informação."
        ],
        "answer": 0,
        "explanations": [
            "Correta: procedimentos são mandatórios e determinam o 'como fazer' passo a passo; diretrizes (guidelines) oferecem aconselhamento e boas práticas flexíveis.",
            "Incorreta: o documento estratégico da alta direção é a Política, e procedimentos são obrigatórios.",
            "Incorreta: ambos são documentos internos voltados às operações da organização.",
            "Incorreta: nenhum documento interno tem força de lei estatal nem substitui a Política de Segurança."
        ]
    },
    // 11 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Sobre o escopo e a finalidade das normas que compõem a família ISO/IEC 27000, assinale a afirmação tecnicamente correta:",
        "options": [
            "A ISO/IEC 27001 fornece diretrizes opcionais para implementação de controles, enquanto a ISO/IEC 27002 especifica os requisitos obrigatórios para certificação do SGSI.",
            "A ISO/IEC 27000 estabelece a metodologia de cálculo de riscos, enquanto a ISO/IEC 27005 define exclusivamente o vocabulário e os termos da série.",
            "A ISO/IEC 27001 especifica os requisitos normativos certificáveis do SGSI, enquanto a ISO/IEC 27002 fornece diretrizes e boas práticas para a implementação dos controles.",
            "Tanto a ISO/IEC 27001 quanto a ISO/IEC 27002 são normas de certificação obrigatória impostas por força de lei a todas as empresas europeias."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: os papéis da 27001 e da 27002 foram invertidos.",
            "Incorreta: os papéis da 27000 (vocabulário) e da 27005 (gestão de riscos) foram invertidos.",
            "Correta: apenas a 27001 contém requisitos ('deve') auditáveis para certificação do SGSI; a 27002 atua como catálogo de diretrizes para implementar controles.",
            "Incorreta: normas ISO são de adoção voluntária (não são leis) e a 27002 não é certificável."
        ]
    },
    // 12 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma organização em processo de certificação ISO/IEC 27001 deseja excluir determinados itens normativos alegando que não são aplicáveis ao seu modelo de negócios. De acordo com as regras da norma, o que é permitido excluir?",
        "options": [
            "Qualquer requisito das cláusulas 4 a 10, desde que autorizado pelo CISO no manual interno.",
            "Apenas os controles do Anexo A, desde que a exclusão seja formalmente justificada na Declaração de Aplicabilidade (SoA).",
            "Apenas a etapa de Auditoria Interna (Cláusula 9.2), caso a empresa já possua auditoria externa contratada.",
            "Nenhum item da norma ou do Anexo A pode ser excluído sob qualquer justificativa."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: as cláusulas 4 a 10 são obrigatórias em sua totalidade e não admitem exclusão.",
            "Correta: controles do Anexo A podem ser excluídos se não forem aplicáveis aos riscos ou processos da empresa, mediante justificativa documentada na SoA.",
            "Incorreta: a Auditoria Interna faz parte da Cláusula 9 e é estritamente obrigatória mesmo havendo auditoria externa.",
            "Incorreta: o Anexo A é flexível e permite exclusões justificadas na SoA."
        ]
    },
    // 13 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "No ciclo PDCA aplicado ao Sistema de Gestão de Segurança da Informação (SGSI), em quais fases ocorrem, respectivamente: (1) a elaboração da Declaração de Aplicabilidade; (2) a execução do Plano de Tratamento de Riscos; (3) a Análise Crítica pela Direção; e (4) a implementação de ações corretivas?",
        "options": [
            "1: Plan; 2: Plan; 3: Check; 4: Do.",
            "1: Do; 2: Plan; 3: Act; 4: Check.",
            "1: Plan; 2: Do; 3: Check; 4: Act.",
            "1: Check; 2: Do; 3: Plan; 4: Act."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: a execução prática do plano de tratamento ocorre na fase Do, e ações corretivas pertencem à fase Act.",
            "Incorreta: a SoA é elaborada no planejamento (Plan), e a Análise Crítica pela Direção pertence à verificação (Check).",
            "Correta: SoA = Plan; Implantar controles/plano de tratamento = Do; Auditoria e Análise Crítica da Direção = Check; Ações corretivas = Act.",
            "Incorreta: a SoA pertence à fase Plan, e não à fase Check."
        ]
    },
    // 14 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um analista de riscos documentou todas as ameaças que cercam o data center da empresa e mapeou todas as vulnerabilidades existentes nos servidores. Com base apenas nessas duas listas, por que ele ainda NÃO consegue determinar o nível de risco para a organização?",
        "options": [
            "Porque o risco só pode ser determinado após a compra e instalação física dos controles preventivos.",
            "Porque ameaças e vulnerabilidades indicam apenas a probabilidade de ocorrência, faltando avaliar as consequências (impacto) do evento para o negócio.",
            "Porque a norma ISO/IEC 27001 exige que a análise seja feita exclusivamente por auditores externos independentes.",
            "Porque vulnerabilidades técnicas não fazem parte do cálculo de risco, devendo ser substituídas pelo custo das licenças de software."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: a determinação do risco ocorre antes da escolha e compra dos controles.",
            "Correta: conforme a EXIN, determinar o risco exige conhecer dois fatores: a probabilidade de algo acontecer (ameaça × vulnerabilidade) e as suas consequências (impacto) para a organização.",
            "Incorreta: a avaliação de riscos é conduzida internamente pela própria organização na fase Plan.",
            "Incorreta: vulnerabilidades são essenciais para estimar a probabilidade na equação do risco."
        ]
    },
    // 15 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Considere três situações que ameaçam a sala de servidores: (I) infiltração de água por rompimento de tubulação predial; (II) introdução de malware através de um pen drive conectado por um técnico; (III) falha de refrigeração por acúmulo de poeira nos filtros. Quanto à origem, essas ameaças classificam-se como:",
        "options": [
            "I: Não humana; II: Não humana (técnica); III: Humana acidental.",
            "I: Humana acidental; II: Humana intencional; III: Não humana.",
            "I: Não humana; II: Humana; III: Não humana.",
            "I: Vulnerabilidade física; II: Ameaça lógica; III: Dano indireto."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: um pen drive nunca se conecta sozinho; por exigir ação de uma pessoa, é sempre uma ameaça humana.",
            "Incorreta: rompimento hidráulico/inundação é classificado como ameaça não humana na literatura da EXIN.",
            "Correta: vazamentos/inundações (I) e poeira ambiental (III) são ameaças não humanas; o uso de pen drive infectado (II) é ameaça humana.",
            "Incorreta: todas as três situações descrevem causas potenciais de incidentes (Ameaças)."
        ]
    },
    // 16 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um curto-circuito provoca um incêndio na sala de telecomunicações. As chamas destroem dois roteadores e derretem os cabos de fibra óptica. O sistema de combate a incêndio dispara água, que escorre para o andar inferior e queima a central telefônica. Além disso, a empresa perde clientes na semana seguinte pela demora no atendimento. Nesse cenário, são classificados como Danos Indiretos:",
        "options": [
            "Os dois roteadores destruídos pelas chamas e os cabos de fibra óptica derretidos pelo calor.",
            "Apenas os cabos derretidos, pois os roteadores e a central telefônica são ativos de hardware.",
            "A queima da central telefônica pela água do combate ao incêndio e a perda subsequente de clientes/reputação.",
            "Apenas a perda de clientes, pois qualquer dano físico a equipamentos dentro do prédio é classificado como dano direto."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: equipamentos queimados ou derretidos diretamente pelo fogo/calor são Danos Diretos.",
            "Incorreta: cabos derretidos pelo calor do incêndio também são Danos Diretos.",
            "Correta: tanto os danos colaterais causados pela água usada para apagar o fogo quanto a perda comercial/reputacional secundária são Danos Indiretos.",
            "Incorreta: na prova da EXIN, os danos causados pela água dos bombeiros/extintores são o exemplo clássico de Dano Indireto físico."
        ]
    },
    // 17 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Durante a etapa de Análise de Riscos, a equipe de segurança realiza diversas atividades diagnósticas. Assinale a alternativa que apresenta uma atividade que NÃO pertence aos objetivos da Análise de Riscos, mas sim a uma etapa posterior:",
        "options": [
            "Identificar os ativos de informação da empresa e determinar o seu valor para os processos de negócio.",
            "Mapear as principais ameaças e vulnerabilidades que afetam o escopo definido.",
            "Balancear os custos estimados de um possível incidente contra os custos de aquisição de um controle.",
            "Implementar as medidas de proteção e os controles técnicos selecionados na infraestrutura."
        ],
        "answer": 3,
        "explanations": [
            "Incorreta: identificar e valorar ativos é o primeiro objetivo da análise de riscos.",
            "Incorreta: determinar ameaças e vulnerabilidades faz parte do núcleo da análise de riscos.",
            "Incorreta: avaliar o equilíbrio custo-benefício entre o dano potencial e o custo do controle faz parte da análise de riscos.",
            "Correta: a implementação prática de medidas e controles não faz parte da Análise de Riscos; ocorre posteriormente na execução do Tratamento de Riscos."
        ]
    },
    // 18 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Na comparação entre os métodos de avaliação de riscos, qual característica distingue corretamente a 'Análise Quantitativa' da 'Análise Qualitativa'?",
        "options": [
            "A análise quantitativa calcula métricas monetárias objetivas (como SLE e ALE a partir do valor do ativo e frequência anual), enquanto a qualitativa utiliza escalas descritivas baseadas em cenários.",
            "A análise qualitativa exige dados históricos estatísticos de pelo menos dez anos, enquanto a quantitativa baseia-se apenas na intuição dos gestores.",
            "A análise quantitativa elimina a existência de risco residual, enquanto a análise qualitativa transfere o risco automaticamente.",
            "A análise qualitativa aplica-se exclusivamente a controles físicos, enquanto a análise quantitativa aplica-se apenas a controles criptográficos."
        ],
        "answer": 0,
        "explanations": [
            "Correta: a abordagem quantitativa expressa o risco financeiramente (AV, EF, SLE, ARO, ALE); a qualitativa usa categorias subjetivas/descritivas (Alto, Médio, Baixo).",
            "Incorreta: quem depende de séries históricas e estatísticas precisas (ARO) é a análise quantitativa.",
            "Incorreta: nenhum método de análise elimina riscos sozinho; ambos apenas medem o risco.",
            "Incorreta: ambos os métodos podem avaliar qualquer domínio de risco."
        ]
    },
    // 19 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Após concluir a avaliação de riscos, uma organização decide: (1) cancelar definitivamente um serviço online vulnerável que não trazia retorno; (2) instalar autenticação multifator no portal corporativo; (3) contratar uma apólice de seguro cibernético; e (4) documentar que não aplicará controles extras para pequenas oscilações na rede de visitantes. As estratégias (1), (2), (3) e (4) são, respectivamente:",
        "options": [
            "Reduzir, Evitar, Aceitar e Transferir.",
            "Evitar, Reduzir (Mitigar), Transferir (Compartilhar) e Aceitar (Suportar).",
            "Transferir, Reduzir, Evitar e Suportar.",
            "Evitar, Transferir, Reduzir e Ignorar."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: encerrar a atividade é Evitar, e contratar seguro é Transferir.",
            "Correta: encerrar a atividade = Evitar (1); aplicar controle MFA = Reduzir (2); contratar seguro = Transferir (3); assumir formalmente sem novo controle = Aceitar/Suportar (4).",
            "Incorreta: cancelar o serviço não é transferir, mas sim evitar.",
            "Incorreta: instalar MFA reduz o risco, não o transfere; além disso, 'ignorar' não é uma estratégia válida na norma."
        ]
    },
    // 20 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "No ciclo de vida de um incidente (Ameaça ➔ Incidente ➔ Dano ➔ Recuperação), uma empresa analisa quatro medidas: (I) instalar portas blindadas no data center; (II) usar sensores infravermelhos (PIR) de presença; (III) ativar um acordo de contingência (stand-by arrangement) transferindo a equipe para outra filial logo após um sinistro; e (IV) consertar os servidores danificados. Como essas medidas são classificadas?",
        "options": [
            "I: Preventiva; II: Repressiva; III: Corretiva; IV: Detectiva.",
            "I: Preventiva; II: Detectiva; III: Corretiva; IV: Repressiva.",
            "I: Preventiva; II: Detectiva; III: Repressiva; IV: Corretiva.",
            "I: Detectiva; II: Preventiva; III: Repressiva; IV: Transferência."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: sensores PIR apenas detectam (Detectiva) e o stand-by arrangement limita o dano durante a crise (Repressiva).",
            "Incorreta: na literatura oficial da EXIN, mudar para um stand-by arrangement (III) fica entre o Incidente e o Dano, sendo Repressiva; consertar danos (IV) é Corretiva.",
            "Correta: portas blindadas evitam a entrada (Preventiva); sensor PIR alerta (Detectiva); stand-by arrangement contém o impacto entre incidente e dano (Repressiva); reparo pós-dano restaura (Corretiva).",
            "Incorreta: portas blindadas são preventivas e consertar servidores é medida corretiva."
        ]
    },
    // 21 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Quatro organizações implementaram modelos distintos de controle de acesso lógico: na Empresa A, o criador de cada pasta decide livremente quem pode acessá-la; na Empresa B, o sistema bloqueia qualquer compartilhamento que viole os rótulos hierárquicos de sigilo atribuídos pelo administrador central; na Empresa C, os acessos são herdados automaticamente conforme o cargo ocupado no organograma; na Empresa D, o acesso é liberado dinamicamente avaliando declarações verificadas do solicitante. Os modelos A, B, C e D são:",
        "options": [
            "A: MAC; B: DAC; C: RBAC; D: CBAC.",
            "A: DAC; B: MAC; C: RBAC; D: CBAC.",
            "A: RBAC; B: MAC; C: DAC; D: SoD.",
            "A: DAC; B: CBAC; C: MAC; D: RBAC."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: DAC e MAC foram invertidos nas empresas A e B.",
            "Correta: dono decide = Discricionário (DAC); sistema impõe por rótulos = Mandatório (MAC); baseado em cargo/função = RBAC; baseado em reivindicações/declarações = CBAC.",
            "Incorreta: RBAC baseia-se em papéis/cargos e SoD é segregação de funções.",
            "Incorreta: MAC e CBAC foram invertidos."
        ]
    },
    // 22 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Qual é a justificativa técnica primária definida pela literatura da EXIN para a implementação da 'Segregação de Funções' (Segregation of Duties) em processos críticos?",
        "options": [
            "Distribuir a carga de trabalho igualmente para evitar gargalos de disponibilidade no atendimento.",
            "Responsabilizar solidariamente todos os membros do departamento caso ocorra uma auditoria interna.",
            "Minimizar a possibilidade de alterações não autorizadas ou não intencionais e o uso indevido dos ativos.",
            "Substituir a necessidade de monitorar trilhas de auditoria (logs) nas operações financeiras."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: distribuir carga para performance é gerenciamento de capacidade/escalabilidade, não segregação de funções.",
            "Incorreta: a responsabilização na ISO 27001 é individualizada (Accountability), e não solidária/coletiva.",
            "Correta: ao exigir que etapas críticas sejam divididas entre pessoas diferentes, reduz-se drasticamente o risco de fraude unilateral ou erro não detectado.",
            "Incorreta: a segregação de funções complementa, mas nunca substitui o registro e monitoramento de logs."
        ]
    },
    // 23 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "No fluxo técnico de controle de acesso lógico, um usuário digita sua matrícula funcional, apresenta seu token criptográfico dinâmico, recebe permissão de leitura apenas na pasta do seu projeto e tem a abertura do arquivo gravada em log. Se esse usuário for promovido a gerente de outro setor e receber o novo perfil sem que o administrador remova seu vínculo com o projeto antigo, ocorrerá:",
        "options": [
            "Uma falha na etapa de Autenticação conhecida como Falsa Aceitação (FAR).",
            "Uma falha na etapa de Autorização conhecida como Acúmulo de Privilégios (Privilege Creep).",
            "Um ataque de Engenharia Social na etapa de Identificação.",
            "Uma violação do protocolo NTP na etapa de Auditoria (Accounting)."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: a identidade do usuário é legítima (a autenticação funcionou); o problema está nas permissões excessivas.",
            "Correta: manter permissões antigas desnecessárias após mudança de cargo viola o Menor Privilégio na camada de Autorização, gerando o Privilege Creep.",
            "Incorreta: não houve manipulação psicológica nem falsidade na matrícula.",
            "Incorreta: o registro em log e o relógio do servidor funcionaram normalmente."
        ]
    },
    // 24 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Para fortalecer o login remoto, a equipe de TI avalia quatro propostas de combinação de credenciais: (I) senha alfanumérica + código PIN de 6 dígitos memorizado; (II) senha alfanumérica + resposta à pergunta 'cidade onde nasceu'; (III) cartão inteligente físico (Smartcard) + impressão digital; (IV) certificado digital instalado no token USB + código gerado por aplicativo autenticador no mesmo celular. Qual proposta implementa autenticamente a Autenticação Multifator (MFA) clássica?",
        "options": [
            "Apenas a proposta I, pois utiliza caracteres alfabéticos combinados com dígitos numéricos.",
            "Apenas a proposta II, pois exige duas etapas sequenciais de validação no teclado.",
            "Apenas a proposta III, pois combina categorias de natureza distinta ('algo que você tem' e 'algo que você é').",
            "Apenas a proposta IV, pois utiliza dois dispositivos eletrônicos portáteis simultaneamente."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: senha e PIN memorizado pertencem ambos à mesma categoria ('algo que você sabe').",
            "Incorreta: senha e pergunta secreta também pertencem à mesma categoria ('algo que você sabe').",
            "Correta: a MFA exige combinar pelo menos duas categorias diferentes entre Conhecimento (sabe), Posse (tem - Smartcard) e Biometria (é - impressão digital).",
            "Incorreta: token USB e celular pertencem ambos à categoria de posse ('algo que você tem')."
        ]
    },
    // 25 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Na proteção física em profundidade de uma instalação corporativa, um auditor inspeciona as medidas do exterior para o interior: cercas e sensores no perímetro do terreno; portas blindadas e vidro inquebrável na fachada; controle de crachás nas salas administrativas; e eclusa (Mantrap) na entrada do data center. Esses quatro níveis correspondem exatamente aos anéis:",
        "options": [
            "Anel externo, Área intermediária, Espaço de trabalho e Sala cofre.",
            "Perímetro público, Zona desmilitarizada (DMZ), Rede interna e Área segura.",
            "Anel externo, Prédio, Espaço de trabalho e Área segura.",
            "Anel perimetral, Fachada predial, Área intermediária e Área restrita."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: 'Área intermediária' não existe na classificação oficial dos 4 anéis da EXIN.",
            "Incorreta: DMZ e Rede interna são conceitos lógicos de topologia de rede.",
            "Correta: os quatro anéis físicos oficiais da literatura EXIN são: Anel externo, Prédio, Espaço de trabalho e Área segura.",
            "Incorreta: 'Área intermediária' é o distrator clássico cobrado pela EXIN para testar o conhecimento dos 4 anéis."
        ]
    },
    // 26 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Sobre os controles físicos e ambientais aplicados especificamente à Área Segura (sala de servidores / data center), assinale a alternativa que está integralmente alinhada à literatura oficial da EXIN:",
        "options": [
            "O sistema de ar-condicionado tem como função principal refrigerar a sala para impedir que as fitas magnéticas de backup guardadas nos armários locais derretam.",
            "A supressão automática de incêndio deve utilizar gás inerte (como Argônio ou Inergen) com alarme prévio de evacuação humana, evitando-se o pó químico por ser corrosivo aos circuitos.",
            "Os bancos de baterias (UPS) substituem a necessidade de geradores a combustível, pois mantêm o data center operando por vários dias durante apagões regionais.",
            "Os crachás de acesso físico entregues aos administradores devem exibir em destaque o nome e o endereço completo da empresa para facilitar a devolução em caso de extravio."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: fitas de backup jamais devem ser armazenadas dentro da mesma sala dos servidores.",
            "Correta: gases inertes apagam o fogo sem danificar eletrônicos (diferente do pó químico que corrói placas), mas exigem aviso prévio de evacuação devido à redução de oxigênio.",
            "Incorreta: baterias (UPS) duram apenas minutos ou poucas horas; cortes longos exigem gerador.",
            "Incorreta: crachás não devem conter o logotipo ou endereço da empresa para não revelar qual instalação abrem caso sejam perdidos na rua."
        ]
    },
    // 27 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Durante uma análise forense, quatro artefatos maliciosos foram identificados em incidentes distintos: (1) um utilitário de compressão de arquivos que funcionava normalmente, mas abria silenciosamente uma conexão reversa; (2) uma rotina no código do ERP programada para corromper tabelas caso uma data específica fosse atingida; (3) um código que explorou uma falha SMB e copiou a si mesmo automaticamente para 200 máquinas da sub-rede sem intervenção humana; (4) um módulo que alterou chamadas do kernel do sistema operacional para esconder processos ativos. Esses artefatos são:",
        "options": [
            "1: Vírus de macro; 2: Backdoor; 3: Trojan; 4: Spyware.",
            "1: Trojan; 2: Bomba lógica; 3: Worm; 4: Rootkit.",
            "1: Spyware; 2: Ransomware; 3: Vírus; 4: Bomba lógica.",
            "1: Trojan; 2: Backdoor; 3: Vírus; 4: Keylogger."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: autorreplicação autônoma em rede sem hospedeiro é Worm (3), e ocultação no kernel é Rootkit (4).",
            "Correta: função aparente útil + ação oculta = Trojan (1); disparo por condição/data = Bomba lógica (2); replicação autônoma em rede = Worm (3); ocultação profunda no kernel = Rootkit (4).",
            "Incorreta: nenhum dos itens descreve sequestro com pedido de resgate (Ransomware) ou necessidade de hospedeiro (Vírus).",
            "Incorreta: o item 2 é ativado por condição lógica (Bomba lógica) e o item 3 propaga-se sem arquivo hospedeiro (Worm)."
        ]
    },
    // 28 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Uma empresa já possui sua rede local protegida por firewalls de borda, segmentação em VLANs e servidores públicos isolados em uma DMZ. Ao alterar sua política de recursos humanos para permitir que os colaboradores trabalhem remotamente a partir de suas residências, qual controle técnico passa a ser especificamente exigido para proteger essa nova modalidade?",
        "options": [
            "Implementação de uma Rede Privada Virtual (VPN) para cifrar o tráfego em trânsito entre o dispositivo remoto e a rede corporativa.",
            "Substituição do modelo de controle de acesso RBAC pelo modelo Discricionário (DAC) nas pastas compartilhadas.",
            "Transferência dos bancos de dados internos da LAN para dentro da Zona Desmilitarizada (DMZ).",
            "Desativação do bloqueio padrão (Default Deny) no firewall externo para permitir conexões dinâmicas domésticas."
        ],
        "answer": 0,
        "explanations": [
            "Correta: firewalls, VLANs e DMZ já protegiam a sede; a novidade do trabalho remoto exige proteger o canal através da internet pública por meio de túnel VPN.",
            "Incorreta: mudar para DAC enfraqueceria o controle de permissões interno.",
            "Incorreta: bancos de dados críticos nunca devem ser colocados na DMZ exposta.",
            "Incorreta: desativar o Default Deny abriria a rede para ataques externos."
        ]
    },
    // 29 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Na avaliação da eficácia de Sistemas de Detecção e Prevenção de Intrusão (IDS/IPS), qual afirmação descreve corretamente o comportamento arquitetônico e os erros de detecção dessas ferramentas?",
        "options": [
            "O IDS opera em linha (in-line) descartando pacotes automaticamente, enquanto um Falso Positivo ocorre quando um ataque real passa sem gerar alerta.",
            "O IPS opera de forma passiva analisando apenas cópias de tráfego espelhado, enquanto a detecção por assinatura identifica ataques Dia-Zero (Zero-Day) inéditos.",
            "O IDS atua como controle detectivo gerando alertas e o IPS atua em linha bloqueando pacotes; já o Falso Negativo é o erro mais perigoso, pois um ataque real ocorre sem ser detectado.",
            "O Falso Negativo ocorre quando o IPS bloqueia o tráfego legítimo de um funcionário, comprometendo a confidencialidade da rede."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: quem opera em linha bloqueando pacotes é o IPS, e ataque real não detectado chama-se Falso Negativo.",
            "Incorreta: quem opera passivamente é o IDS, e ataques inéditos exigem detecção por anomalia (comportamental), pois ainda não possuem assinatura.",
            "Correta: o IDS detecta e alerta; o IPS previne bloqueando em linha; e no Falso Negativo o sensor falha em perceber uma intrusão real.",
            "Incorreta: bloquear tráfego legítimo por engano é um Falso Positivo (que afeta a disponibilidade)."
        ]
    },
    // 30 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Em uma comunicação protegida por criptografia assimétrica dentro de uma Infraestrutura de Chave Pública (ICP / PKI), a diretora Ana precisa enviar um arquivo confidencial para o gerente Bruno, garantindo simultaneamente o sigilo do conteúdo (Confidencialidade) e a prova irrefutável de que o arquivo partiu dela (Autenticidade e Não-repúdio). Quais chaves Ana deve utilizar?",
        "options": [
            "Cifrar o arquivo com a chave privada de Ana e assinar digitalmente com a chave pública de Bruno.",
            "Assinar digitalmente o hash do arquivo com a chave privada de Ana e cifrar o conteúdo com a chave pública de Bruno.",
            "Assinar digitalmente com a chave pública de Ana e cifrar o conteúdo com a chave privada de Bruno.",
            "Cifrar e assinar o arquivo utilizando exclusivamente a chave pública emitida pela Autoridade de Registro (RA)."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: qualquer pessoa com a chave pública de Ana abriria o arquivo cifrado com a privada dela, perdendo-se a confidencialidade.",
            "Correta: a assinatura digital usa a Chave Privada do remetente (Ana) para garantir autenticidade/não-repúdio; a cifragem de sigilo usa a Chave Pública do destinatário (Bruno).",
            "Incorreta: Ana não possui nem deve ter acesso à chave privada de Bruno.",
            "Incorreta: a Autoridade de Registro apenas valida identidades, e usar apenas chave pública não gera assinatura do remetente."
        ]
    },
    // 31 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Considere três incidentes envolvendo criptografia corporativa: (I) o código-fonte do algoritmo matemático AES usado pela empresa foi publicado em um artigo acadêmico; (II) a chave pública dos consultores externos foi divulgada no site da empresa; (III) a chave privada de um servidor web vazou após uma falha. Segundo o Princípio de Kerckhoffs e as regras de ICP, em qual(is) caso(s) é obrigatório revogar e emitir novas chaves?",
        "options": [
            "Nos casos I, II e III, pois qualquer exposição do algoritmo ou das chaves invalida a segurança.",
            "Apenas nos casos I e III, pois o algoritmo matemático e a chave privada devem ser mantidos em segredo.",
            "Apenas nos casos II e III, pois tanto a chave pública quanto a privada são restritas ao servidor interno.",
            "Apenas no caso III, pois o algoritmo pode ser público (Kerckhoffs) e a chave pública é aberta por definição, exigindo troca apenas quando a chave privada se torna conhecida."
        ],
        "answer": 3,
        "explanations": [
            "Incorreta: nem o algoritmo público nem a divulgação da chave pública comprometem o sistema.",
            "Incorreta: pelo Princípio de Kerckhoffs, o algoritmo deve ser público e conhecido; apenas a chave guarda o segredo.",
            "Incorreta: a chave pública é projetada exatamente para ser conhecida por todos.",
            "Correta: novas chaves assimétricas só precisam ser fornecidas quando a chave privada é comprometida (e publicada na CRL pela Autoridade Certificadora)."
        ]
    },
    // 32 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Analise as três ocorrências a seguir: (1) um colaborador nota que a política de senhas no servidor está com permissão de edição aberta a qualquer usuário, embora ninguém a tenha alterado; (2) o firewall registra e bloqueia uma varredura de portas vinda da internet sem afetar os serviços; (3) um servidor de banco de dados fica inacessível após a exploração bem-sucedida de uma falha. Segundo a ISO/IEC 27001, (1), (2) e (3) são, respectivamente:",
        "options": [
            "1: Evento de segurança; 2: Incidente de segurança; 3: Desastre natural.",
            "1: Fraqueza de segurança (Weakness); 2: Evento de segurança; 3: Incidente de segurança.",
            "1: Incidente de segurança; 2: Falso positivo; 3: Fraqueza de segurança.",
            "1: Risco residual; 2: Fraqueza de segurança; 3: Evento de segurança."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: permissão mal configurada ainda não explorada é Fraqueza, e bloqueio normal de firewall sem dano é Evento.",
            "Correta: falha em controle não explorada = Fraqueza (1); ocorrência observável controlada = Evento (2); evento que compromete ou ameaça severamente a operação = Incidente (3).",
            "Incorreta: na ocorrência 1 ainda não houve exploração para configurar incidente.",
            "Incorreta: a queda real do servidor por ataque (3) já ultrapassou a condição de simples evento, configurando um Incidente."
        ]
    },
    // 33 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "No processo formal de Gerenciamento de Incidentes, um analista do Help Desk recebe a notificação de um usuário sobre alterações não autorizadas em planilhas contábeis. Após registrar o nome do notificante, data/hora, descrição e consequências, o analista percebe que a falha envolve comandos avançados de banco de dados que ele desconhece e transfere o chamado para a equipe de Administração de Segurança (Nível 2). Esse fluxo respeitou:",
        "options": [
            "A notificação inicial ao ponto único de contato (Help Desk) seguida de um Escalonamento Funcional (Horizontal).",
            "O acionamento direto da Alta Direção seguido de um Escalonamento Hierárquico (Vertical).",
            "A transferência contratual do risco seguida da emissão da Declaração de Aplicabilidade.",
            "A etapa de Lições Aprendidas seguida da desativação preventiva do controle de acesso."
        ],
        "answer": 0,
        "explanations": [
            "Correta: o usuário acionou corretamente o Help Desk primeiro (com registro completo, incluindo o nome do notificante), e o analista realizou o escalonamento técnico/funcional (horizontal) para especialistas.",
            "Incorreta: o escalonamento foi por competência técnica (funcional/horizontal), e não por falta de autoridade executiva (hierárquico/vertical).",
            "Incorreta: atendimento de chamado não é transferência de risco nem SoA.",
            "Incorreta: Lições Aprendidas ocorre apenas no encerramento pós-recuperação do incidente."
        ]
    },
    // 34 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma instituição financeira definiu na sua Análise de Impacto no Negócio (BIA) que o módulo de compensação bancária possui RTO de 2 horas e RPO de 15 minutos. Durante a madrugada, ocorre uma falha severa às 04h00. O último backup havia sido concluído às 03h00, e a equipe técnica conseguiu restaurar e religar o sistema às 05h30. Avaliando as metas da BIA, conclui-se que:",
        "options": [
            "Tanto o RTO quanto o RPO foram cumpridos com sucesso pela equipe técnica.",
            "O RTO foi violado (levou 1h30), mas o RPO de 15 minutos foi cumprido.",
            "O RTO de 2 horas foi cumprido (recuperou em 1h30), mas o RPO de 15 minutos foi violado (houve perda de 1 hora de dados entre 03h00 e 04h00).",
            "Tanto o RTO quanto o RPO foram violados, pois o sistema não utilizava um Cold Site."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: houve perda de 60 minutos de transações, o que estoura o limite máximo do RPO (15 minutos).",
            "Incorreta: 1h30 de parada é menor que o limite máximo do RTO (2h), portanto o RTO foi atendido.",
            "Correta: o sistema voltou em 1h30 (dentro do RTO de 2h), mas como o último backup era das 03h00 e a pane ocorreu às 04h00, perderam-se 60 minutos de dados, violando o RPO de 15 minutos.",
            "Incorreta: o RTO foi cumprido, e um Cold Site aumentaria o tempo de parada para semanas."
        ]
    },
    // 35 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Compare a mecânica de execução e restauração dos três métodos de backup (Completo/Full, Incremental e Diferencial) em uma rotina onde o Full roda no domingo à noite e os demais rodam de segunda a sexta-feira à noite:",
        "options": [
            "O Incremental não limpa o atributo de arquivamento (archive bit), exigindo apenas duas mídias (Full + último Incremental) para restaurar na quinta-feira.",
            "O Diferencial limpa o archive bit diariamente, tornando o backup de sexta-feira o mais rápido de gravar, mas exigindo todas as mídias da semana para restaurar.",
            "O Incremental limpa o archive bit (exigindo o Full + todos os incrementais em sequência para restaurar), enquanto o Diferencial não limpa o archive bit (exigindo apenas o último Full + o último Diferencial para restaurar).",
            "O Backup Completo (Full) copia apenas os arquivos criados no próprio domingo, sem alterar o archive bit do sistema de arquivos."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: quem não limpa o archive bit e restaura com apenas duas mídias é o Diferencial.",
            "Incorreta: as características do Diferencial e do Incremental foram invertidas.",
            "Correta: Full e Incremental desmarcam o archive bit (por isso o Incremental exige toda a cadeia na restauração); o Diferencial mantém o bit marcado desde o último Full (restaurando com apenas 2 mídias).",
            "Incorreta: o Full copia todos os dados selecionados e limpa o archive bit."
        ]
    },
    // 36 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "No âmbito da segurança de recursos humanos e conformidade organizacional (ISO/IEC 27002), quatro instrumentos cumprem funções distintas: (I) atestar a ausência de antecedentes criminais na pré-contratação; (II) obrigar juridicamente a manutenção de segredo sobre informações estratégicas mesmo após a demissão; (III) estabelecer regras de comportamento diário, como a proibição do uso de e-mail corporativo para fins pessoais; (IV) conscientizar os colaboradores de forma eficaz sobre os riscos da empresa. Esses quatro instrumentos são:",
        "options": [
            "I: NDA; II: Código de Conduta; III: GDPR; IV: Curso genérico online.",
            "I: Certificado de boa índole; II: Acordo de não divulgação (NDA); III: Código de conduta; IV: Programa de conscientização específico para a organização.",
            "I: Declaração de Aplicabilidade; II: SLA; III: Política de Privacidade; IV: Treinamento exclusivo para a diretoria.",
            "I: Certificado de boa índole; II: Código de conduta; III: Acordo de não divulgação (NDA); IV: Curso externo padronizado."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: NDA é termo de sigilo, e o GDPR não regula o uso pessoal de e-mail corporativo.",
            "Correta: antecedentes = Certificado de boa índole; sigilo contratual = NDA; regras de uso de e-mail = Código de conduta; conscientização eficaz = Programa específico para a organização.",
            "Incorreta: SoA e SLA não são instrumentos de RH, e treinar apenas a diretoria é ineficaz.",
            "Incorreta: NDA e Código de Conduta foram invertidos nos itens II e III, e cursos externos genéricos não são a forma mais eficaz."
        ]
    },
    // 37 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma organização decide terceirizar a administração de seus servidores críticos para um provedor de TI externo, o qual, meses depois, subcontrata o serviço de armazenamento em nuvem de uma terceira empresa. Sob a ótica da ISO/IEC 27002 e das leis de proteção de dados (GDPR/LGPD), qual afirmação é verdadeira?",
        "options": [
            "Ao assinar o contrato de terceirização, a organização cliente transfere integralmente a responsabilização legal (Accountability) perante os titulares de dados para o fornecedor.",
            "A organização cliente deve nomear um novo CISO dentro da estrutura societária do fornecedor e obrigá-lo a copiar seus procedimentos internos de trabalho.",
            "A organização cliente mantém a responsabilidade final pelos dados, devendo formalizar os requisitos de segurança em um acordo (SLA) e exigir que o fornecedor principal garanta a conformidade de seus subcontratados.",
            "O Regulamento Geral sobre a Proteção de Dados (GDPR) aplica-se apenas à empresa contratante, sendo um padrão voluntário para empresas subcontratadas de tecnologia."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: transfere-se a execução operacional, mas a responsabilização legal final perante clientes e autoridades jamais pode ser transferida.",
            "Incorreta: conforme o gabarito oficial da EXIN, não cabe ao cliente nomear cargos no fornecedor nem impor seus manuais internos; formalizam-se os requisitos em um acordo.",
            "Correta: a contratante permanece responsável final, governa a relação via acordo formal/SLA e exige gestão de riscos sobre a cadeia de subcontratados.",
            "Incorreta: o GDPR/LGPD é um ato legislativo obrigatório imposto a todas as organizações (controladores e operadores/subcontratados)."
        ]
    },
    // 38 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Um Gerente de Sistemas e um Information Security Officer (ISO) discutem a aplicação imediata de um patch de segurança crítico recém-lançado pelo fabricante para corrigir uma vulnerabilidade ativa no servidor de produção. Por que o processo de Gerenciamento de Mudanças é essencial para resolver o dilema entre esses dois profissionais?",
        "options": [
            "Porque o ISO prioriza manter o servidor desatualizado para economizar licenças, enquanto o Gerente de Sistemas exige formatar o servidor diariamente.",
            "Porque aplicar o patch sem testes prévios pode causar incompatibilidade e derrubar a disponibilidade do sistema (preocupação do Gerente), enquanto demorar a aplicar mantém a vulnerabilidade exposta (preocupação do ISO).",
            "Porque a norma ISO/IEC 27002 proíbe a aplicação de atualizações de segurança em servidores que estejam listados na Declaração de Aplicabilidade.",
            "Porque o Gerenciamento de Mudanças permite que os programadores publiquem o patch diretamente do ambiente de Desenvolvimento para o de Produção sem plano de Rollback."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: o interesse do ISO é justamente corrigir a vulnerabilidade o quanto antes.",
            "Correta: na literatura da EXIN, esse é o dilema clássico: segurança quer fechar a brecha rápido, operações teme que o patch trave a produção; o Gerenciamento de Mudanças concilia ambos com testes em homologação e plano de Rollback.",
            "Incorreta: a gestão de vulnerabilidades técnicas exige a aplicação controlada de patches.",
            "Incorreta: deve haver separação estrita entre desenvolvimento, teste e produção, além de plano de Rollback obrigatório."
        ]
    },
    // 39 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Para proteger contra a perda de registros de auditoria caso um invasor obtenha privilégios de administrador local em um servidor de aplicação, quais dois controles técnicos da ISO/IEC 27002 devem atuar em conjunto?",
        "options": [
            "Armazenar os logs exclusivamente na partição local do servidor invadido e permitir que os administradores editem entradas incorretas.",
            "Sincronizar os relógios de todos os equipamentos via protocolo único (NTP) e transmitir os logs em tempo real para um servidor central isolado onde o administrador do servidor de origem não tenha permissão de exclusão.",
            "Aplicar Preenchimento de Tráfego (Traffic Padding) nos arquivos de log locais e desmagnetizar o disco rígido semanalmente.",
            "Configurar o sistema em espelhamento RAID 1 local e desativar o registro do nome de usuário nos eventos para preservar o anonimato."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: logs mantidos apenas localmente com permissão de edição serão apagados pelo invasor que ganhar acesso administrativo.",
            "Correta: a sincronização de relógios garante a linha cronológica forense entre sistemas, e o envio para repositório segregado/protegido impede a adulteração dos rastros.",
            "Incorreta: desmagnetizar o disco destruiria o servidor e todos os dados.",
            "Incorreta: RAID 1 replica exclusões maliciosas instantaneamente nos dois discos, e omitir o usuário destrói a responsabilização (Accountability)."
        ]
    },
    // 40 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma organização precisa realizar uma Auditoria Interna em seu SGSI antes de receber o organismo certificador externo. Ao designar o auditor interno responsável por avaliar os controles de backup e segurança de rede, qual critério da ISO/IEC 27001 (Cláusula 9.2) deve ser obrigatoriamente respeitado?",
        "options": [
            "O auditor interno deve ser o próprio Administrador de Redes responsável pela operação diária dos backups, pois ele conhece melhor o sistema.",
            "O auditor deve ser selecionado de forma a garantir a objetividade e a imparcialidade do processo, não podendo auditar o seu próprio trabalho ou setor de subordinação direta.",
            "A auditoria interna deve avaliar se o SGSI garantiu o cumprimento das metas de lucro líquido e retorno financeiro dos acionistas no exercício.",
            "A auditoria interna só tem validade se for conduzida secretamente sem o conhecimento do CISO e da Alta Direção."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: auditar o próprio trabalho fere frontalmente o princípio da independência e imparcialidade.",
            "Correta: a norma exige independência de quem executa a atividade auditada para detectar fragilidades na implementação dos controles com isenção.",
            "Incorreta: auditorias de SGSI verificam a conformidade e eficácia dos controles de segurança, e não objetivos financeiros.",
            "Incorreta: o programa de auditoria é planejado, aprovado e reportado diretamente à direção e ao CISO."
        ]
    },
    // 41 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Ao final do contrato de leasing de 50 servidores e estações de trabalho que utilizavam tanto discos rígidos magnéticos (HDD) quanto unidades de estado sólido em chips de memória Flash (SSD), a empresa precisa sanitizar os equipamentos antes de devolvê-los. Qual procedimento técnico é adequado para cada tecnologia?",
        "options": [
            "Executar apenas a formatação rápida do sistema operacional em ambos os tipos de disco, pois isso apaga fisicamente todos os setores.",
            "Aplicar um desmagnetizador (Degausser) tanto nos HDDs quanto nos SSDs, pois o campo magnético destrói memórias Flash.",
            "Utilizar sobrescrita segura (Wipe/Sanitização lógica) ou destruição física (trituração), observando que a desmagnetização (Degaussing) funciona apenas em mídias magnéticas (HDD/fitas) e não tem efeito sobre SSDs/pen drives.",
            "Mover os arquivos para a lixeira e remover os rótulos de classificação colados na parte externa dos gabinetes."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: a formatação rápida apaga apenas os ponteiros da tabela de arquivos, permitindo recuperação forense trivial.",
            "Incorreta: memórias de estado sólido (SSD/Pen drive) não são magnéticas e permanecem intactas após passar por um Degausser.",
            "Correta: o Degaussing destrói apenas domínios magnéticos (HDD/Fitas); SSDs exigem apagamento criptográfico/sobrescrita específica ou trituração física.",
            "Incorreta: esvaziar a lixeira e tirar adesivos deixa 100% dos dados confidenciais recuperáveis no disco."
        ]
    },
    // 42 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Em relação aos conceitos de 'Responsabilização' (Accountability) e 'Auditabilidade' (Auditability) cobrados na certificação EXIN ISFS, assinale a alternativa que apresenta a definição exata de ambos:",
        "options": [
            "Responsabilização é a conformidade contábil com a lei Sarbanes-Oxley (SOX); Auditabilidade é a obtenção do certificado oficial ISO/IEC 27001.",
            "Responsabilização significa responder formalmente pelos resultados das atividades de uma organização; Auditabilidade refere-se à prontidão da organização (evidências e registros) para ser submetida a uma avaliação independente.",
            "Responsabilização aplica-se apenas a ações de fornecedores terceirizados; Auditabilidade aplica-se apenas a investigações policiais.",
            "Responsabilização é o ato de punir funcionários pelo Código de Conduta; Auditabilidade é o bloqueio preventivo de pacotes pelo firewall."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: os conceitos são fundamentos gerais de governança e não significam aprovação prévia em auditoria ou SOX.",
            "Correta: Responsabilização é ser responsável pelos resultados das atividades; Auditabilidade é estar pronto e documentado para ser verificado independentemente.",
            "Incorreta: ambos os conceitos aplicam-se primariamente à própria organização e seus processos internos.",
            "Incorreta: punição pertence ao processo disciplinar e bloqueio de pacotes é controle técnico de rede."
        ]
    },
    // 43 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma instituição financeira identifica que seu servidor de banco de dados legado possui uma falha crítica no sistema operacional para a qual o fabricante não lançará correção. Como o sistema é vital e não pode ser desligado, a equipe instala um IPS dedicado na frente desse servidor e restringe o acesso apenas a uma sub-rede isolada. Na gestão de riscos, a falha sem correção no sistema e a instalação do IPS representam, respectivamente:",
        "options": [
            "Uma ameaça técnica não humana e uma estratégia de evitação total do risco.",
            "Uma vulnerabilidade persistente e um controle compensatório para redução (mitigação) do risco.",
            "Um risco inerente aceito sem tratamento e um controle corretivo pós-incidente.",
            "Um incidente de segurança ativo e uma medida de transferência de risco para a rede."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: falha de software é vulnerabilidade (não ameaça), e manter o servidor ligado não é evitar o risco.",
            "Correta: a ausência de patch é uma vulnerabilidade; como não pode ser corrigida na origem, usa-se segmentação e IPS como controles compensatórios para reduzir (mitigar) a probabilidade de exploração.",
            "Incorreta: houve aplicação de controles (logo não foi aceitação pura) e o IPS atua preventivamente/repressivamente, não como reparo pós-dano.",
            "Incorreta: a falha ainda não foi explorada (não é incidente) e não houve repasse a terceiros (seguro/terceirização)."
        ]
    },
    // 44 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Durante a elaboração da Declaração de Aplicabilidade (SoA) para certificação ISO/IEC 27001, o gestor de segurança decide excluir o controle do Anexo A referente à 'Segurança no Teletrabalho', justificando que todos os colaboradores trabalham presencialmente. Contudo, os diretores acessam e-mails e relatórios corporativos de seus smartphones pessoais à noite em casa. Qual será o parecer do auditor externo?",
        "options": [
            "Aprovará a exclusão na SoA, pois smartphones pessoais pertencem ao escopo exclusivo da norma ISO/IEC 27002 e não entram na auditoria da ISO/IEC 27001.",
            "Aprovará a exclusão, visto que diretores estatutários possuem isenção formal dos controles operacionais do Anexo A.",
            "Apontará uma não conformidade, pois a exclusão de um controle do Anexo A só é válida se a justificativa refletir a realidade operacional e a análise de riscos da organização.",
            "Exigirá a exclusão da Cláusula 6 do SGSI para alinhar o escopo documental ao uso de dispositivos móveis pela diretoria."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: o acesso remoto a dados corporativos via BYOD faz parte do escopo do SGSI e é auditado na ISO/IEC 27001.",
            "Incorreta: diretores não possuem isenção de controles de segurança; pelo contrário, são alvos de alto valor (Whaling).",
            "Correta: controles do Anexo A podem ser excluídos na SoA, mas a justificativa precisa ser verdadeira e coerente com o contexto real; acessar dados de casa caracteriza teletrabalho/acesso móvel.",
            "Incorreta: nenhuma cláusula de 4 a 10 da ISO/IEC 27001 pode ser excluída."
        ]
    },
    // 45 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Um analista de inteligência captura o tráfego de rede de um concorrente. Como os pacotes estão cifrados com TLS 1.3, ele não consegue ler o conteúdo das mensagens. Mesmo assim, ao observar que o servidor de contabilidade do concorrente enviou 50 GB de pacotes para uma empresa de auditoria externa no domingo à noite, ele deduz que uma aquisição está em andamento. Qual controle técnico teria evitado especificamente essa dedução?",
        "options": [
            "Substituição da criptografia simétrica da sessão por assinaturas digitais baseadas em curvas elípticas.",
            "Implementação de preenchimento de tráfego (Traffic Padding) para manter um fluxo constante e mascarar variações de volume.",
            "Aplicação de funções hash SHA-512 em cada pacote transmitido para ocultar os cabeçalhos de roteamento.",
            "Ativação de autenticação multifator (MFA) mútua entre o servidor de contabilidade e a auditoria externa."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: assinaturas digitais garantem autenticidade e integridade, mas não escondem o volume nem a frequência do tráfego.",
            "Correta: a análise de tráfego observa metadados (volume, horários e destinatários) mesmo sem ler o conteúdo; o Traffic Padding injeta tráfego contínuo falso para ocultar esses picos.",
            "Incorreta: funções hash verificam integridade e não ocultam cabeçalhos IP nem volume de dados.",
            "Incorreta: MFA valida a identidade no início da conexão, mas não altera a visibilidade do volume trafegado."
        ]
    },
    // 46 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Uma organização adota a seguinte política de backup: Backup Completo (Full) aos domingos às 23h; Backup Diferencial às segundas, terças, quartas e quintas-feiras às 23h; e um único Backup Incremental na sexta-feira às 23h. Se o armazenamento principal falhar totalmente no sábado pela manhã, quais mídias serão estritamente necessárias para restaurar o ambiente ao estado de sexta-feira às 23h?",
        "options": [
            "Apenas o Backup Completo de domingo e o Backup Incremental de sexta-feira.",
            "O Backup Completo de domingo, todos os Diferenciais de segunda a quinta-feira e o Incremental de sexta-feira.",
            "Apenas o Backup Diferencial de quinta-feira e o Backup Incremental de sexta-feira.",
            "O Backup Completo de domingo, o Backup Diferencial de quinta-feira e o Backup Incremental de sexta-feira."
        ],
        "answer": 3,
        "explanations": [
            "Incorreta: faltariam todas as alterações ocorridas entre segunda e quinta-feira, pois o incremental de sexta copiou apenas o que mudou após o diferencial de quinta.",
            "Incorreta: backups diferenciais são cumulativos desde o último Full; portanto, o diferencial de quinta já contém tudo o que foi feito de segunda a quinta, tornando desnecessárias as fitas de segunda, terça e quarta.",
            "Incorreta: sem o Backup Completo de domingo, os arquivos base que não sofreram alteração na semana não poderiam ser restaurados.",
            "Correta: o Full de domingo traz a base; o Diferencial de quinta traz tudo o que mudou de segunda a quinta (pois o diferencial não limpa o archive bit); e o Incremental de sexta traz o que mudou na sexta."
        ]
    },
    // 47 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Na estrutura de governança descrita na literatura da EXIN ISFS, quatro profissionais interagem com as diretrizes corporativas: (1) a Gestão Geral, (2) o CISO, (3) o Information Security Policy Officer e (4) o ISO da unidade de negócios. Qual alternativa descreve corretamente a cadeia de responsabilidades entre eles?",
        "options": [
            "O CISO define a estratégia de negócios da empresa; a Gestão Geral redige a política; o Policy Officer audita as filiais; e o ISO aprova o risco residual.",
            "A Gestão Geral estabelece a estratégia de negócios; o CISO a converte em estratégia de segurança; o Policy Officer mantém o documento da política; e o ISO a desdobra e supervisiona na sua unidade de negócios.",
            "O Policy Officer converte a estratégia de negócios em metas de segurança; o CISO atua exclusivamente na resposta técnica a incidentes; e a Gestão Geral configura os controles de acesso.",
            "O ISO define a política global da corporação; o CISO gerencia apenas o Help Desk; e o Policy Officer responde juridicamente pelas multas do GDPR."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: a estratégia de negócios cabe à Gestão Geral, e quem aprova a política e o risco residual também é a direção.",
            "Correta: esta é a divisão exata da literatura EXIN: Gestão Geral (negócio) ➔ CISO (estratégia de segurança) ➔ Policy Officer (manutenção documental da política) ➔ ISO (aplicação na unidade de negócio).",
            "Incorreta: quem traduz a estratégia de negócios em estratégia de segurança é o CISO, não o Policy Officer.",
            "Incorreta: o ISO atua no nível local/unidade de negócio, subordinado às diretrizes corporativas do CISO."
        ]
    },
    // 48 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Em uma aplicação web corporativa de alta sensibilidade, a equipe de desenvolvimento aplicou o princípio do menor privilégio e exigiu autenticação multifator (MFA). No entanto, um teste de penetração (pentest) revela que um atacante conseguiu injetar comandos maliciosos diretamente nos campos de entrada de formulários, comprometendo a base de dados. Qual controle de desenvolvimento seguro falhou primariamente?",
        "options": [
            "Validação rigorosa de dados de entrada (Input Validation) e sanitização contra injeção.",
            "Falta de redundância no balanceamento de carga dos servidores web.",
            "Ausência de sincronização de relógios via protocolo NTP entre os nós da rede.",
            "Inexistência de criptografia de disco completo (Full Disk Encryption) no servidor de homologação."
        ],
        "answer": 0,
        "explanations": [
            "Correta: falhas de injeção (como SQL Injection) ocorrem por falta de validação, filtragem e higienização adequada dos dados fornecidos nos campos de entrada.",
            "Incorreta: balanceamento de carga lida com capacidade e disponibilidade, e não com validação de código.",
            "Incorreta: o protocolo NTP ajusta relógios para correlação de logs, sem relação com injeção de parâmetros em formulários.",
            "Incorreta: criptografia de armazenamento protege dados em repouso contra furto físico, não validando entradas de formulários web."
        ]
    },
    // 49 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Um administrador de sistemas executa rotinas de manutenção em um servidor Linux utilizando o protocolo SSH. Para garantir a confidencialidade e a integridade da sessão remota, o SSH utiliza criptografia híbrida. Qual é a função exata da componente simétrica e da componente assimétrica nesta arquitetura?",
        "options": [
            "A assimétrica cifra todo o tráfego de comandos em alta velocidade, enquanto a simétrica autentica a identidade do servidor no primeiro acesso.",
            "A simétrica é utilizada para autenticar o utilizador por meio de funções hash, e a assimétrica cifra os ficheiros em repouso no disco.",
            "A assimétrica realiza a troca segura inicial de chaves e a autenticação das partes, enquanto a simétrica cifra o fluxo contínuo de dados da sessão em alta performance.",
            "Ambas atuam de forma idêntica, sendo apenas nomes comerciais diferentes para o mesmo algoritmo de curva elíptica."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: a criptografia simétrica é que cifra o tráfego em alta velocidade, pois a assimétrica seria muito lenta para isso.",
            "Incorreta: funções hash não realizam cifragem simétrica de sessão.",
            "Correta: a criptografia assimétrica resolve a troca segura de chaves e autenticação inicial; em seguida, estabelece-se uma chave simétrica rápida para cifrar todo o volume de dados da sessão.",
            "Incorreta: algoritmos simétricos e assimétricos possuem fundamentos matemáticos totalmente distintos."
        ]
    },
    // 50 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma empresa contratou uma auditoria externa para verificar a conformidade do seu SGSI com a norma ISO/IEC 27001. O auditor concluiu que a organização atende a todos os requisitos obrigatórios das cláusulas 4 a 10 e possui controles adequados no Anexo A, exceto pelo fato de não manter registros documentados das análises críticas realizadas pela alta direção. O auditor deve registrar:",
        "options": [
            "Uma oportunidade de melhoria voluntária, sem impacto na recomendação de certificação.",
            "Uma Não Conformidade formal, pois a realização e documentação da análise crítica pela direção é um requisito obrigatório da norma.",
            "Um alerta de conformidade legal perante o Regulamento Geral sobre a Proteção de Dados (GDPR).",
            "A revogação imediata da Declaração de Aplicabilidade (SoA) por falha na gestão de riscos."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: a ausência de registros de um requisito mandatório da norma impede a certificação, não sendo opcional.",
            "Correta: a análise crítica pela direção é um requisito obrigatório da Cláusula 9.3 da ISO/IEC 27001, cuja ausência de evidência documentada configura uma Não Conformidade.",
            "Incorreta: o GDPR regula privacidade de dados pessoais, enquanto o requisito violado pertence à gestão SGSI da ISO 27001.",
            "Incorreta: a SoA lista controles do Anexo A e não é revogada por falha na Cláusula 9."
        ]
    },
    // 51 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "No contexto da gestão de incidentes de segurança da informação, qual é a principal finalidade operacional da fase de 'Contenção' logo após a confirmação de um ataque ativo por malware na rede corporativa?",
        "options": [
            "Redigir o relatório final de lições aprendidas para apresentação aos acionistas.",
            "Isolar os sistemas afetados e interromper a propagação do vetor de ataque para limitar os danos à organização.",
            "Formatar permanentemente todos os servidores e reinstalar o sistema operacional do zero.",
            "Iniciar o processo de auditoria externa de conformidade com a ISO/IEC 27001."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: o relatório de lições aprendidas é a última etapa do ciclo de gerenciamento de incidentes.",
            "Correta: a contenção visa 'estancar o sangramento', isolando hosts ou cortando conexões para impedir que a ameaça se alastre pela rede antes da erradicação.",
            "Incorreta: formatar tudo imediatamente pode destruir evidências forenses vitais antes da análise de causa raiz.",
            "Incorreta: auditorias externas ocorrem independentemente da resposta operacional a incidentes."
        ]
    },
    // 52 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Um analista de suporte técnico recebe um chamado de um usuário que não consegue acessar uma pasta compartilhada na rede. O analista verifica que o usuário possui credenciais válidas e autenticadas, mas o sistema nega o acesso à pasta. Após verificar a matriz de permissões, o analista constata que o grupo ao qual o usuário pertence não possui direitos de leitura naquele diretório. Esta falha ocorreu em qual etapa do controle de acesso lógico?",
        "options": [
            "Na etapa de Identificação, pois a matrícula do usuário estava incorreta.",
            "Na etapa de Autenticação, pois a senha expirou.",
            "Na etapa de Autorização, pois o usuário não possuía privilégios suficientes para o recurso solicitado.",
            "Na etapa de Auditoria (Accounting), pois o log não registrou a tentativa."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: a identificação (matrícula) foi reconhecida com sucesso pelo sistema.",
            "Incorreta: as credenciais foram validadas e o usuário estava autenticado.",
            "Correta: a autenticação confirmou quem era o usuário, mas a Autorização (verificação de privilégios e permissões) bloqueou o acesso à pasta por falta de direitos do grupo.",
            "Incorreta: o problema é de concessão de direitos, e não de gravação de trilha de auditoria."
        ]
    },
    // 53 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma empresa de comércio eletrônico pretende demonstrar aos seus parceiros comerciais que adota rigorosas práticas de segurança na gestão dos dados de pagamento. No entanto, a diretoria recusa submeter a empresa a uma auditoria por um organismo externo, preferindo emitir uma declaração assinada pelo próprio CISO atestando a conformidade. No contexto de certificação e auditoria, esta abordagem:",
        "options": [
            "É plenamente válida, pois o CISO detém a autoridade máxima de auditoria técnica na norma ISO/IEC 27001.",
            "Configura uma avaliação de primeira parte (interna), mas não substitui uma auditoria de terceira parte realizada por organismo independente para fins de certificação oficial.",
            "Atende aos requisitos de auditoria de segunda parte exigidos por leis internacionais de proteção de dados.",
            "Invalida o ciclo PDCA, obrigando a empresa a retornar imediatamente à fase Plan."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: o CISO não pode emitir certificações oficiais independentes da sua própria empresa.",
            "Correta: avaliações feitas pela própria organização são de primeira parte; para obter um certificado formal reconhecido no mercado, exige-se uma auditoria de terceira parte independente.",
            "Incorreta: auditorias de segunda parte são feitas por clientes em fornecedores, e não autodeclarações gerenciais.",
            "Incorreta: o ciclo PDCA não é invalidado por falta de certificado, embora a conformidade externa fique sem chancela oficial."
        ]
    },
    // 54 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "No âmbito da análise quantitativa de riscos, um analista calcula a Expectativa Única de Perda (SLE) de um servidor crítico como sendo R$ 80.000,00. Sabendo que a Taxa Anual de Ocorrência (ARO) estimada para a ameaça é de 0,5 (ou seja, ocorre em média uma vez a cada 2 anos), qual é o valor da Expectativa Anual de Perda (ALE)?",
        "options": [
            "R$ 160.000,00",
            "R$ 80.000,00",
            "R$ 40.000,00",
            "R$ 20.000,00"
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: este valor resultaria de uma divisão por 0,5 em vez de multiplicação.",
            "Incorreta: R$ 80.000,00 é o valor da SLE para um único evento isolado.",
            "Correta: a fórmula da Expectativa Anual de Perda é ALE = SLE × ARO. Logo, R$ 80.000,00 × 0,5 = R$ 40.000,00.",
            "Incorreta: R$ 20.000,00 resultaria de uma ARO de 0,25 (uma vez a cada 4 anos)."
        ]
    },
    // 55 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "De acordo com os princípios de governança da ISO/IEC 27002, qual é a principal razão pela qual uma empresa não deve permitir que os programadores que escreveram o código-fonte de um sistema tenham permissão para publicá-lo diretamente no ambiente de Produção?",
        "options": [
            "Para impedir que os programadores utilizem linguagens de programação obsoletas nos servidores centrais.",
            "Para cumprir o princípio da Segregação de Funções (SoD) e separação de ambientes, evitando fraudes, alterações não autorizadas ou inserção de rotinas maliciosas sem revisão independente.",
            "Para garantir que o consumo de largura de banda da rede interna permaneça equilibrado durante o dia.",
            "Para eliminar totalmente a necessidade de realizar cópias de segurança (backups) dos códigos."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: a escolha de linguagem de programação é uma decisão técnica de arquitetura de software.",
            "Correta: a separação entre desenvolvimento, teste e produção combinada à segregação de funções impede que um único indivíduo altere e aprove código em produção sem supervisão.",
            "Incorreta: tráfego de rede e largura de banda são geridos por ferramentas de infraestrutura.",
            "Incorreta: testes e separação de ambientes não eliminam a obrigação de realizar backups."
        ]
    },
    // 56 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma instituição de saúde adota uma estratégia onde todos os dados de pacientes são replicados em tempo real para um data center secundário localizado em outra cidade. Caso ocorra uma pane catastrófica no prédio principal, o site secundário assume a operação em menos de 1 minuto sem perda de transações. Como é classificado este local alternativo de recuperação?",
        "options": [
            "Cold Site (Site Frio).",
            "Warm Site (Site Morno).",
            "Hot Site (Site Quente) com espelhamento síncrono.",
            "Hotsite móvel sob demanda."
        ],
        "answer": 2,
        "explanations": [
            "Incorreta: um Cold Site é apenas uma sala vazia sem servidores ou dados sincronizados.",
            "Incorreta: um Warm Site possui hardware instalado, mas exige a recuperação manual de fitas de backup.",
            "Correta: um Hot Site ativo com replicação síncrona em tempo real atende a requisitos rigorosos de RTO quase zero e RPO nulo (zero perda de dados).",
            "Incorreta: hotsite móvel utiliza veículos que se deslocam após o sinistro, levando horas para operar."
        ]
    },
    // 57 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma empresa multinacional que processa dados de cidadãos na União Europeia nomeou um Diretor de Segurança (CISO), implementou um SGSI certificado na ISO/IEC 27001 e adotou políticas rigorosas de segurança. No entanto, a autoridade fiscalizadora aplica uma multa severa porque a empresa não notificou uma violação de dados pessoais dentro do prazo legal exigido pelo Regulamento Geral sobre a Proteção de Dados (GDPR). Esta ocorrência demonstra que:",
        "options": [
            "A certificação ISO/IEC 27001 garante imunidade automática contra qualquer lei de proteção de dados.",
            "O cumprimento de normas técnicas voluntárias de segurança da informação (como a ISO 27001) não substitui o cumprimento obrigatório de exigências legais e regulatórias estatais (como o GDPR).",
            "O CISO assume legalmente a culpa exclusiva como pessoa física por todas as multas administrativas aplicadas pelo governo à empresa.",
            "A norma ISO/IEC 27002 proíbe a notificação de incidentes a órgãos governamentais externos."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: nenhuma norma técnica concede imunidade contra leis governamentais obrigatórias.",
            "Correta: a ISO/IEC 27001 é uma norma voluntária que fornece o arcabouço de gestão de segurança, mas o GDPR/LGPD é lei obrigatória com prazos e deveres específicos que devem ser cumpridos.",
            "Incorreta: a responsabilidade administrativa perante a autoridade de proteção de dados recai sobre a organização (Controladora).",
            "Incorreta: a ISO/IEC 27002 exige justamente o contato com autoridades relevantes no gerenciamento de incidentes e conformidade."
        ]
    },
    // 58 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Durante a auditoria de um data center, verifica-se que as portas corta-fogo da Área Segura trancam eletromagneticamente pelo lado de fora por motivos de segurança patrimonial, mas possuem barras antipânico mecânicas pelo lado interno acopladas a alarmes sonoros na central de vigilância. Este arranjo técnico atende primariamente a:",
        "options": [
            "O princípio da segregação de funções entre programadores e operadores.",
            "A conciliação entre a restrição de acesso físico patrimonial e a prioridade absoluta da preservação da vida humana em evacuações de emergência, apoiada por controle detectivo.",
            "A necessidade de otimizar o fluxo de tráfego de rede nas sub-redes da DMZ.",
            "A substituição dos controles preventivos de incêndio por transferência de risco."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: segregação de funções é um princípio administrativo/lógico de divisão de tarefas.",
            "Correta: portas de emergência nunca podem impedir a saída humana em caso de incêndio (garantido pela barra antipânico), usando-se alarmes e câmeras (controles detectivos) para coibir saídas indevidas.",
            "Incorreta: portas físicas não controlam tráfego lógico de rede.",
            "Incorreta: trata-se de controle físico e detectivo, não de transferência de risco."
        ]
    },
    // 59 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um pesquisador externo descobre uma vulnerabilidade de Dia-Zero (Zero-Day) no portal de uma instituição bancária. Antes de divulgar o achado em seu blog técnico, ele reporta a falha em sigilo para a equipe de segurança do banco e aguarda o prazo acordado para o desenvolvimento e aplicação do patch. Na literatura da EXIN, essa conduta e a situação de um ataque que ocorresse antes da existência do patch são chamadas, respectivamente, de:",
        "options": [
            "Engenharia Social e Falso Negativo.",
            "Divulgação Responsável (Responsible Disclosure) e Exploração de Vulnerabilidade Dia-Zero (Zero-Day).",
            "Escalonamento Hierárquico e Bomba Lógica.",
            "Devida Diligência (Due Diligence) e Ataque de Repetição (Replay Attack)."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: engenharia social é manipulação maliciosa e falso negativo é erro de sensor.",
            "Correta: notificar o proprietário em sigilo dando prazo para correção chama-se Divulgação Responsável; explorar falha para a qual ainda não existe correção oficial é ataque Zero-Day.",
            "Incorreta: escalonamento hierárquico é interno ao gerenciamento de incidentes.",
            "Incorreta: Due Diligence é pesquisa prévia de governança e Replay Attack é retransmissão de pacotes."
        ]
    },
    // 60 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma empresa de tecnologia está realizando uma Análise Quantitativa de Riscos para avaliar a viabilidade de implementar uma nova salvaguarda técnica cujo custo anual é de R$ 45.000,00. O ativo protegido vale R$ 1.000.000,00, o Fator de Exposição (EF) é de 20% e a Taxa Anual de Ocorrência (ARO) é de 0,25 (uma vez a cada 4 anos). Sabendo que a salvaguarda reduz o risco em 80%, qual é a conclusão correta de custo-benefício?",
        "options": [
            "A salvaguarda é financeiramente viável, pois a Expectativa Única de Perda (SLE) é de R$ 200.000,00, superando os R$ 45.000,00.",
            "A salvaguarda não é financeiramente justificável isoladamente, pois a ALE atual é de R$ 50.000,00 e a economia anual gerada pelo controle (R$ 40.000,00) é inferior ao seu custo anual (R$ 45.000,00).",
            "A salvaguarda é obrigatória, pois o valor total do ativo (R$ 1.000.000,00) exige qualquer controle cujo custo seja inferior a 10% do ativo.",
            "A salvaguarda reduzirá o Risco Residual para exatamente R$ 0,00, justificando o investimento anual."
        ],
        "answer": 1,
        "explanations": [
            "Incorreta: a comparação anual deve ser feita contra a redução na ALE (anual), e não contra a SLE isolada.",
            "Correta: SLE = 1.000.000 × 20% = R$ 200.000. ALE = 200.000 × 0,25 = R$ 50.000/ano. Como o controle evita 80% dessa perda anual (economia de R$ 40.000/ano), pagar R$ 45.000/ano custa mais caro do que a redução financeira que ele proporciona.",
            "Incorreta: o balanceamento custo-benefício baseia-se na ALE (perda anual esperada), não em percentual fixo do ativo.",
            "Incorreta: como a eficácia é de 80%, ainda restam 20% de risco residual (R$ 10.000/ano)."
        ]
    },
    // 61 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Ao estabelecer o orçamento de segurança para diferentes ativos de informação, um gestor aplica o mesmo nível máximo de criptografia e controle físico tanto para o cardápio interno quanto para fórmulas industriais secretas. Qual princípio de gestão da informação foi violado?",
        "options": [
            "Garantia de disponibilidade absoluta para documentos públicos.",
            "Segregação entre custodiante e proprietário do ativo.",
            "Obrigatoriedade de classificação uniforme no Anexo A.",
            "Proporcionalidade entre o valor do ativo e o custo dos controles."
        ],
        "answer": 3,
        "explanations": [
            "O excesso de proteção impacta custo e usabilidade sem justificativa de risco.",
            "O cenário trata de calibração de controles, não de papéis de custódia.",
            "A norma não exige proteção idêntica para ativos de criticidades distintas.",
            "Controles devem ser proporcionais ao valor e à sensibilidade do ativo."
        ]
    },
    // 62 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Uma organização recebe um arquivo eletrônico sem corrupção de bits, mas sem qualquer mecanismo que comprove se o remetente declarado foi realmente quem o produziu. Qual atributo de segurança permanece sem verificação?",
        "options": [
            "Completude.",
            "Utilidade.",
            "Disponibilidade.",
            "Autenticidade."
        ],
        "answer": 3,
        "explanations": [
            "Completude refere-se à totalidade dos dados sem omissões.",
            "Utilidade refere-se à capacidade prática de interpretar o formato.",
            "O arquivo já foi recebido e está acessível.",
            "Autenticidade valida a genuinidade da origem ou identidade declarada."
        ]
    },
    // 63 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "No ciclo de vida da informação corporativa, qual etapa exige a aplicação de políticas de retenção legal e sanitização para evitar a exposição residual de dados obsoletos?",
        "options": [
            "Coleta e criação inicial.",
            "Processamento operacional.",
            "Arquivamento e descarte seguro.",
            "Designação e rotulagem visual."
        ],
        "answer": 2,
        "explanations": [
            "A coleta inicia o ciclo de vida do dado.",
            "O processamento refere-se ao uso ativo da informação.",
            "O encerramento do ciclo exige retenção controlada e destruição segura.",
            "A rotulagem ocorre logo após a classificação do ativo."
        ]
    },
    // 64 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Por que uma ameaça interna (Insider Threat) costuma exigir controles adicionais de auditoria e segregação além das defesas perimetrais tradicionais?",
        "options": [
            "Porque a ISO/IEC 27001 isenta colaboradores internos de controle de acesso.",
            "Porque ameaças internas não geram danos diretos à organização.",
            "Porque firewalls de borda operam apenas em redes sem fio.",
            "Porque o agente interno já possui credenciais legítimas e acesso físico aos anéis internos."
        ],
        "answer": 3,
        "explanations": [
            "Todos os colaboradores estão sujeitos às políticas de acesso e auditoria.",
            "Ações internas podem causar impactos críticos de confidencialidade e integridade.",
            "Firewalls de borda protegem o perímetro geral de rede.",
            "O acesso prévio autorizado permite contornar barreiras externas."
        ]
    },
    // 65 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Durante o planejamento de continuidade de negócios, qual é o propósito central da Análise de Impacto no Negócio (BIA)?",
        "options": [
            "Selecionar fornecedores de antivírus para estações de trabalho.",
            "Emitir a certificação formal de conformidade da ISO/IEC 27001.",
            "Identificar processos críticos, estimar impactos de parada e definir prioridades de recuperação (RTO/RPO).",
            "Substituir a avaliação de vulnerabilidades técnicas da rede."
        ],
        "answer": 2,
        "explanations": [
            "Escolha de ferramentas de endpoint pertence à operação de segurança.",
            "A certificação é emitida por organismo auditor independente.",
            "A BIA hierarquiza a criticidade dos processos e estabelece metas de retomada.",
            "A BIA complementa a análise de riscos com foco na continuidade."
        ]
    },
    // 66 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um colaborador identifica uma porta de acesso restrito com a trava danificada, sem sinais de invasão, e reporta ao Help Desk antes que ocorra qualquer incidente. Como essa notificação deve ser classificada?",
        "options": [
            "Evento de falso positivo.",
            "Fraqueza de segurança (Security Weakness).",
            "Incidente crítico em andamento.",
            "Dano indireto físico."
        ],
        "answer": 1,
        "explanations": [
            "Falso positivo refere-se a alertas indevidos de sensores.",
            "Defeitos em controles ainda não explorados constituem fraquezas de segurança.",
            "Não houve exploração nem comprometimento operacional.",
            "Não ocorreu sinistro ou prejuízo colateral."
        ]
    },
    // 67 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Após a implantação de todos os controles planejados no tratamento de riscos, ainda persiste uma fração de exposição chamada de Risco Residual. Qual ação de governança é exigida pela ISO/IEC 27001 quanto a esse risco?",
        "options": [
            "Transferi-lo automaticamente ao Help Desk operacional.",
            "Omiti-lo da documentação para evitar apontamentos em auditoria.",
            "Eliminá-lo integralmente até atingir risco zero absoluto.",
            "Submetê-lo à aprovação e aceitação formal pela Alta Direção ou Proprietários de Risco."
        ],
        "answer": 3,
        "explanations": [
            "O Help Desk atua no suporte operacional, sem autoridade para aceitar riscos.",
            "A transparência documental é requisito de auditabilidade.",
            "Risco zero absoluto não existe em ambientes operacionais reais.",
            "A aceitação do risco residual é uma decisão executiva formal."
        ]
    },
    // 68 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um atacante realiza levantamento prévio sobre o diretor financeiro de uma corporação e envia uma mensagem fraudulenta altamente personalizada explorando um projeto real em andamento. Essa técnica de engenharia social é classificada como:",
        "options": [
            "Phishing genérico em massa.",
            "Preenchimento de tráfego.",
            "Spear Phishing / Whaling.",
            "Ataque de força bruta."
        ],
        "answer": 2,
        "explanations": [
            "Phishing em massa utiliza mensagens padronizadas sem personalização.",
            "Preenchimento de tráfego é uma contramedida defensiva.",
            "Ataques direcionados a alvos específicos e executivos de topo são Spear Phishing/Whaling.",
            "Força bruta envolve tentativas automatizadas de credenciais."
        ]
    },
    // 69 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Um diretor possui alto nível hierárquico na empresa, mas tem seu acesso bloqueado a prontuários médicos de funcionários do setor de saúde ocupacional por não necessitar dessas informações em suas atribuições. Qual princípio está sendo aplicado?",
        "options": [
            "Controle de Acesso Discricionário (DAC).",
            "Necessidade de Saber (Need-to-Know).",
            "Autenticação Única (SSO).",
            "Escalonamento Hierárquico."
        ],
        "answer": 1,
        "explanations": [
            "DAC delega a decisão de compartilhamento ao criador do recurso.",
            "Need-to-Know restringe o acesso apenas às informações exigidas pela função atual.",
            "SSO centraliza a autenticação em uma única credencial.",
            "Escalonamento hierárquico refere-se à gestão de crises e incidentes."
        ]
    },
    // 70 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Para proteger as informações de notebooks corporativos utilizados em viagens, qual combinação de controles protege, respectivamente, os dados em repouso e os dados em trânsito?",
        "options": [
            "Backup incremental e RAID 1.",
            "Criptografia de disco completo e túnel VPN/TLS.",
            "VPN e Firewall de borda.",
            "Assinatura digital e função Hash."
        ],
        "answer": 1,
        "explanations": [
            "Backup e RAID focam em disponibilidade e recuperação.",
            "Criptografia de disco protege dados armazenados; VPN/TLS protege dados transmitidos.",
            "Ambos atuam sobre o tráfego de rede, sem cifrar o disco local.",
            "Assinatura e hash focam em integridade e autenticidade."
        ]
    },
    // 71 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Qual é o principal risco de segurança associado à manutenção de sistemas operacionais em fim de vida útil (End-of-Life) conectados à rede corporativa?",
        "options": [
            "Exclusão automática dos logs de auditoria.",
            "Aumento imediato no consumo de energia dos servidores.",
            "Ausência de atualizações e patches oficiais do fabricante para novas vulnerabilidades descobertas.",
            "Incompatibilidade automática com sistemas de combate a incêndio."
        ],
        "answer": 2,
        "explanations": [
            "O fim de suporte não apaga arquivos de log existentes.",
            "O ciclo de suporte do software não altera o consumo elétrico.",
            "Sem patches oficiais, brechas recém-descobertas permanecem abertas permanentemente.",
            "Sistemas físicos ambientais operam de forma independente do sistema operacional."
        ]
    },
    // 72 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Em um escritório corporativo que oferece acesso Wi-Fi tanto para colaboradores quanto para visitantes externos, qual prática de arquitetura de rede reduz o risco de acesso lateral aos servidores internos?",
        "options": [
            "Desativar o firewall interno entre a rede sem fio e o data center.",
            "Aplicar criptografia forte na rede corporativa e isolar o Wi-Fi de visitantes em uma VLAN separada sem acesso à LAN interna.",
            "Ocultar apenas o nome da rede (SSID) mantendo uma única sub-rede compartilhada.",
            "Permitir acesso aberto sem senha para evitar que visitantes peçam credenciais à recepção."
        ],
        "answer": 1,
        "explanations": [
            "Desativar firewalls internos amplia a superfície de ataque.",
            "Criptografia robusta e segmentação lógica isolam visitantes dos ativos internos.",
            "Ocultar o SSID não impede a descoberta nem isola o tráfego lateral.",
            "Redes abertas expõem o tráfego a interceptação imediata."
        ]
    },
    // 73 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Por que a implementação de espelhamento de discos (RAID) em um servidor de arquivos não elimina a necessidade de backups externos (offsite)?",
        "options": [
            "Porque o RAID protege apenas contra falha física de disco, mas replica imediatamente exclusões acidentais, corrupções lógicas ou criptografia por ransomware.",
            "Porque o RAID substitui apenas o backup diferencial, mas não o completo.",
            "Porque o RAID funciona apenas durante o horário comercial.",
            "Porque discos em RAID não permitem o uso de controle de acesso RBAC."
        ],
        "answer": 0,
        "explanations": [
            "RAID garante disponibilidade de hardware, não histórico isolado contra danos lógicos ou desastres locais.",
            "RAID e backup possuem finalidades complementares e distintas.",
            "Arranjos RAID operam continuamente.",
            "Redundância de disco é independente do modelo lógico de permissões."
        ]
    },
    // 74 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Em ambientes corporativos com circulação de visitantes e equipes terceirizadas de limpeza, qual controle organizacional visa diretamente prevenir a exposição visual de documentos e sessões abertas fora do expediente?",
        "options": [
            "Análise Quantitativa de Riscos.",
            "Lista de Revogação de Certificados (CRL).",
            "Balanceamento de Carga de Aplicações.",
            "Política de Mesa Limpa e Tela Limpa (Clear Desk and Clear Screen)."
        ],
        "answer": 3,
        "explanations": [
            "Análise quantitativa calcula impactos financeiros de riscos.",
            "CRL gerencia certificados digitais revogados.",
            "Balanceamento de carga distribui tráfego entre servidores.",
            "Guardar documentos e bloquear estações reduz riscos de acesso físico e visual indevido."
        ]
    },
    // 75 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Uma empresa precisa descartar definitivamente lotes de fitas magnéticas antigas e unidades SSD contendo dados confidenciais. Qual afirmação sobre métodos de sanitização está correta?",
        "options": [
            "Esvaziar a lixeira do sistema operacional atende integralmente aos requisitos de descarte seguro.",
            "A desmagnetização destrói tanto fitas magnéticas quanto papéis impressos e SSDs.",
            "A desmagnetização (Degaussing) é eficaz em mídias magnéticas, mas ineficaz em unidades SSD de memória flash.",
            "A formatação rápida garante a destruição irrecuperável dos dados em ambos os tipos de mídia."
        ],
        "answer": 2,
        "explanations": [
            "Exclusão comum mantém dados residuais recuperáveis no disco.",
            "Papel e memória flash não sofrem efeito de campos magnéticos.",
            "Campos magnéticos apagam mídias magnéticas, enquanto SSDs exigem wipe específico ou destruição física.",
            "Formatação rápida remove apenas ponteiros de índice, permitindo recuperação."
        ]
    },
    // 76 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "No contexto de avaliação de conformidade da ISO/IEC 27001, como se classificam, respectivamente, uma auditoria interna feita pela própria empresa, uma auditoria realizada por um cliente em seu fornecedor e uma auditoria conduzida por um organismo certificador independente?",
        "options": [
            "Terceira parte, segunda parte e primeira parte.",
            "Primeira parte, segunda parte e terceira parte.",
            "Segunda parte, primeira parte e terceira parte.",
            "Auditoria técnica, auditoria financeira e auditoria legal."
        ],
        "answer": 1,
        "explanations": [
            "A ordem entre primeira e terceira parte está invertida.",
            "1ª parte é interna; 2ª parte avalia fornecedores; 3ª parte é externa independente para certificação.",
            "A ordem entre primeira e segunda parte está invertida.",
            "A classificação normativa baseia-se na relação de independência entre as partes."
        ]
    },
    // 77 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Para garantir conformidade com a legislação de Direitos de Propriedade Intelectual (PI) no ambiente corporativo, qual conjunto de controles é recomendado pela ISO/IEC 27002?",
        "options": [
            "Manter inventário de licenças de software, restringir instalações não autorizadas e realizar revisões periódicas de conformidade.",
            "Permitir que cada departamento utilize softwares sem licença apenas em ambientes de teste.",
            "Substituir todos os contratos de licença por acordos verbais com os desenvolvedores.",
            "Desativar o controle de ativos digitais durante auditorias externas."
        ],
        "answer": 0,
        "explanations": [
            "Gestão de licenças e bloqueio de software não homologado mitigam riscos legais e de malware.",
            "Ambientes de teste também estão sujeitos às leis de propriedade intelectual.",
            "Conformidade legal exige comprovação documental formal.",
            "Ocultar ativos viola a auditabilidade e a conformidade."
        ]
    },
    // 78 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Sob a perspectiva de proteção de dados pessoais (GDPR/LGPD), qual é a diferença técnica entre Anonimização e Pseudonimização?",
        "options": [
            "A pseudonimização é irreversível, enquanto a anonimização permite reverter o nome do cliente com uma senha simples.",
            "A anonimização aplica-se apenas a registros físicos, enquanto a pseudonimização aplica-se apenas a redes Wi-Fi.",
            "Ambas são sinônimos exatos e retiram o dado do escopo das leis de privacidade.",
            "A anonimização remove o vínculo com o titular de forma irreversível; a pseudonimização substitui identificadores diretos por códigos, permitindo reidentificação mediante informação adicional protegida."
        ],
        "answer": 3,
        "explanations": [
            "Os conceitos de reversibilidade foram invertidos.",
            "Ambas são técnicas de tratamento aplicáveis a dados pessoais.",
            "Dados pseudonimizados ainda continuam sujeitos às regras de proteção de dados pessoais.",
            "Anonimização impede reidentificação definitiva; pseudonimização mantém reversibilidade controlada."
        ]
    },
    // 79 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Após um incidente grave com potencial desdobramento judicial, por que a coleta de evidências digitais deve seguir procedimentos rigorosos de Cadeia de Custódia?",
        "options": [
            "Para dispensar a necessidade de notificação ao Help Desk.",
            "Para reduzir o tamanho dos arquivos de log no servidor de backup.",
            "Para permitir que os administradores editem os registros antes do envio ao juiz.",
            "Para preservar a integridade, a autenticidade e a admissibilidade legal das provas coletadas."
        ],
        "answer": 3,
        "explanations": [
            "O fluxo inicial de notificação de incidentes permanece obrigatório.",
            "Preservação forense visa integridade jurídica, não compressão de armazenamento.",
            "Alterar evidências invalida o valor probatório e caracteriza fraude.",
            "A cadeia de custódia comprova quem coletou, armazenou e manuseou a prova sem adulteração."
        ]
    },
    // 80 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Na governança de segurança da informação, como se diferenciam os conceitos complementares de 'Due Diligence' e 'Due Care'?",
        "options": [
            "Due Diligence aplica-se apenas a contratos de trabalho; Due Care aplica-se apenas a sistemas de ar-condicionado.",
            "Due Diligence refere-se à investigação e compreensão prévia dos riscos; Due Care refere-se à ação prática de implementar e manter controles razoáveis de proteção.",
            "Due Care é a auditoria externa de certificação; Due Diligence é o pagamento de multas regulatórias.",
            "Ambos os termos indicam a transferência total da responsabilidade legal para seguradoras."
        ],
        "answer": 1,
        "explanations": [
            "Aplicam-se de forma ampla a toda a gestão de riscos e segurança da organização.",
            "Due Diligence envolve pesquisar e avaliar riscos; Due Care consiste em agir responsavelmente implementando controles.",
            "Ambos são princípios contínuos de governança e gestão prudente.",
            "A responsabilização final (Accountability) nunca é transferida integralmente."
        ]
    },
    // 81 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Uma organização avalia o impacto da perda de um repositório de projetos para definir o nível de segurança adequado. Qual critério reflete corretamente a valoração de um ativo de informação segundo a literatura da EXIN?",
        "options": [
            "Exclusivamente o tamanho físico ocupado pelo arquivo no armazenamento em disco.",
            "Apenas o valor de compra do servidor onde o banco de dados está hospedado.",
            "O custo de reconstrução dos dados e o impacto comercial ou legal de sua divulgação indevida.",
            "O conteúdo bruto do dado analisado de forma isolada, sem considerar seu contexto de uso."
        ],
        "answer": 2,
        "explanations": [
            "Volume de armazenamento não define sensibilidade nem importância estratégica.",
            "O valor do hardware é distinto do valor da informação que ele processa.",
            "O valor considera esforço de reconstrução, criticidade operacional e impacto de exposição.",
            "Dados isolados sem contexto não refletem o valor real para o negócio."
        ]
    },
    // 82 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Durante uma reunião executiva em um restaurante público, dois gestores discutem em voz alta detalhes sigilosos de uma aquisição corporativa. Qual afirmação relaciona corretamente esse episódio ao escopo da Segurança da Informação?",
        "options": [
            "O episódio está fora do escopo, pois a Segurança da Informação abrange apenas dados digitais em redes.",
            "O episódio viola a confidencialidade dentro do escopo da Segurança da Informação, que protege dados em qualquer meio, inclusive verbal.",
            "Trata-se de uma falha exclusiva de Segurança de TI, exigindo correção via firewall de aplicação.",
            "Não há violação de segurança, pois informações faladas não podem ser classificadas pelo proprietário."
        ],
        "answer": 1,
        "explanations": [
            "Restringir-se a meios digitais define apenas a Segurança de TI.",
            "A Segurança da Informação protege o ativo independentemente do suporte (digital, papel ou verbal).",
            "Controles de rede não mitigam exposição verbal em ambientes públicos.",
            "Informações sigilosas mantêm sua classificação mesmo quando comunicadas oralmente."
        ]
    },
    // 83 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Na integração entre dois sistemas financeiros, uma falha de mapeamento faz com que todos os registros sejam transferidos sem omissão, mas com as datas de vencimento deslocadas em um dia. Qual atributo específico foi comprometido?",
        "options": [
            "Disponibilidade do canal de comunicação.",
            "Confidencialidade dos dados em trânsito.",
            "Posse física da infraestrutura de banco de dados.",
            "Exatidão, como subaspecto da Integridade."
        ],
        "answer": 3,
        "explanations": [
            "A transferência ocorreu normalmente, preservando a disponibilidade.",
            "Não houve acesso ou leitura por terceiros não autorizados.",
            "A custódia física dos servidores permaneceu inalterada.",
            "Registros presentes porém incorretos violam a exatidão (Integridade)."
        ]
    },
    // 84 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Durante a revisão anual de ativos, percebe-se que os controles técnicos de criptografia aplicados a uma pasta confidencial estão operando corretamente, mas o rótulo do documento nunca foi atualizado após a perda de validade comercial. A responsabilidade por manter os controles técnicos e a responsabilidade por revisar a classificação pertencem, respectivamente, a:",
        "options": [
            "Proprietário do Ativo e Custodiante.",
            "Custodiante e Proprietário do Ativo.",
            "Information Security Policy Officer e Fornecedor.",
            "Auditor Interno e Help Desk."
        ],
        "answer": 1,
        "explanations": [
            "As atribuições de execução técnica e definição de classificação foram invertidas.",
            "O Custodiante (TI) opera os controles técnicos; o Proprietário revisa a classificação.",
            "O Policy Officer mantém o texto das políticas corporativas.",
            "Auditores avaliam conformidade e o Help Desk realiza triagem operacional."
        ]
    },
    // 85 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um banco de dados hospedado em nuvem possui uma porta administrativa exposta à internet sem autenticação multifator. Caso um invasor explore essa configuração e exfiltre registros de clientes, como são classificados, respectivamente, a porta mal configurada e a perda financeira decorrente de multas?",
        "options": [
            "Incidente e Controle Repressivo.",
            "Ameaça e Risco Residual.",
            "Vulnerabilidade e Impacto (Consequência).",
            "Fator de Exposição e Fraqueza Humana."
        ],
        "answer": 2,
        "explanations": [
            "A configuração insegura existe antes da ocorrência do incidente.",
            "A falha de configuração não é o agente causador (ameaça).",
            "A exposição sem MFA é a vulnerabilidade; as multas representam o impacto do incidente.",
            "Fator de exposição é apenas uma métrica percentual da análise quantitativa."
        ]
    },
    // 86 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Em qual cenário operacional uma organização tende a priorizar a Análise Qualitativa de riscos em detrimento da Análise Quantitativa?",
        "options": [
            "Quando exige o cálculo exato da Expectativa Anual de Perda (ALE) em moeda corrente.",
            "Quando possui séries históricas estatísticas exatas de frequência anual (ARO) para cada ameaça.",
            "Quando busca uma priorização rápida baseada em escalas descritivas na ausência de dados financeiros históricos precisos.",
            "Quando deseja eliminar completamente o risco residual sem implementar controles técnicos."
        ],
        "answer": 2,
        "explanations": [
            "Cálculos monetários de ALE definem a análise quantitativa.",
            "Estatísticas históricas exatas favorecem a análise quantitativa.",
            "A abordagem qualitativa agiliza a classificação usando escalas como Baixo, Médio e Alto.",
            "Nenhum método de análise elimina riscos sem tratamento posterior."
        ]
    },
    // 87 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Diante de um ataque de negação de serviço distribuído (DDoS) já em curso contra o portal corporativo, a equipe de operações aciona imediatamente um serviço de mitigação para filtrar o tráfego malicioso e evitar a queda total das vendas. Essa ação atua como um controle:",
        "options": [
            "Corretivo, pois reconstrói o ambiente após o encerramento da crise.",
            "Repressivo, pois limita o dano durante a ocorrência do incidente.",
            "De Transferência, pois repassa a multa contratual à seguradora.",
            "Preventivo, pois antecede a existência da ameaça."
        ],
        "answer": 1,
        "explanations": [
            "Ações corretivas restauram ativos depois que o dano já se consolidou.",
            "Controles repressivos atuam entre o incidente e o dano para conter o impacto.",
            "Mitigação técnica em tempo real não caracteriza transferência financeira.",
            "O ataque já havia iniciado, ultrapassando a fase preventiva."
        ]
    },
    // 88 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Na definição da arquitetura de continuidade de um sistema de vendas, a diretoria reduz o RTO exigido de 24 horas para 15 minutos e o RPO de 12 horas para 5 minutos. Qual é o efeito direto dessa decisão sobre o projeto técnico?",
        "options": [
            "Eliminação da necessidade de realizar testes periódicos de restauração.",
            "Redução de custos operacionais, permitindo migrar para um Cold Site.",
            "Aumento da complexidade e do investimento em infraestrutura de replicação e redundância ativa.",
            "Substituição obrigatória do Plano de Continuidade de Negócios por seguros patrimoniais."
        ],
        "answer": 2,
        "explanations": [
            "Quanto mais crítico o tempo de retomada, mais rigorosos devem ser os testes.",
            "Cold Sites possuem tempos de retomada de dias ou semanas, incompatíveis com 15 minutos.",
            "Metas mais rígidas de RTO e RPO exigem soluções mais rápidas e custosas.",
            "Seguros cobrem prejuízos financeiros, mas não restauram sistemas em 15 minutos."
        ]
    },
    // 89 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma organização aluga uma instalação secundária equipada com energia, climatização, links de rede e servidores físicos instalados, mas sem replicação contínua em tempo real, exigindo o carregamento dos últimos backups em caso de sinistro. Essa instalação é um:",
        "options": [
            "Cold Site.",
            "Warm Site.",
            "Anel externo de proteção.",
            "Hot Site síncrono."
        ],
        "answer": 1,
        "explanations": [
            "Cold Sites não possuem hardware de servidores previamente instalado.",
            "Warm Sites oferecem hardware pronto, mas dependem da restauração de backups.",
            "Anel externo refere-se ao perímetro físico de segurança predial.",
            "Hot Sites síncronos mantêm dados espelhados em tempo real."
        ]
    },
    // 90 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Durante um incidente grave de vazamento de dados, o analista de segurança identifica a necessidade de desconectar o sistema de faturamento nacional, decisão que foge à sua alçada operacional. Ao acionar o diretor executivo e o CISO para autorizar a parada, ocorre um:",
        "options": [
            "Escalonamento Funcional (Horizontal).",
            "Escalonamento Hierárquico (Vertical).",
            "Registro de Falso Positivo.",
            "Procedimento de Lições Aprendidas."
        ],
        "answer": 1,
        "explanations": [
            "Escalonamento funcional transfere o caso por competência técnica especializada.",
            "Escalonamento hierárquico envolve acionar níveis gerenciais com autoridade decisória.",
            "O vazamento é real e exige decisão executiva, não sendo alarme falso.",
            "Lições aprendidas acontecem somente após a conclusão e recuperação do incidente."
        ]
    },
    // 91 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "A adoção de Autenticação Única (Single Sign-On — SSO) reduz a fadiga de senhas dos usuários, mas introduz um risco arquitetônico específico que exige proteção reforçada (como MFA). Qual é esse risco?",
        "options": [
            "Criar um ponto único de comprometimento onde o vazamento da credencial principal concede acesso a todos os sistemas integrados.",
            "Impedir a geração de logs individuais de auditoria por usuário.",
            "Inviabilizar a aplicação do modelo de Controle de Acesso Baseado em Papéis (RBAC).",
            "Desativar automaticamente a criptografia de comunicação em trânsito."
        ],
        "answer": 0,
        "explanations": [
            "Se a credencial central for comprometida sem fatores adicionais, o invasor alcança múltiplos sistemas.",
            "O SSO mantém identidades únicas e rastreáveis nos registros de auditoria.",
            "SSO atua na autenticação e convive normalmente com autorização via RBAC.",
            "Autenticação centralizada não interfere nos protocolos de cifragem de rede."
        ]
    },
    // 92 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Na calibração de um leitor biométrico de acesso à Área Segura, ajustar o limiar de sensibilidade para um nível excessivamente permissivo tende a elevar qual taxa de erro e qual risco associado?",
        "options": [
            "Taxa de Falsa Rejeição (FRR), prejudicando a disponibilidade para usuários legítimos.",
            "Tempo Médio Entre Falhas (MTBF), reduzindo a vida útil da fechadura.",
            "Taxa de Falsa Aceitação (FAR), permitindo a entrada de indivíduos não autorizados.",
            "Taxa de Ocorrência Anual (ARO), anulando o cálculo do Risco Residual."
        ],
        "answer": 2,
        "explanations": [
            "Falsa rejeição aumenta quando o leitor fica rígido demais, não permissivo.",
            "MTBF mede confiabilidade mecânica/eletrônica de hardware.",
            "Configurações permissivas aumentam a Falsa Aceitação (FAR), comprometendo a segurança.",
            "ARO é uma métrica de análise quantitativa de riscos."
        ]
    },
    // 93 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Antes de promover um novo servidor de aplicação para o ambiente de produção, a equipe de infraestrutura remove pacotes não utilizados, desativa portas lógicas desnecessárias e altera credenciais padrão de fábrica. Esse conjunto de práticas é conhecido como:",
        "options": [
            "Engenharia Reversa de Rede.",
            "Acúmulo de Privilégios (Privilege Creep).",
            "Robustecimento de Sistemas (Hardening).",
            "Preenchimento de Tráfego (Traffic Padding)."
        ],
        "answer": 2,
        "explanations": [
            "Engenharia reversa analisa o funcionamento interno de softwares ou artefatos.",
            "Privilege creep é o acúmulo indevido de permissões por usuários.",
            "Hardening reduz a superfície de ataque eliminando serviços e configurações inseguras.",
            "Traffic padding mascara volumes de tráfego em links de comunicação."
        ]
    },
    // 94 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Qual é a função principal de um servidor Proxy Web posicionado na saída do tráfego de navegação da rede corporativa para a internet?",
        "options": [
            "Executar a desmagnetização remota de discos rígidos em caso de furto.",
            "Intermediar requisições web, aplicar filtragem de conteúdo contra sites maliciosos e ocultar os endereços internos da rede.",
            "Substituir a necessidade de autenticação nas estações de trabalho locais.",
            "Sincronizar os relógios dos servidores internos com fontes oficiais de tempo."
        ],
        "answer": 1,
        "explanations": [
            "Desmagnetização é um processo físico realizado em mídias magnéticas.",
            "O proxy controla, inspeciona e intermedia o acesso web protegendo a LAN interna.",
            "Proxies atuam no tráfego de saída e não substituem o login no sistema operacional.",
            "Sincronização de relógios é função do protocolo NTP."
        ]
    },
    // 95 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "O monitoramento contínuo do uso de CPU, memória, espaço em disco e largura de banda com projeção de crescimento futuro refere-se ao Gerenciamento de Capacidade da ISO/IEC 27002. Qual pilar da Tríade CIA esse controle protege diretamente?",
        "options": [
            "Não-repúdio.",
            "Disponibilidade.",
            "Confidencialidade.",
            "Autenticidade."
        ],
        "answer": 1,
        "explanations": [
            "Não-repúdio depende de logs íntegros e assinaturas criptográficas.",
            "Prevenir o esgotamento de recursos evita travamentos e indisponibilidade dos sistemas.",
            "Capacidade de recursos não controla sigilo de leitura de dados.",
            "Autenticidade valida a identidade de origem."
        ]
    },
    // 96 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Para validar uma nova versão de um sistema de atendimento, a equipe de desenvolvimento solicita a base de produção contendo dados reais de clientes. De acordo com a ISO/IEC 27002, qual deve ser a conduta adequada?",
        "options": [
            "Permitir a cópia apenas se os desenvolvedores assinarem um SLA com o Help Desk.",
            "Liberar a base real integralmente desde que o servidor de testes possua antivírus.",
            "Proibir o uso direto de dados reais sensíveis em testes, utilizando dados sintéticos ou previamente anonimizados/mascarados.",
            "Realizar os testes diretamente no ambiente de produção fora do horário comercial."
        ],
        "answer": 2,
        "explanations": [
            "SLAs regem contratos com fornecedores externos, não cópia insegura de produção.",
            "Ambientes de teste têm controles mais flexíveis e expõem dados reais indevidamente.",
            "Dados de teste devem ser protegidos e descaracterizados para evitar vazamentos e violações legais.",
            "Testes em produção ameaçam a integridade e a disponibilidade do negócio."
        ]
    },
    // 97 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Ao revisar o Sistema de Gestão de Segurança da Informação (SGSI), um consultor propõe excluir o requisito de 'Competência e Conscientização' (Cláusula 7) alegando que a empresa contrata apenas profissionais experientes. Sob a ISO/IEC 27001, essa proposta é:",
        "options": [
            "Válida, desde que registrada com justificativa na Declaração de Aplicabilidade (SoA).",
            "Aceita se a empresa já possuir certificação na norma ISO/IEC 27002.",
            "Válida apenas para organizações com menos de cem colaboradores.",
            "Inválida, pois requisitos das cláusulas 4 a 10 são obrigatórios e não admitem exclusão para conformidade."
        ],
        "answer": 3,
        "explanations": [
            "Exclusões justificadas na SoA aplicam-se somente aos controles do Anexo A.",
            "A ISO/IEC 27002 é um guia de boas práticas e não é uma norma certificável.",
            "O porte da organização não isenta o cumprimento das cláusulas estruturais.",
            "Todas as cláusulas principais (4 a 10) são mandatórias sem exceção."
        ]
    },
    // 98 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Ao formalizar a contratação de um provedor de nuvem para hospedar aplicações críticas, quais elementos devem constar no contrato ou Acordo de Nível de Serviço (SLA) para governar os riscos de terceiros?",
        "options": [
            "A transferência integral da responsabilização legal da contratante perante órgãos reguladores.",
            "Apenas o valor mensal da fatura e a marca física dos servidores utilizados.",
            "A obrigação de o fornecedor adotar o organograma interno do cliente.",
            "Requisitos de segurança, metas de disponibilidade, prazos de resposta a incidentes, direito de auditoria e regras para subcontratados."
        ],
        "answer": 3,
        "explanations": [
            "A responsabilização final pelos dados permanece com a empresa contratante.",
            "Critérios comerciais isolados não asseguram proteção à informação.",
            "O fornecedor mantém sua estrutura própria desde que atenda aos requisitos acordados.",
            "O SLA formaliza métricas mensuráveis de segurança, continuidade, auditoria e cadeia de suprimentos."
        ]
    },
    // 99 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma organização adota o modelo BYOD (Bring Your Own Device), permitindo acesso a e-mails corporativos em smartphones pessoais. Qual conjunto de medidas concilia a proteção dos dados da empresa com a propriedade pessoal do aparelho?",
        "options": [
            "Proibir o uso de senhas no aparelho para facilitar inspeções da equipe de TI.",
            "Estabelecer política formal exigindo criptografia, bloqueio de tela, separação lógica de dados corporativos e capacidade de apagamento remoto (Remote Wipe).",
            "Transferir o risco integralmente ao fabricante do smartphone sem criar política interna.",
            "Confiscar definitivamente o aparelho pessoal caso o funcionário mude de setor."
        ],
        "answer": 1,
        "explanations": [
            "Dispositivos móveis sem bloqueio aumentam drasticamente o risco de acesso indevido.",
            "Contêineres isolados, criptografia e Remote Wipe protegem os dados corporativos em dispositivos pessoais.",
            "Fabricantes não assumem a gestão de segurança dos dados corporativos do cliente.",
            "O hardware pertence ao colaborador, não podendo ser apropriado pela empresa."
        ]
    },
    // 100 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "A diretoria decide implementar monitoramento de tráfego web e e-mails corporativos para prevenir vazamento de informações estratégicas. Qual condição é indispensável para que essa prática esteja alinhada à governança e à legislação de privacidade?",
        "options": [
            "Informar previamente os colaboradores de forma transparente por meio de políticas claras e do Código de Conduta.",
            "Substituir o monitoramento técnico pela assinatura anual de um Certificado de Boa Índole.",
            "Monitorar apenas os dispositivos pessoais fora do horário de trabalho sem aviso.",
            "Executar o monitoramento em sigilo absoluto para não alertar possíveis infratores."
        ],
        "answer": 0,
        "explanations": [
            "A transparência prévia via Código de Conduta respalda juridicamente o monitoramento corporativo.",
            "Certificado de boa índole refere-se à verificação de antecedentes criminais na admissão.",
            "A empresa não deve monitorar a vida privada fora do contexto corporativo.",
            "Monitoramento oculto sem ciência prévia viola requisitos legais e trabalhistas."
        ]
    },
    // 101 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Uma organização mantém um inventário atualizado de servidores e notebooks, mas não mapeou os repositórios de dados, bases de clientes e contratos físicos que residem neles. Qual lacuna de gestão de ativos da ISO/IEC 27002 está presente?",
        "options": [
            "A exclusão indevida da Cláusula 4 na Declaração de Aplicabilidade.",
            "A falta de balanceamento de carga entre os servidores mapeados.",
            "O inventário cobre apenas ativos de hardware, omitindo os ativos de informação e seus respectivos proprietários.",
            "A ausência de criptografia assimétrica nos equipamentos listados."
        ],
        "answer": 2,
        "explanations": [
            "Cláusulas principais não entram na lista de exclusões da SoA.",
            "Balanceamento de carga refere-se à disponibilidade e capacidade.",
            "O inventário deve abranger informações e outros ativos associados, vinculando cada um a um proprietário.",
            "Criptografia é controle técnico, não requisito de inventário."
        ]
    },
    // 102 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Em um portal corporativo, um documento interno classificado como 'Restrito' é enviado por e-mail a um parceiro externo sem autorização, mas chega sem alterações de texto e no horário previsto. Qual pilar da confiabilidade da informação foi violado?",
        "options": [
            "Disponibilidade.",
            "Integridade.",
            "Utilidade.",
            "Confidencialidade."
        ],
        "answer": 3,
        "explanations": [
            "A entrega no horário preserva a disponibilidade.",
            "O conteúdo não sofreu modificação ou truncamento.",
            "O arquivo manteve seu formato legível e utilizável.",
            "A divulgação a destinatário não autorizado quebra a confidencialidade."
        ]
    },
    // 103 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Ao diferenciar 'Confidencialidade' de 'Privacidade' no contexto da segurança da informação, qual afirmação descreve corretamente a relação entre ambos?",
        "options": [
            "Ambos os conceitos são idênticos e regidos unicamente pela ISO/IEC 27000.",
            "Confidencialidade depende de legislação estatal, enquanto Privacidade é sempre um controle técnico de firewall.",
            "Confidencialidade protege qualquer informação contra acesso não autorizado; Privacidade foca nos direitos do titular sobre o tratamento de seus dados pessoais.",
            "Privacidade aplica-se exclusivamente a segredos industriais; Confidencialidade aplica-se apenas a dados de pessoas físicas."
        ],
        "answer": 2,
        "explanations": [
            "Possuem escopos distintos, embora a confidencialidade apoie a privacidade.",
            "Privacidade possui forte base legal (GDPR/LGPD), não sendo mero filtro de rede.",
            "Confidencialidade abrange todo ativo sigiloso; privacidade trata especificamente de dados pessoais.",
            "Os escopos foram invertidos entre segredos corporativos e dados pessoais."
        ]
    },
    // 104 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Uma empresa digitaliza contratos antigos em papel para um repositório eletrônico e, em seguida, descarta as vias físicas sem validar se todas as páginas foram escaneadas corretamente. Qual subaspecto da Integridade está sob risco direto?",
        "options": [
            "Completude.",
            "Autenticidade.",
            "Posse ou controle.",
            "Não-repúdio."
        ],
        "answer": 0,
        "explanations": [
            "O risco de omissão de páginas durante a digitalização compromete a completude.",
            "Autenticidade trata da veracidade da origem do documento.",
            "Os arquivos permanecem sob custódia da organização.",
            "Não-repúdio envolve prova de autoria de uma ação ou transação."
        ]
    },
    // 105 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Por que a atribuição de responsabilidade por um ativo de informação ao 'Proprietário do Ativo' (Asset Owner) não significa que ele precise executar manualmente os backups ou configurar permissões no servidor?",
        "options": [
            "Porque o Proprietário atua apenas durante auditorias externas de certificação.",
            "Porque o Proprietário define a classificação e os requisitos de proteção, podendo delegar a execução operacional ao Custodiante mantendo a responsabilização final.",
            "Porque o Custodiante assume legalmente a propriedade comercial dos dados.",
            "Porque backups e permissões são dispensáveis para ativos já classificados."
        ],
        "answer": 1,
        "explanations": [
            "O Proprietário gerencia o ativo ao longo de todo o seu ciclo de vida.",
            "A execução técnica é delegada ao Custodiante (TI), mas a responsabilização pelo ativo permanece com o Proprietário.",
            "O Custodiante apenas guarda e opera tecnicamente os dados.",
            "A classificação justamente orienta quais controles técnicos devem ser aplicados."
        ]
    },
    // 106 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Antes de iniciar a avaliação de riscos do SGSI, a alta direção estabelece os critérios que definem qual nível de risco é aceitável para o negócio. Qual é o papel desses critérios de aceitação de risco?",
        "options": [
            "Eliminar a obrigatoriedade de revisão anual da Declaração de Aplicabilidade.",
            "Substituir a necessidade de identificar vulnerabilidades nos servidores.",
            "Determinar quais riscos exigem tratamento prioritário e quais podem ser formalmente aceitos sem controles adicionais.",
            "Definir o tamanho mínimo de chave criptográfica para conexões VPN."
        ],
        "answer": 2,
        "explanations": [
            "A SoA deve ser revisada sempre que houver mudanças nos riscos.",
            "A identificação de ameaças e vulnerabilidades continua obrigatória.",
            "Critérios de aceitação calibram o apetite a risco e orientam as decisões de tratamento.",
            "Padrões criptográficos são controles técnicos, não critérios estratégicos de risco."
        ]
    },
    // 107 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Durante o turno noturno, um operador percebe uma tentativa de acesso físico suspeita na doca de carga que foi barrada pela tranca eletrônica, sem gerar prejuízo. Por que o registro desse 'quase-incidente' (near miss) é valioso para o SGSI?",
        "options": [
            "Substitui a realização da auditoria interna prevista na Cláusula 9.",
            "Caracteriza transferência automática do risco para a empresa de vigilância.",
            "Permite identificar padrões de ameaça e aprimorar controles preventivos antes que um incidente real cause dano.",
            "Obriga a empresa a acionar imediatamente o Plano de Recuperação de Desastres (DRP)."
        ],
        "answer": 2,
        "explanations": [
            "Registros operacionais não substituem auditorias independentes.",
            "O relato de eventos não transfere responsabilidade nem risco.",
            "Analisar tentativas frustradas fortalece a postura preventiva e alimenta a gestão de riscos.",
            "O DRP é acionado apenas diante de interrupções graves ou desastres."
        ]
    },
    // 108 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma organização sofre um vazamento de dados pessoais que paralisa o atendimento por 2 horas e, três meses depois, resulta em multa regulatória e cancelamento de contratos por clientes. Como são classificados a multa e o cancelamento de contratos?",
        "options": [
            "Controles corretivos financeiros.",
            "Danos diretos imediatos.",
            "Danos indiretos (consequências secundárias).",
            "Vulnerabilidades organizacionais."
        ],
        "answer": 2,
        "explanations": [
            "Penalidades sofridas são impactos negativos, não controles.",
            "Danos diretos ocorrem imediatamente durante o evento principal.",
            "Multas posteriores e perda de reputação/clientes são danos indiretos.",
            "Vulnerabilidades são fraquezas prévias, não consequências."
        ]
    },
    // 109 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "No gerenciamento de incidentes, após o Help Desk registrar e classificar um chamado, por que a priorização deve considerar simultaneamente o impacto no negócio e a urgência?",
        "options": [
            "Para evitar que qualquer incidente seja escalado para equipes especializadas.",
            "Para garantir que incidentes críticos que afetam processos essenciais recebam resposta e recursos antes de eventos de baixo impacto.",
            "Para dispensar o registro do nome do notificante em casos urgentes.",
            "Para resolver os chamados estritamente por ordem de chegada cronológica."
        ],
        "answer": 1,
        "explanations": [
            "Incidentes complexos ou graves exigem escalonamento funcional ou hierárquico.",
            "Priorizar por impacto e urgência protege primeiro os ativos e processos vitais.",
            "A identificação do notificante permanece obrigatória no registro.",
            "Ordem de chegada pode atrasar a contenção de incidentes críticos."
        ]
    },
    // 110 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Qual é a principal diferença operacional entre uma 'Bomba Lógica' (Logic Bomb) e um 'Backdoor' (Porta dos Fundos) inseridos em um software corporativo?",
        "options": [
            "A bomba lógica atua apenas em hardware físico, enquanto o backdoor atua apenas em redes Wi-Fi.",
            "Ambos são controles preventivos utilizados em testes de continuidade.",
            "O backdoor se replica autonomamente pela rede, enquanto a bomba lógica exige um arquivo hospedeiro.",
            "A bomba lógica dispara uma ação específica quando uma condição ou data é atingida; o backdoor fornece um mecanismo oculto que contorna a autenticação normal."
        ],
        "answer": 3,
        "explanations": [
            "Ambos são mecanismos de código lógico.",
            "São ameaças/artefatos maliciosos ou não autorizados, não controles preventivos.",
            "Propagação autônoma em rede define o Worm, e hospedeiro define o Vírus.",
            "Bomba lógica depende de gatilho lógico/temporal; backdoor cria acesso furtivo sem login regular."
        ]
    },
    // 111 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma empresa realiza exercícios de simulação (tabletop e testes práticos) do seu Plano de Continuidade de Negócios uma vez por ano. Qual objetivo principal essa prática cumpre?",
        "options": [
            "Eliminar a exigência de definir RTO e RPO na Análise de Impacto no Negócio.",
            "Garantir que nenhum desastre natural ocorra na região da sede.",
            "Substituir a necessidade de manter backups fora do prédio principal (offsite).",
            "Validar se os procedimentos funcionam na prática, treinar os papéis envolvidos e identificar falhas antes de uma crise real."
        ],
        "answer": 3,
        "explanations": [
            "Os testes justamente verificam se o RTO e o RPO definidos na BIA são atingíveis.",
            "Planos de continuidade mitigam consequências, não impedem fenômenos naturais.",
            "Backups offsite continuam indispensáveis para a recuperação de dados.",
            "Testes periódicos comprovam a eficácia do plano e mantêm as equipes preparadas."
        ]
    },
    // 112 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Na gestão do ciclo de vida de chaves criptográficas dentro de uma Infraestrutura de Chave Pública (ICP), por que certificados digitais possuem prazo de validade definido mesmo que a chave privada não tenha sido comprometida?",
        "options": [
            "Para substituir a Lista de Revogação de Certificados (CRL) em casos de roubo imediato.",
            "Porque chaves criptográficas se corrompem fisicamente no disco rígido após um ano.",
            "Porque a chave pública deixa de ser visível após doze meses.",
            "Para limitar a janela de exposição caso uma chave seja quebrada ao longo do tempo e forçar a renovação com algoritmos e tamanhos de chave atualizados."
        ],
        "answer": 3,
        "explanations": [
            "Em caso de comprometimento antes do vencimento, a revogação imediata via CRL/OCSP continua necessária.",
            "A expiração é uma regra lógica de segurança, não desgaste físico.",
            "A expiração invalida a confiança no certificado, não a visibilidade do arquivo.",
            "A rotação periódica reduz riscos de criptoanálise prolongada e acompanha a evolução tecnológica."
        ]
    },
    // 113 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Ao analisar a segurança física de um prédio comercial, observa-se que visitantes assinam um livro na recepção, recebem crachá diferenciado e são escoltados até a sala de reuniões, mas o livro de registros fica aberto sobre o balcão visível a qualquer pessoa que chega. Qual risco secundário essa prática cria?",
        "options": [
            "Exposição de dados pessoais e informações sobre parceiros ou reuniões estratégicas (quebra de confidencialidade e privacidade).",
            "Aumento na taxa de falsos negativos do sistema de detecção de intrusão (IDS).",
            "Falha no sistema de supressão de incêndio por gás inerte.",
            "Comprometimento da sincronização de relógios dos servidores internos."
        ],
        "answer": 0,
        "explanations": [
            "Registros de visitantes contêm dados pessoais e revelam contatos comerciais sensíveis.",
            "Livros de recepção não interferem em sensores lógicos de rede.",
            "Sistemas de incêndio operam de forma independente da recepção.",
            "Relógios de servidores são controlados via protocolo NTP."
        ]
    },
    // 114 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Um departamento comercial contrata por conta própria uma ferramenta gratuita de armazenamento em nuvem para compartilhar planilhas de clientes com vendedores externos, sem envolver a TI ou a Segurança. Qual risco caracteriza esse cenário de Shadow IT?",
        "options": [
            "Eliminação da necessidade de Acordo de Nível de Serviço (SLA).",
            "Processamento de dados corporativos fora do controle do SGSI, sem garantias de criptografia, controle de acesso, backup ou conformidade legal.",
            "Aumento da segurança por diversificação automática de fornecedores.",
            "Redução automática da superfície de ataque da rede corporativa."
        ],
        "answer": 1,
        "explanations": [
            "Serviços externos críticos exigem avaliação de risco e contrato formal.",
            "Serviços não homologados escapam das políticas, auditorias e controles do SGSI.",
            "Falta de governança aumenta o risco de vazamento em vez de mitigá-lo.",
            "Ferramentas não gerenciadas ampliam a superfície de ataque."
        ]
    },
    // 115 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "No gerenciamento de mudanças de infraestrutura, qual é o papel da segregação de funções entre quem solicita/desenvolve a mudança, quem a aprova e quem a implanta em produção?",
        "options": [
            "Acelerar publicações emergenciais dispensando testes e plano de retorno.",
            "Prevenir alterações não autorizadas, erros não revisados e fraudes cometidas por um único indivíduo.",
            "Garantir que apenas o usuário final aprove alterações no firewall central.",
            "Substituir a necessidade de manter logs das alterações realizadas."
        ],
        "answer": 1,
        "explanations": [
            "Mesmo mudanças emergenciais exigem controle, registro e plano de rollback.",
            "Dividir solicitação, aprovação e implantação reduz riscos operacionais e de fraude.",
            "Aprovações técnicas e de risco exigem alçadas competentes, não usuários comuns.",
            "Registros de mudança são obrigatórios para rastreabilidade e auditoria."
        ]
    },
    // 116 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Para proteger um servidor crítico contra variações bruscas de tensão (picos elétricos) e contra apagões prolongados de energia, qual combinação de controles físicos ambientais é necessária?",
        "options": [
            "Espelhamento de discos em RAID 5 no gabinete do servidor.",
            "Banco de baterias estabilizado (UPS/No-break) atuando em conjunto com um gerador de energia de longa duração.",
            "Apenas um sistema de ar-condicionado de precisão redundante.",
            "Apenas disjuntores comuns ligados diretamente à rede elétrica pública."
        ],
        "answer": 1,
        "explanations": [
            "RAID protege contra falha de disco, não contra falta de energia elétrica.",
            "O UPS filtra oscilações e segura a carga imediata até o gerador assumir apagões longos.",
            "Climatização controla temperatura e umidade, não fornece energia aos servidores.",
            "Disjuntores não mantêm servidores ligados durante quedas de energia."
        ]
    },
    // 117 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Ao definir o escopo do Sistema de Gestão de Segurança da Informação (SGSI) na Cláusula 4.3 da ISO/IEC 27001, o que a organização deve considerar obrigatoriamente?",
        "options": [
            "As questões internas e externas, os requisitos das partes interessadas e as interfaces e dependências entre atividades realizadas pela organização e por terceiros.",
            "Exclusivamente os computadores localizados na matriz, ignorando interfaces com fornecedores.",
            "Apenas os controles do Anexo A que a empresa já possui implementados.",
            "Somente as metas de faturamento comercial definidas para o ano fiscal."
        ],
        "answer": 0,
        "explanations": [
            "O escopo deve refletir o contexto organizacional, partes interessadas e interfaces externas.",
            "Dependências com terceiros dentro da fronteira do escopo precisam ser mapeadas.",
            "O escopo define os limites do SGSI antes da seleção final de controles.",
            "Metas comerciais isoladas não definem fronteiras de segurança da informação."
        ]
    },
    // 118 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Durante a Análise Crítica pela Direção (Cláusula 9.3 da ISO/IEC 27001), quais elementos constituem entradas obrigatórias para a tomada de decisão estratégica?",
        "options": [
            "Apenas o inventário de mobiliário físico do escritório.",
            "Status de ações anteriores, mudanças no contexto interno/externo, resultados de auditorias, tendências de incidentes e resultados da avaliação de riscos.",
            "Somente a lista de senhas individuais dos administradores de rede.",
            "Exclusivamente o relatório de férias do departamento comercial."
        ],
        "answer": 1,
        "explanations": [
            "Mobiliário não compõe os indicadores estratégicos do SGSI.",
            "A direção avalia desempenho, auditorias, incidentes, riscos e mudanças para direcionar melhorias.",
            "Senhas são pessoais e jamais devem ser listadas em relatórios gerenciais.",
            "Escalas de férias isoladas não substituem os indicadores de eficácia do SGSI."
        ]
    },
    // 119 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "No encerramento de um contrato com um fornecedor terceirizado que administrava sistemas da empresa, quais ações de desligamento (offboarding) são exigidas pela ISO/IEC 27002?",
        "options": [
            "Dispensar a conferência de devolução de ativos caso exista um NDA assinado.",
            "Manter as credenciais do fornecedor ativas por seis meses para eventuais consultas informais.",
            "Permitir que o fornecedor retenha uma cópia dos dados de clientes para seu portfólio.",
            "Revogar imediatamente todos os acessos lógicos e físicos do fornecedor e garantir a devolução ou destruição segura de todos os dados e ativos da contratante."
        ],
        "answer": 3,
        "explanations": [
            "O NDA complementa o sigilo jurídico, mas não substitui a revogação técnica e física.",
            "Acessos ativos sem vínculo contratual geram risco crítico de invasão.",
            "Dados corporativos e pessoais pertencem à contratante e não podem ser retidos sem base legal.",
            "Encerrar acessos e assegurar devolução/destruição de ativos evita exposição pós-contrato."
        ]
    },
    // 120 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Uma organização mantém dados pessoais de ex-clientes por prazo indeterminado sem finalidade ativa nem obrigação legal fiscal que justifique a guarda. Qual princípio das leis de proteção de dados (GDPR/LGPD) está sendo violado?",
        "options": [
            "Princípio da Redundância de Servidores.",
            "Princípio de Kerckhoffs.",
            "Princípio da Segregação de Ambientes.",
            "Princípio da Limitação de Armazenamento / Retenção (término do tratamento quando alcançada a finalidade)."
        ],
        "answer": 3,
        "explanations": [
            "Redundância é um conceito técnico de disponibilidade.",
            "Kerckhoffs refere-se ao sigilo da chave em sistemas criptográficos.",
            "Segregação de ambientes separa desenvolvimento, teste e produção.",
            "Dados pessoais devem ser eliminados ou anonimizados após o fim da finalidade ou prazo legal."
        ]
    },
    // 121 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Quando dados contextualizados (informação) são combinados com a experiência e interpretação de especialistas para embasar decisões estratégicas, qual estágio da cadeia informacional é alcançado?",
        "options": [
            "Conhecimento.",
            "Metadado técnico.",
            "Rotulagem de ativos.",
            "Dado bruto estruturado."
        ],
        "answer": 0,
        "explanations": [
            "Conhecimento resulta da compreensão e aplicação da informação com base em experiência.",
            "Metadados apenas descrevem propriedades técnicas de um arquivo.",
            "Rotulagem refere-se à designação visual ou lógica de sigilo.",
            "Dados brutos ainda não possuem significado nem interpretação aplicada."
        ]
    },
    // 122 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Um relatório financeiro não sofreu nenhuma alteração de conteúdo desde sua criação, mas foi forjado desde o início por um impostor se passando pelo diretor contábil. Sob o Hexagrama Parkeriano, qual atributo foi primariamente violado?",
        "options": [
            "Disponibilidade.",
            "Integridade.",
            "Autenticidade.",
            "Utilidade."
        ],
        "answer": 2,
        "explanations": [
            "O relatório está acessível normalmente para leitura.",
            "O documento não foi modificado após sua criação.",
            "A falsificação da origem ou autoria viola diretamente a autenticidade.",
            "O formato do documento permanece legível e utilizável."
        ]
    },
    // 123 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Uma corretora recebe cotações de mercado que possuem altíssimo valor estratégico durante cinco minutos, perdendo relevância após o fechamento do pregão. O que esse cenário demonstra sobre a valoração da informação?",
        "options": [
            "O valor e a sensibilidade da informação podem variar conforme o fator tempo.",
            "O valor da informação é constante durante todo o seu ciclo de vida.",
            "Informações temporárias não exigem controles de integridade.",
            "Ativos perecíveis dispensam a atribuição de um proprietário."
        ],
        "answer": 0,
        "explanations": [
            "A temporalidade altera o valor e pode justificar reclassificação posterior.",
            "A criticidade de muitos ativos muda conforme o momento de negócio.",
            "Erros durante a janela crítica geram prejuízos imediatos.",
            "Todo ativo relevante precisa de um proprietário definido."
        ]
    },
    // 124 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Três relatórios classificados individualmente como 'Uso Interno' são consolidados em um único painel executivo que revela a margem de lucro global da companhia. Como o proprietário deve avaliar a classificação desse painel consolidado?",
        "options": [
            "Dispensar rotulagem por se tratar de um resumo gerencial.",
            "Manter obrigatoriamente como 'Uso Interno', pois deriva de fontes internas.",
            "Rebaixar para 'Público' para facilitar a auditoria externa.",
            "Reavaliar a classificação para um nível mais restrito devido ao efeito de agregação."
        ],
        "answer": 3,
        "explanations": [
            "Documentos consolidados também exigem classificação e rotulagem.",
            "A combinação de dados pode elevar a sensibilidade acima das partes isoladas.",
            "Expor margens estratégicas compromete a competitividade.",
            "O efeito de agregação exige reclassificação compatível com o novo impacto."
        ]
    },
    // 125 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Em um processo corporativo onde os setores de Vendas e Cobrança utilizam a mesma base de clientes, por que a governança exige definir claramente quem é o Proprietário do Ativo?",
        "options": [
            "Para substituir o inventário de ativos exigido pela ISO/IEC 27002.",
            "Para transferir a administração técnica do servidor ao setor de Vendas.",
            "Para evitar que a responsabilidade pela classificação e aprovação de acessos fique diluída ou indefinida.",
            "Para impedir que o setor de Cobrança leia os dados cadastrais."
        ],
        "answer": 2,
        "explanations": [
            "A definição de proprietários complementa o inventário de ativos.",
            "A operação técnica do servidor continua com o custodiante.",
            "A responsabilização clara evita lacunas de governança sobre o ativo.",
            "Outros setores podem ter acesso autorizado conforme necessidade de negócio."
        ]
    },
    // 126 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Na literatura da EXIN, o conceito de 'Confiabilidade da Informação' (Reliability) depende do equilíbrio simultâneo de quais aspectos?",
        "options": [
            "Criptografia, firewall e backup.",
            "Auditabilidade, responsabilização e conformidade.",
            "Confidencialidade, integridade e disponibilidade.",
            "Prevenção, detecção e correção."
        ],
        "answer": 2,
        "explanations": [
            "Estes são controles técnicos específicos, não os aspectos conceituais.",
            "Estes são princípios de governança organizacional.",
            "A tríade CIA sustenta a confiabilidade da informação.",
            "Estes representam tipos de controles no ciclo de incidentes."
        ]
    },
    // 127 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Ao auditar o inventário de ativos, constata-se que um servidor de baixo custo financeiro hospeda o único registro de patentes da empresa. Como o nível de proteção deve ser definido?",
        "options": [
            "Pela idade útil restante da garantia do equipamento.",
            "Pelo valor e sensibilidade da informação de patentes armazenada.",
            "Pelo valor de reposição do hardware do servidor.",
            "Pelo custo mensal de energia elétrica do rack."
        ],
        "answer": 1,
        "explanations": [
            "Garantia de hardware não mede sensibilidade de negócio.",
            "O ativo de informação determina a criticidade dos controles no suporte.",
            "O valor do equipamento não reflete o impacto da perda da propriedade intelectual.",
            "Custos operacionais de energia não definem classificação de sigilo."
        ]
    },
    // 128 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Por que um esquema de classificação da informação deve ser acompanhado por procedimentos claros de manuseio de ativos?",
        "options": [
            "Para substituir o controle de acesso lógico nos sistemas.",
            "Para eliminar a necessidade de rótulos visuais nos documentos.",
            "Para que os usuários saibam exatamente como armazenar, copiar, transmitir e descartar cada nível classificado.",
            "Para permitir que apenas auditores externos leiam arquivos internos."
        ],
        "answer": 2,
        "explanations": [
            "Procedimentos organizacionais complementam controles lógicos.",
            "Rotulagem e regras de manuseio atuam em conjunto.",
            "Sem regras práticas de manuseio, o rótulo de classificação não se traduz em proteção efetiva.",
            "Colaboradores autorizados precisam manipular arquivos no dia a dia."
        ]
    },
    // 129 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Uma instituição arquiva prontuários digitais que precisam permanecer legíveis por 20 anos por exigência legal. Qual risco ameaça a Utilidade desses registros ao longo das décadas?",
        "options": [
            "Obsolescência de mídias de leitura e de formatos de arquivo proprietários.",
            "Uso de assinaturas digitais válidas na data da criação.",
            "Sincronização periódica de relógios via NTP.",
            "Excesso de controles de acesso físico no arquivo."
        ],
        "answer": 0,
        "explanations": [
            "Sem migração de mídias e formatos, dados íntegros podem se tornar ilegíveis no futuro.",
            "Assinaturas digitais preservam autenticidade e integridade.",
            "NTP garante precisão cronológica de logs.",
            "Controles físicos protegem a posse sem destruir a legibilidade."
        ]
    },
    // 130 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM1",
        "q": "Qual é o papel esperado dos usuários finais em relação aos ativos classificados que manipulam diariamente?",
        "options": [
            "Alterar livremente o nível de sigilo quando acharem conveniente.",
            "Configurar diretamente as chaves criptográficas da Autoridade Certificadora.",
            "Respeitar os rótulos de designação e seguir as regras de manuseio correspondentes.",
            "Aprovar formalmente o risco residual do departamento."
        ],
        "answer": 2,
        "explanations": [
            "Apenas o proprietário do ativo pode alterar sua classificação.",
            "Gestão de PKI cabe à equipe especializada e à CA.",
            "Usuários devem aplicar no cotidiano as proteções previstas para cada rótulo.",
            "Aprovação de risco residual é prerrogativa da alta direção."
        ]
    },
    // 131 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Em uma avaliação de riscos, duas ameaças possuem o mesmo impacto financeiro caso ocorram, mas a Ameaça A explora uma vulnerabilidade crítica exposta enquanto a Ameaça B exige condições extremamente improváveis. Como os riscos devem ser priorizados?",
        "options": [
            "A Ameaça B recebe prioridade maior por ser mais difícil de prever.",
            "A Ameaça A recebe prioridade maior devido à maior probabilidade de concretização.",
            "Com prioridade idêntica, pois o impacto isolado define o risco.",
            "Ambas devem ser aceitas sem tratamento até que ocorra um incidente."
        ],
        "answer": 1,
        "explanations": [
            "Eventos muito improváveis tendem a gerar risco menor para igual impacto.",
            "Maior probabilidade com mesmo impacto resulta em nível de risco superior.",
            "O risco combina probabilidade e impacto, não apenas impacto.",
            "A avaliação existe para tratar riscos antes da ocorrência de incidentes."
        ]
    },
    // 132 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Ao implantar uma política de senhas extremamente complexas com troca obrigatória semanal, a empresa percebe que os funcionários passaram a anotar suas senhas em papéis sob o teclado. Como se classifica esse novo problema gerado pelo próprio controle?",
        "options": [
            "Transferência de risco.",
            "Risco inerente original.",
            "Risco secundário introduzido por um controle mal calibrado.",
            "Controle repressivo."
        ],
        "answer": 2,
        "explanations": [
            "Não há compartilhamento contratual com terceiros.",
            "Risco inerente existe antes da aplicação dos controles.",
            "Controles excessivamente rígidos podem criar novas vulnerabilidades (risco secundário).",
            "Anotar senhas é uma vulnerabilidade humana, não um controle."
        ]
    },
    // 133 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Qual opção distingue corretamente uma ameaça ambiental/natural de uma falha técnica de infraestrutura no data center?",
        "options": [
            "Ambos são exemplos de ameaças humanas intencionais.",
            "Ameaças naturais nunca afetam a disponibilidade dos sistemas.",
            "Enchente por tempestade é ameaça natural; queima de fonte de alimentação por desgaste é falha técnica.",
            "Falhas técnicas são causadas apenas por malwares."
        ],
        "answer": 2,
        "explanations": [
            "Nenhum dos dois envolve ação humana deliberada.",
            "Desastres naturais causam interrupções severas de disponibilidade.",
            "Fenômenos climáticos são ameaças naturais, enquanto desgaste de componentes é falha técnica.",
            "Hardware sofre falhas físicas independentes de software malicioso."
        ]
    },
    // 134 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Qual critério diferencia operacionalmente um 'incidente de segurança rotineiro' de um 'desastre' que exige o acionamento do Plano de Continuidade de Negócios (BCP)?",
        "options": [
            "A ocorrência durante o horário comercial em vez do turno noturno.",
            "Apenas o envolvimento de equipamentos de rede sem fio.",
            "A severidade e a duração da interrupção, que excedem a capacidade normal de resposta e ameaçam processos críticos do negócio.",
            "O fato de o evento ter sido reportado por telefone em vez de e-mail."
        ],
        "answer": 2,
        "explanations": [
            "Desastres podem ocorrer em qualquer horário.",
            "Qualquer infraestrutura crítica pode sofrer um desastre.",
            "Desastres comprometem a continuidade crítica além do escopo de chamados comuns.",
            "O canal de notificação não define a gravidade do evento."
        ]
    },
    // 135 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um atacante deixa propositalmente pen drives etiquetados como 'Reajuste Salarial' no estacionamento de uma empresa, contando com a curiosidade dos funcionários para conectá-los nos computadores internos. Como essa técnica de engenharia social é denominada?",
        "options": [
            "Vishing.",
            "Baiting (Isca).",
            "Tailgating.",
            "Shoulder Surfing."
        ],
        "answer": 1,
        "explanations": [
            "Vishing ocorre por meio de chamadas telefônicas.",
            "Baiting utiliza iscas físicas ou digitais atraentes para induzir a vítima a executar malware.",
            "Tailgating é a entrada física pegando carona pela porta.",
            "Shoulder surfing consiste em observar a tela ou digitação de terceiros."
        ]
    },
    // 136 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Um golpista telefona para diversos ramais corporativos oferecendo 'suporte técnico gratuito para acelerar o computador' em troca de o usuário desativar o antivírus e informar sua senha. Essa tática de engenharia social é conhecida como:",
        "options": [
            "Dumpster Diving.",
            "Quid pro quo.",
            "Smishing.",
            "Replay Attack."
        ],
        "answer": 1,
        "explanations": [
            "Dumpster diving envolve vasculhar lixo físico.",
            "Quid pro quo oferece um benefício ou serviço falso em troca de informações ou acessos.",
            "Smishing utiliza mensagens SMS fraudulentas.",
            "Replay attack retransmite pacotes capturados na rede."
        ]
    },
    // 137 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Na resposta a um incidente de invasão em um servidor, qual sequência representa corretamente a ordem técnica entre Contenção, Erradicação e Recuperação?",
        "options": [
            "Erradicar o malware antes de detectar ou conter o incidente.",
            "Executar apenas a Recuperação para economizar tempo, mantendo o malware isolado.",
            "Isolar o sistema afetado (Contenção), remover a causa raiz e artefatos maliciosos (Erradicação) e restaurar a operação segura (Recuperação).",
            "Recuperar o backup, conter a rede e depois erradicar o malware."
        ],
        "answer": 2,
        "explanations": [
            "Sem contenção prévia, o incidente continua se espalhando durante a análise.",
            "Deixar artefatos maliciosos ativos compromete novamente o ambiente.",
            "Estancar a propagação, eliminar a ameaça e restaurar o serviço formam a ordem segura.",
            "Restaurar antes de remover a causa raiz provoca reinfecção imediata."
        ]
    },
    // 138 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Durante uma Análise de Impacto no Negócio (BIA), por que é essencial mapear fornecedores externos críticos e links de telecomunicação dos quais os processos internos dependem?",
        "options": [
            "Para assumir a gestão contábil das empresas fornecedoras.",
            "Porque a indisponibilidade de um terceiro crítico pode paralisar o processo interno mesmo que os servidores próprios estejam intactos.",
            "Para dispensar a definição de RTO nos sistemas locais.",
            "Para substituir o contrato de trabalho dos funcionários internos."
        ],
        "answer": 1,
        "explanations": [
            "A BIA avalia dependências operacionais, não a contabilidade de terceiros.",
            "Dependências externas representam pontos críticos que afetam a continuidade real.",
            "O RTO dos processos internos deve estar alinhado aos SLAs dos fornecedores.",
            "Gestão de fornecedores é distinta de contratos trabalhistas internos."
        ]
    },
    // 139 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Na gestão de continuidade de negócios, qual deve ser a relação matemática correta entre o Objetivo de Tempo de Recuperação (RTO) e o Período Máximo Tolerável de Paralisação (MTPD / MAO)?",
        "options": [
            "Ambos devem ser definidos apenas após a ocorrência do desastre.",
            "O RTO deve ser o dobro do MTPD para dar margem à equipe técnica.",
            "O MTPD deve ser menor que o RTO para reduzir custos de backup.",
            "O RTO deve ser sempre menor ou igual ao MTPD, garantindo que o sistema retorne antes que o dano se torne inaceitável."
        ],
        "answer": 3,
        "explanations": [
            "Métricas de continuidade são planejadas previamente na BIA.",
            "Um RTO maior que o MTPD significa que a empresa já teria sofrido impacto intolerável.",
            "Se o limite tolerável for menor que a meta de recuperação, o plano é ineficaz.",
            "Recuperar antes de atingir o limite máximo tolerável evita danos irreversíveis ao negócio."
        ]
    },
    // 140 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma empresa contrata um seguro cibernético abrangente como estratégia de transferência de risco. Qual limitação importante a diretoria precisa considerar sobre essa estratégia?",
        "options": [
            "O seguro cobre parte do prejuízo financeiro pós-incidente, mas não impede o ataque nem restaura automaticamente a reputação perdida perante clientes.",
            "O seguro substitui a necessidade de manter backups atualizados.",
            "A apólice dispensa a empresa de cumprir leis como GDPR e LGPD.",
            "O seguro elimina a probabilidade de ocorrência de ataques cibernéticos."
        ],
        "answer": 0,
        "explanations": [
            "Transferência financeira amortece custos, mas não substitui controles preventivos nem recupera imagem.",
            "Sem backups, a recuperação operacional continua inviabilizada.",
            "Obrigações legais continuam plenamente exigíveis.",
            "Apólices não alteram a probabilidade técnica de invasão."
        ]
    },
    // 141 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Uma equipe de operações sobrecarregada e sem treinamento recente comete erros recorrentes ao aplicar configurações em produção, causando paradas frequentes. Como essas falhas são classificadas na gestão de riscos?",
        "options": [
            "Ameaças humanas não intencionais (acidentais).",
            "Ameaças ambientais.",
            "Ataques de força bruta.",
            "Controles detectivos."
        ],
        "answer": 0,
        "explanations": [
            "Erros operacionais sem má-fé constituem ameaças humanas acidentais.",
            "Ameaças ambientais referem-se a fatores físicos e climáticos.",
            "Força bruta é uma técnica intencional de quebra de credenciais.",
            "Falhas que causam parada não são controles de segurança."
        ]
    },
    // 142 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM2",
        "q": "Em qual momento a norma ISO/IEC 27001 exige que a organização execute novas avaliações de riscos além do ciclo periódico planejado?",
        "options": [
            "Somente se o auditor externo solicitar por escrito.",
            "Apenas após a troca da diretoria executiva.",
            "Apenas quando o certificado de três anos expirar completamente.",
            "Sempre que forem planejadas ou ocorrerem mudanças significativas no negócio, na tecnologia ou no contexto."
        ],
        "answer": 3,
        "explanations": [
            "A própria organização deve manter a gestão de riscos ativa continuamente.",
            "Mudanças técnicas, legais ou operacionais também disparam reavaliações.",
            "Esperar anos após mudanças críticas deixa brechas abertas.",
            "Mudanças relevantes introduzem novas ameaças e vulnerabilidades que exigem reavaliação."
        ]
    },
    // 143 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Qual é o objetivo principal de realizar revisões periódicas de direitos de acesso (User Access Reviews) conduzidas pelos proprietários dos ativos?",
        "options": [
            "Aumentar automaticamente o nível de privilégio de todos os colaboradores antigos.",
            "Substituir o uso de senhas fortes e MFA no portal corporativo.",
            "Confirmar que as permissões ativas continuam coerentes com as funções atuais dos usuários e revogar acessos obsoletos ou excessivos.",
            "Eliminar a necessidade de registrar logs de autenticação."
        ],
        "answer": 2,
        "explanations": [
            "O objetivo é manter o menor privilégio, não expandir acessos sem necessidade.",
            "Revisão de autorização não substitui mecanismos de autenticação.",
            "Revisões periódicas detectam acúmulo de privilégios e contas órfãs.",
            "Logs continuam obrigatórios para rastreabilidade."
        ]
    },
    // 144 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Qual vantagem de segurança a autenticação baseada em certificados digitais de cliente (PKI) oferece em comparação com senhas estáticas simples?",
        "options": [
            "Dispensa qualquer verificação de revogação de certificados.",
            "Impede fisicamente a ocorrência de ataques de engenharia social presencial.",
            "Elimina a necessidade de proteger a estação de trabalho fisicamente.",
            "Reduz a vulnerabilidade a ataques de adivinhação e reutilização de senhas fracas ao exigir posse de chave privada validada por uma CA."
        ],
        "answer": 3,
        "explanations": [
            "Verificação via CRL/OCSP continua essencial em caso de comprometimento.",
            "Controles lógicos não substituem barreiras físicas e conscientização.",
            "A proteção física do equipamento continua necessária.",
            "Certificados digitais vinculam criptograficamente a identidade sem depender de palavras memorizadas fracas."
        ]
    },
    // 145 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Por que a ISO/IEC 27002 exige controles ainda mais rigorosos sobre direitos de acesso privilegiados (como contas de administrador de sistemas e bancos de dados)?",
        "options": [
            "Porque contas privilegiadas não podem utilizar autenticação multifator.",
            "Porque contas privilegiadas consomem maior largura de banda na rede.",
            "Porque administradores não estão sujeitos ao Código de Conduta.",
            "Porque o uso indevido ou comprometimento dessas contas permite contornar outros controles de segurança e comprometer toda a infraestrutura."
        ],
        "answer": 3,
        "explanations": [
            "MFA é especialmente recomendado para contas privilegiadas.",
            "Nível de permissão não altera o consumo de banda de rede.",
            "Todos os colaboradores devem cumprir o Código de Conduta.",
            "Privilégios elevados ampliam drasticamente o impacto de falhas ou invasões."
        ]
    },
    // 146 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Na segurança física de instalações corporativas, por que áreas de entrega e carregamento (docas de mercadorias) devem ser isoladas das áreas de processamento de informações?",
        "options": [
            "Para reduzir a necessidade de controle de acesso lógico nos servidores.",
            "Para controlar o acesso de entregadores externos e inspecionar cargas antes que entrem nos anéis internos do prédio.",
            "Para substituir o uso de detectores de fumaça no edifício.",
            "Para permitir que visitantes acessem diretamente o data center sem escolta."
        ],
        "answer": 1,
        "explanations": [
            "Controles físicos complementam, mas não substituem controles lógicos.",
            "Isolar docas impede que pessoas não autorizadas ou materiais perigosos alcancem áreas sensíveis.",
            "Sistemas de detecção de incêndio permanecem obrigatórios.",
            "Visitantes e entregadores não devem circular sem restrição em áreas seguras."
        ]
    },
    // 147 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Qual objetivo cumpre a proteção física de cabos de energia e de telecomunicações (uso de eletrodutos fechados, vias subterrâneas e rotas separadas)?",
        "options": [
            "Eliminar a necessidade de manter um Plano de Continuidade de Negócios.",
            "Prevenir danos acidentais, interrupções de disponibilidade, interferência eletromagnética e tentativas de interceptação física (grampo).",
            "Aumentar a velocidade de processamento das CPUs dos servidores.",
            "Substituir a criptografia de disco completo nos notebooks."
        ],
        "answer": 1,
        "explanations": [
            "Proteção física reduz riscos, mas não dispensa o BCP.",
            "Proteger o cabeamento reduz riscos de corte físico, ruído elétrico e escuta não autorizada.",
            "Infraestrutura de cabos não altera o desempenho de processadores.",
            "Criptografia de disco protege dados em repouso nos endpoints."
        ]
    },
    // 148 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Qual é a diferença prática de uso entre o protocolo TLS/HTTPS e uma VPN corporativa de acesso remoto?",
        "options": [
            "A VPN dispensa autenticação do usuário ao conectar de redes públicas.",
            "TLS/HTTPS protege sessões específicas de aplicação (como navegador web), enquanto a VPN estabelece um túnel criptografado abrangente conectando o dispositivo à rede privada corporativa.",
            "A VPN protege apenas dados em repouso, enquanto o HTTPS protege dados em trânsito.",
            "O HTTPS utiliza apenas criptografia simétrica sem certificados digitais."
        ],
        "answer": 1,
        "explanations": [
            "VPNs corporativas exigem autenticação forte, idealmente com MFA.",
            "TLS atua no nível de sessão de aplicação; a VPN estende o acesso seguro à rede interna.",
            "Ambos protegem dados em trânsito através de redes não confiáveis.",
            "HTTPS usa criptografia híbrida apoiada em certificados digitais (PKI)."
        ]
    },
    // 149 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Na gestão de vulnerabilidades técnicas, qual diferença distingue uma 'varredura automatizada de vulnerabilidades' de um 'teste de intrusão' (pentest)?",
        "options": [
            "A varredura avalia apenas segurança física, enquanto o pentest avalia apenas políticas em papel.",
            "O pentest substitui a aplicação de patches de segurança nos servidores.",
            "A varredura é ilegal, enquanto o pentest dispensa autorização da diretoria.",
            "A varredura identifica e lista possíveis falhas conhecidas de forma abrangente; o pentest simula ataques reais tentando explorar ativamente essas falhas para medir o impacto prático."
        ],
        "answer": 3,
        "explanations": [
            "Ambos podem focar em sistemas, redes e aplicações.",
            "Testes apenas identificam brechas que ainda precisam ser corrigidas.",
            "Ambos exigem autorização formal prévia da organização.",
            "Varreduras mapeiam fraquezas conhecidas; pentests validam a explorabilidade real."
        ]
    },
    // 150 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Por que ferramentas antimalware baseadas exclusivamente em assinaturas (signatures) apresentam limitações frente a ameaças modernas?",
        "options": [
            "Porque não conseguem examinar arquivos armazenados no disco rígido.",
            "Porque exigem que o computador esteja desconectado da energia elétrica.",
            "Porque reconhecem apenas padrões de malwares já catalogados, podendo falhar diante de códigos inéditos (Zero-Day) ou polimórficos.",
            "Porque substituem integralmente o firewall de borda."
        ],
        "answer": 2,
        "explanations": [
            "Ferramentas de assinatura inspecionam arquivos locais normalmente.",
            "O software opera com o sistema ligado e ativo.",
            "Sem assinatura prévia conhecida, exige-se análise comportamental/heurística complementar.",
            "Antimalware e firewall atuam em camadas complementares."
        ]
    },
    // 151 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "Em uma rede corporativa bem arquitetada, qual benefício principal a segmentação em sub-redes ou VLANs com filtragem interna oferece durante um incidente de invasão?",
        "options": [
            "Impedir que usuários internos precisem utilizar senhas.",
            "Garantir automaticamente a conformidade com o GDPR.",
            "Eliminar a necessidade de atualizar sistemas operacionais.",
            "Restringir a movimentação lateral do atacante e limitar o raio de impacto apenas ao segmento comprometido."
        ],
        "answer": 3,
        "explanations": [
            "Autenticação de usuários continua obrigatória em todos os segmentos.",
            "Segmentação apoia a segurança, mas conformidade legal exige requisitos adicionais.",
            "Gestão de patches permanece indispensável.",
            "Segmentar a rede contém a propagação de worms e invasores entre departamentos."
        ]
    },
    // 152 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM3",
        "q": "De acordo com a ISO/IEC 27002, qual é o propósito de manter manutenção preventiva regular em equipamentos críticos (como geradores, UPS e servidores)?",
        "options": [
            "Substituir a realização de backups externos.",
            "Aumentar o valor contábil das licenças de software.",
            "Assegurar a disponibilidade e a integridade contínuas dos equipamentos, reduzindo a probabilidade de falhas inesperadas.",
            "Eliminar a necessidade de controle de acesso físico na sala."
        ],
        "answer": 2,
        "explanations": [
            "Equipamentos bem mantidos ainda podem falhar ou sofrer incidentes lógicos.",
            "Manutenção de hardware não altera licenciamento de software.",
            "Manutenção preventiva preserva a confiabilidade operacional da infraestrutura.",
            "Acesso físico de técnicos de manutenção deve inclusive ser supervisionado."
        ]
    },
    // 153 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Na Cláusula 4.2 da ISO/IEC 27001, por que a organização deve identificar as partes interessadas (como clientes, reguladores, acionistas e fornecedores) e seus requisitos relevantes?",
        "options": [
            "Para assegurar que o SGSI contemple exigências legais, contratuais e expectativas de segurança críticas ao negócio.",
            "Para transferir a auditoria interna aos concorrentes de mercado.",
            "Para conceder acesso administrativo aos servidores internos a todos os clientes.",
            "Para dispensar a elaboração da política de segurança da informação."
        ],
        "answer": 0,
        "explanations": [
            "Compreender requisitos das partes interessadas alinha o SGSI às obrigações externas e internas.",
            "Auditorias internas são conduzidas pela própria organização de forma imparcial.",
            "Identificar partes interessadas não implica conceder privilégios técnicos.",
            "A política continua sendo requisito obrigatório da Cláusula 5."
        ]
    },
    // 154 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "De acordo com a Cláusula 5 da ISO/IEC 27001 (Liderança), qual responsabilidade NÃO pode ser omitida pela Alta Direção na condução do SGSI?",
        "options": [
            "Substituir o auditor externo durante a auditoria de terceira parte.",
            "Executar pessoalmente os chamados de primeiro nível do Help Desk.",
            "Configurar manualmente as regras de roteamento de cada firewall da matriz.",
            "Garantir a disponibilidade dos recursos necessários, comunicar a importância da segurança e assegurar que a política esteja alinhada à direção estratégica."
        ],
        "answer": 3,
        "explanations": [
            "Certificação exige organismo auditor externo independente.",
            "Suporte de nível 1 pertence ao Service Desk.",
            "Configuração técnica de rede é tarefa operacional da equipe de TI.",
            "A liderança é responsável por patrocínio, recursos, alinhamento estratégico e atribuição de papéis."
        ]
    },
    // 155 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Segundo a Cláusula 6.2 da ISO/IEC 27001, os objetivos de segurança da informação estabelecidos pela organização devem ser coerentes com a política e, sempre que praticável:",
        "options": [
            "Mensuráveis, monitorados, comunicados e atualizados conforme apropriado.",
            "Voltados exclusivamente para a redução do custo de energia elétrica.",
            "Definidos sem qualquer prazo ou responsável atribuído.",
            "Mantidos em segredo absoluto dos gerentes de departamento."
        ],
        "answer": 0,
        "explanations": [
            "Objetivos mensuráveis e acompanhados permitem avaliar a eficácia real do SGSI.",
            "Objetivos de segurança focam na proteção da informação e dos riscos.",
            "O planejamento exige definir o que fazer, recursos, responsáveis e prazos.",
            "Objetivos precisam ser comunicados às áreas relevantes para execução."
        ]
    },
    // 156 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Na Cláusula 7.5 da ISO/IEC 27001 (Informação Documentada), qual é a finalidade de controlar o versionamento, a aprovação e a distribuição das políticas e procedimentos do SGSI?",
        "options": [
            "Impedir que qualquer documento do SGSI seja revisado após a certificação.",
            "Garantir que os colaboradores utilizem sempre versões atualizadas e aprovadas, evitando o uso acidental de documentos obsoletos.",
            "Tornar todos os procedimentos internos públicos na internet.",
            "Substituir a necessidade de treinamento de conscientização."
        ],
        "answer": 1,
        "explanations": [
            "Documentos devem ser revisados periodicamente na melhoria contínua.",
            "Controle documental assegura integridade, disponibilidade e uso da versão vigente.",
            "Documentos internos devem ser protegidos contra acesso indevido.",
            "Documentação controlada não substitui capacitação das pessoas."
        ]
    },
    // 157 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Ao tratar uma Não Conformidade identificada em auditoria (Cláusula 10 da ISO/IEC 27001), qual é a diferença entre uma 'correção imediata' e uma 'ação corretiva'?",
        "options": [
            "A correção elimina o sintoma pontual detectado; a ação corretiva investiga e elimina a causa raiz para impedir que o problema volte a ocorrer.",
            "A ação corretiva oculta o erro, enquanto a correção apaga o relatório de auditoria.",
            "A correção aplica-se apenas a hardware, enquanto a ação corretiva aplica-se apenas a contratos.",
            "Ambas são sinônimos exatos e dispensam verificação de eficácia posterior."
        ],
        "answer": 0,
        "explanations": [
            "Tratar a causa raiz previne a reincidência da não conformidade no SGSI.",
            "Não conformidades devem ser registradas e tratadas com transparência.",
            "Ambos os conceitos aplicam-se a qualquer processo ou controle do SGSI.",
            "A eficácia das ações corretivas deve ser verificada após sua implementação."
        ]
    },
    // 158 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "De acordo com a ISO/IEC 27002, como devem ser conduzidas as verificações de antecedentes (screening) dos candidatos antes da contratação?",
        "options": [
            "De forma proporcional aos requisitos do negócio, à classificação das informações a serem acessadas e em total conformidade com a legislação local e ética.",
            "Apenas após o colaborador completar dois anos de acesso aos bancos de dados.",
            "Com exatamente o mesmo nível invasivo para todos os cargos, independentemente das leis trabalhistas.",
            "Somente para funcionários efetivos, dispensando prestadores terceirizados com acesso privilegiado."
        ],
        "answer": 0,
        "explanations": [
            "A verificação pré-emprego deve equilibrar risco do cargo, sensibilidade dos dados e legalidade.",
            "A verificação deve ocorrer antes da concessão de acesso sensível.",
            "Leis locais e privacidade impõem limites obrigatórios ao processo de screening.",
            "Terceiros e temporários com acesso a ativos sensíveis também exigem verificação proporcional."
        ]
    },
    // 159 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Por que a ISO/IEC 27002 recomenda manter contatos estabelecidos com autoridades relevantes e grupos especiais de interesse em segurança (como CERTs/CSIRTs)?",
        "options": [
            "Para substituir a realização da Análise Crítica pela Direção.",
            "Para delegar a operação diária do firewall interno a entidades externas.",
            "Para obter isenção automática em caso de vazamento de dados pessoais.",
            "Para agilizar comunicações em incidentes graves e manter o conhecimento atualizado sobre novas ameaças, vulnerabilidades e boas práticas."
        ],
        "answer": 3,
        "explanations": [
            "A análise crítica pela direção continua sendo obrigação interna.",
            "A operação dos controles internos permanece sob responsabilidade da organização.",
            "Contatos institucionais não isentam a empresa de responsabilidades legais.",
            "Contatos prévios facilitam a resposta a crises e o acompanhamento de inteligência de ameaças."
        ]
    },
    // 160 - GERADA POR IA COM BASE NA EXIN
    {
        "domain": "DOM4",
        "q": "Na conformidade do SGSI (ISO/IEC 27002), por que a organização deve manter atualizada uma lista dos requisitos legais, estatutários, regulatórios e contratuais aplicáveis à segurança da informação?",
        "options": [
            "Para eliminar a necessidade de assinar acordos de confidencialidade (NDA).",
            "Para dispensar a revisão periódica da Declaração de Aplicabilidade.",
            "Para transformar normas ISO voluntárias em leis penais internas.",
            "Para evitar violações jurídicas, multas e descumprimentos contratuais ao garantir que os controles do SGSI atendam a todas as obrigações vigentes."
        ],
        "answer": 3,
        "explanations": [
            "Requisitos contratuais frequentemente reforçam o uso de NDAs.",
            "Mudanças legais podem exigir atualização de controles e da SoA.",
            "Normas ISO mantêm caráter voluntário perante o Estado.",
            "Mapear obrigações externas garante conformidade contínua e reduz riscos legais."
        ]
    },
    // 161 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Um sensor de temperatura do data center grava continuamente leituras numéricas em um arquivo bruto; um painel converte essas leituras em um gráfico de alerta térmico; e o gerente usa esse gráfico junto à sua experiência de manutenção para decidir trocar o compressor. Esses três elementos representam, respectivamente:",
        options: [
            "Informação, dados estruturados e classificação.",
            "Dados, informação e conhecimento.",
            "Metadados, disponibilidade e utilidade.",
            "Dados, conhecimento e gerenciamento da informação."
        ],
        answer: 1,
        explanations: [
            "Leituras isoladas ainda são dados brutos.",
            "Fatos brutos viram informação com contexto e conhecimento com experiência.",
            "Os termos misturam atributos técnicos com estágios informacionais.",
            "O gráfico contextualizado é informação, não conhecimento."
        ]
    },
    // 162 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Um atacante envia um e-mail falso se passando pelo diretor financeiro para autorizar uma transferência. A mensagem chega intacta, sem qualquer alteração durante o transporte na rede, e apenas o destinatário previsto consegue lê-la. Sob o Hexagrama Parkeriano, qual atributo foi primariamente violado?",
        options: [
            "Integridade.",
            "Confidencialidade.",
            "Autenticidade.",
            "Posse ou controle."
        ],
        answer: 2,
        explanations: [
            "O conteúdo não foi modificado em trânsito.",
            "Apenas o destinatário autorizado leu a mensagem.",
            "A falsificação da identidade do remetente compromete a autenticidade.",
            "Não houve perda de custódia física ou lógica de mídia."
        ]
    },
    // 163 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Um documento estratégico recebeu corretamente o nível 'Confidencial' pelo proprietário e traz o rótulo visível no cabeçalho, mas um analista o envia pelo aplicativo de mensagens pessoal sem criptografia. Qual etapa do ciclo de classificação falhou na prática?",
        options: [
            "A classificação inicial do ativo.",
            "A designação (rotulagem) visual.",
            "O cumprimento dos procedimentos de manuseio associados ao rótulo.",
            "A atribuição de propriedade do ativo."
        ],
        answer: 2,
        explanations: [
            "O nível de sensibilidade já havia sido definido.",
            "O rótulo visível estava aplicado ao documento.",
            "Sem seguir as regras de manuseio, a rotulagem não protege o ativo.",
            "O proprietário já estava formalmente designado."
        ]
    },
    // 164 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Durante uma auditoria, descobre-se que um banco de dados de clientes teve a rotina de backup interrompida por erro de script e, paralelamente, continuou classificado como 'Público' mesmo após passar a armazenar números de cartões. A responsabilidade primária por corrigir o backup e por atualizar a classificação pertence, respectivamente, a:",
        options: [
            "Proprietário do Ativo e Custodiante.",
            "Custodiante e Proprietário do Ativo.",
            "Information Security Policy Officer e CISO.",
            "Auditor Interno e Gestor de Incidentes."
        ],
        answer: 1,
        explanations: [
            "Os papéis técnico e de negócio estão invertidos.",
            "O Custodiante executa controles técnicos; o Proprietário define a classificação.",
            "Ambos atuam em diretrizes corporativas, não na gestão diária do ativo.",
            "Auditores verificam conformidade sem operar controles."
        ]
    },
    // 165 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Um ransomware criptografa todos os arquivos de um servidor interno sem exfiltrá-los. A empresa continua com a posse física do servidor ligado na rede e os arquivos permanecem visíveis no diretório, mas completamente inoperantes para o negócio. Além da disponibilidade, qual atributo do Hexagrama Parkeriano foi diretamente atingido?",
        options: [
            "Confidencialidade.",
            "Posse ou controle.",
            "Utilidade.",
            "Não-repúdio."
        ],
        answer: 2,
        explanations: [
            "Não houve leitura ou vazamento dos dados.",
            "A organização manteve a custódia física e lógica dos discos.",
            "Os dados perderam a capacidade prática de serem interpretados e usados.",
            "Não-repúdio refere-se à comprovação de autoria."
        ]
    },
    // 166 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Um ativo de R$ 400.000,00 possui Fator de Exposição de 50% e ARO de 0,5. Um controle anual de R$ 70.000,00 reduz o risco em 60%. Qual conclusão financeira está tecnicamente correta?",
        options: [
            "Viável, pois a SLE de R$ 200.000,00 supera o custo anual do controle.",
            "Viável, pois a ALE atual de R$ 100.000,00 é maior que R$ 70.000,00.",
            "Inviável isoladamente, pois a economia anual gerada (R$ 60.000,00) é menor que o custo anual (R$ 70.000,00).",
            "Inviável, pois o controle elimina totalmente o risco residual."
        ],
        answer: 2,
        explanations: [
            "Não se compara custo anual com a perda isolada (SLE).",
            "É preciso aplicar a eficácia (60%) sobre a ALE antes de comparar.",
            "SLE = 200 mil; ALE = 100 mil; economia de 60% = 60 mil/ano contra custo de 70 mil/ano.",
            "Restam 40% de risco residual (R$ 40.000,00/ano)."
        ]
    },
    // 167 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Um sistema corporativo bloqueia automaticamente a conta do usuário por 30 minutos após cinco tentativas incorretas de senha, registrando o evento no log. Qual classificação descreve melhor, respectivamente, o bloqueio após o ataque iniciar e o aviso na tela de login informando que acessos indevidos são monitorados?",
        options: [
            "Controle corretivo e controle preventivo.",
            "Controle repressivo e controle dissuasivo.",
            "Controle detectivo e controle corretivo.",
            "Controle de transferência e controle compensatório."
        ],
        answer: 1,
        explanations: [
            "Não há restauração pós-dano nem bloqueio prévio no aviso.",
            "O bloqueio limita o incidente em curso (repressivo); o aviso desencoraja a tentativa (dissuasivo).",
            "O bloqueio age ativamente, não apenas gera alerta.",
            "Não há transferência financeira nem substituição de controle."
        ]
    },
    // 168 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Durante um curto-circuito no nobreak, as faíscas queimam o rack principal e o calor derrete os cabos adjacentes. Para conter as chamas, o sistema predial dispara água que danifica um servidor de backup no andar inferior, gerando atraso contratual e multa de cliente. São estritamente Danos Diretos:",
        options: [
            "O rack queimado, os cabos derretidos e o servidor danificado pela água.",
            "Apenas o rack queimado e os cabos derretidos pelo calor.",
            "O servidor danificado pela água e a multa contratual.",
            "Apenas o nobreak onde iniciou o curto-circuito."
        ],
        answer: 1,
        explanations: [
            "Danos causados pela água de combate ao incêndio são indiretos.",
            "Fogo e calor geram danos diretos; água de combate e multas são indiretos.",
            "Ambos são consequências secundárias (danos indiretos).",
            "Todos os ativos atingidos diretamente pelo fogo/calor são danos diretos."
        ]
    },
    // 169 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Uma loja virtual decide parar de armazenar dados de cartão de crédito em seus próprios servidores, passando a redirecionar o checkout para um gateway de pagamento certificado PCI-DSS. Essa decisão combina primariamente quais efeitos na gestão de riscos?",
        options: [
            "Aceitação total do risco com eliminação da responsabilidade legal.",
            "Evitação do risco de armazenamento local combinada à transferência operacional, mantendo a responsabilização pela escolha do fornecedor.",
            "Redução exclusiva via controle corretivo sem alterar o escopo de risco.",
            "Transferência integral da accountability regulatória ao gateway."
        ],
        answer: 1,
        explanations: [
            "A empresa removeu o dado do seu ambiente, não aceitou o risco.",
            "Deixar de armazenar evita o risco local; terceirizar transfere a operação sem zerar a governança.",
            "Não se trata de medida corretiva pós-incidente.",
            "A responsabilização final perante clientes não se transfere integralmente."
        ]
    },
    // 170 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "A BIA de um sistema crítico define MTPD de 4 horas, RTO de 2 horas e RPO de 30 minutos. Os backups ocorrem a cada 20 minutos, mas em um teste de desastre a restauração levou 3 horas. Qual análise do teste está correta?",
        options: [
            "RPO e RTO foram cumpridos, pois 3 horas está abaixo do MTPD.",
            "RPO foi cumprido, o RTO foi violado, mas a parada ainda permaneceu abaixo do MTPD.",
            "Apenas o MTPD foi violado, mantendo o RTO dentro da meta.",
            "Tanto o RPO quanto o MTPD foram violados no exercício."
        ],
        answer: 1,
        explanations: [
            "Levar 3 horas excede o limite de 2 horas do RTO.",
            "Backup de 20 min atende ao RPO (30 min); 3h estoura o RTO (2h), mas fica abaixo do MTPD (4h).",
            "3 horas é inferior ao MTPD de 4 horas.",
            "O RPO de 30 minutos foi respeitado pelo intervalo de 20 minutos."
        ]
    },
    // 171 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Um analista do Help Desk recebe um relato de lentidão incomum em um banco de dados. Como não tem expertise em SQL, passa o caso ao DBA sênior; este confirma um ataque ativo e aciona o diretor de TI para aprovar o desligamento imediato do portal nacional. Ocorreram, nessa ordem:",
        options: [
            "Escalonamento hierárquico seguido de escalonamento funcional.",
            "Escalonamento funcional seguido de escalonamento hierárquico.",
            "Dois escalonamentos funcionais em níveis diferentes.",
            "Tratamento de fraqueza seguido de lições aprendidas."
        ],
        answer: 1,
        explanations: [
            "A ordem entre competência técnica e autoridade decisória está invertida.",
            "Acionar o especialista (DBA) é funcional; acionar o diretor por alçada é hierárquico.",
            "A decisão executiva de parada caracteriza escalonamento hierárquico.",
            "Há um incidente ativo, não uma simples fraqueza ou encerramento."
        ]
    },
    // 172 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Em um órgão de defesa, um gerente de projeto tenta conceder permissão de leitura em um documento 'Secreto' a um analista de sua equipe, mas o sistema bloqueia a ação automaticamente porque a credencial do analista é apenas 'Confidencial'. Esse comportamento caracteriza:",
        options: [
            "Controle de Acesso Discricionário (DAC).",
            "Controle de Acesso Baseado em Papéis (RBAC).",
            "Controle de Acesso Mandatório (MAC).",
            "Controle de Acesso Baseado em Reivindicações (CBAC)."
        ],
        answer: 2,
        explanations: [
            "No DAC, o proprietário do arquivo teria liberdade para compartilhar.",
            "RBAC foca em cargos/funções, não na imposição rígida de rótulos hierárquicos.",
            "No MAC, o sistema impõe rótulos de sigilo sem arbítrio do usuário ou gerente.",
            "CBAC avalia declarações dinâmicas variadas, não níveis rígidos de classificação."
        ]
    },
    // 173 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Um analista cifra um contrato inteiro utilizando apenas a própria chave privada (criptografia assimétrica) e envia o arquivo por e-mail aberto. O que esse procedimento garante efetivamente?",
        options: [
            "Confidencialidade total, pois apenas o destinatário conseguirá abrir.",
            "Autenticidade de origem, mas nenhuma confidencialidade, pois qualquer pessoa com a chave pública do remetente pode decifrá-lo.",
            "Disponibilidade e confidencialidade simultâneas.",
            "Criptografia híbrida com sigilo perfeito."
        ],
        answer: 1,
        explanations: [
            "Qualquer detentor da chave pública consegue abrir o conteúdo.",
            "Usar a chave privada prova a origem, mas não protege o sigilo do texto.",
            "Cifrar não garante disponibilidade nem sigilo nesse formato.",
            "Criptografia híbrida combina chave simétrica de sessão com troca assimétrica."
        ]
    },
    // 174 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Na auditoria física de um data center, constata-se que há uma eclusa (mantrap) na entrada da sala de servidores e um sistema de supressão por gás inerte sem alarme sonoro ou temporizador de evacuação. Qual falha crítica existe nesse ambiente?",
        options: [
            "O gás inerte corrói placas eletrônicas, devendo ser trocado por pó químico.",
            "A ausência de aviso prévio e temporizador coloca em risco a vida humana pela queda brusca de oxigênio.",
            "A eclusa impede o funcionamento do ar-condicionado de precisão.",
            "O mantrap pertence exclusivamente ao anel externo do terreno."
        ],
        answer: 1,
        explanations: [
            "Pó químico é que corrói eletrônicos; gás inerte preserva o hardware.",
            "Gases inertes reduzem o oxigênio, exigindo alarme prévio de evacuação.",
            "Eclusas controlam acesso físico sem prejudicar a climatização.",
            "Eclusas protegem a entrada da Área Segura, não o perímetro externo."
        ]
    },
    // 175 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Uma rotina executa Backup Completo (Full) no domingo, Diferencial na segunda e na terça, e Incremental na quarta e na quinta. Se o servidor falhar na sexta de manhã, quais mídias são necessárias para restaurar até quinta à noite?",
        options: [
            "Full de domingo + Diferencial de terça + Incrementais de quarta e quinta.",
            "Full de domingo + Incremental de quinta apenas.",
            "Full de domingo + Diferenciais de segunda e terça + Incrementais de quarta e quinta.",
            "Apenas o Diferencial de terça e o Incremental de quinta."
        ],
        answer: 0,
        explanations: [
            "O Diferencial de terça acumula segunda e terça; os incrementais seguintes precisam entrar em sequência.",
            "Faltariam as alterações acumuladas até quarta-feira.",
            "O Diferencial de segunda é redundante porque o de terça já o engloba.",
            "Sem o Full de domingo não há base para a restauração."
        ]
    },
    // 176 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Um IPS configurado com regras excessivamente restritivas bloqueia o tráfego legítimo de pedidos de clientes durante a Black Friday, enquanto um IDS na rede interna deixa passar um ataque inédito (Zero-Day) sem gerar alerta. Esses dois erros são, respectivamente:",
        options: [
            "Falso Negativo e Falso Positivo.",
            "Falso Positivo (afetando disponibilidade) e Falso Negativo (comprometendo segurança).",
            "Dois Falsos Negativos em camadas distintas.",
            "Análise de tráfego e preenchimento de tráfego."
        ],
        answer: 1,
        explanations: [
            "Os conceitos de erro de detecção estão invertidos.",
            "Bloquear tráfego legítimo é Falso Positivo; não detectar ataque real é Falso Negativo.",
            "O primeiro caso trata de alarme/bloqueio indevido de tráfego lícito.",
            "Os termos referem-se à observação de metadados de rede."
        ]
    },
    // 177 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Uma startup terceiriza 100% da sua infraestrutura em nuvem e pretende se certificar na ISO/IEC 27001. O diretor propõe excluir na Declaração de Aplicabilidade (SoA) os controles físicos de data center (Anexo A) e também a Auditoria Interna (Cláusula 9.2), alegando que o provedor já é auditado. O que a norma permite?",
        options: [
            "Excluir ambos, desde que justificados formalmente na SoA.",
            "Excluir os controles físicos aplicáveis apenas a data center próprio no Anexo A (com justificativa), mas jamais excluir a Auditoria Interna da Cláusula 9.2.",
            "Excluir apenas a Cláusula 9.2, mantendo todos os controles físicos do Anexo A.",
            "Não excluir nenhum item do Anexo A nem das cláusulas principais."
        ],
        answer: 1,
        explanations: [
            "Cláusulas 4 a 10 são obrigatórias e não admitem exclusão.",
            "Exclusões justificadas na SoA valem apenas para o Anexo A; cláusulas 4–10 são mandatórias.",
            "A regra da norma é exatamente o inverso.",
            "O Anexo A admite exclusões justificadas conforme o escopo."
        ]
    },
    // 178 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Em uma multinacional com estrutura parcialmente centralizada, quatro decisões são tomadas: (1) aprovar a aceitação do risco residual global; (2) traduzir a estratégia corporativa em estratégia de segurança; (3) atualizar o texto formal da política; (4) garantir adesão às leis locais e segurança física em uma filial. Os responsáveis por (1), (2), (3) e (4) são:",
        options: [
            "CISO, Gestão Geral, ISO e LISO.",
            "Gestão Geral, CISO, Information Security Policy Officer e LISO.",
            "Gestão Geral, ISO, CISO e Custodiante.",
            "LISO, CISO, Policy Officer e Auditor Interno."
        ],
        answer: 1,
        explanations: [
            "A aprovação final do risco residual cabe à Gestão Geral, não ao CISO.",
            "Reflete a divisão exata entre direção, estratégia de segurança, redação normativa e filial.",
            "O CISO traduz a estratégia e o Policy Officer mantém o texto da política.",
            "O LISO atua no escopo local, não na aceitação do risco global."
        ]
    },
    // 179 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Uma empresa contrata um fornecedor certificado na ISO/IEC 27001 para hospedar seu ERP e realiza uma visita de verificação contratual nas instalações dele. Como se classificam, respectivamente, a auditoria que concedeu o certificado ao fornecedor e a auditoria feita pela empresa contratante?",
        options: [
            "Auditoria de primeira parte e auditoria de segunda parte.",
            "Auditoria de terceira parte e auditoria de segunda parte.",
            "Auditoria de segunda parte e auditoria de terceira parte.",
            "Auditoria de terceira parte e auditoria de primeira parte."
        ],
        answer: 1,
        explanations: [
            "Certificação oficial nunca é concedida por auditoria interna (1ª parte).",
            "Certificadora independente é 3ª parte; cliente avaliando fornecedor é 2ª parte.",
            "As classificações estão invertidas.",
            "Auditoria feita pelo cliente no fornecedor é de 2ª parte, não interna."
        ]
    },
    // 180 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Para treinar um modelo estatístico externo, uma empresa substitui o CPF e o nome dos clientes por códigos aleatórios, mantendo em um cofre interno a tabela que permite reverter os códigos caso precise contatar o cliente. Sob o GDPR/LGPD, essa técnica é:",
        options: [
            "Anonimização, retirando definitivamente os dados do escopo da lei.",
            "Pseudonimização, reduzindo riscos mas mantendo os dados dentro do escopo legal de proteção.",
            "Sanitização criptográfica definitiva equivalente ao Degaussing.",
            "Transferência integral de responsabilidade para o operador externo."
        ],
        answer: 1,
        explanations: [
            "Anonimização exige irreversibilidade definitiva.",
            "Havendo informação adicional que permita reidentificação, trata-se de pseudonimização.",
            "Degaussing destrói dados em mídias magnéticas, não descaracteriza registros.",
            "O controlador mantém a responsabilidade legal sobre os dados."
        ]
    },
  // 181 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Uma empresa publica sua tabela oficial de preços e seus dados bancários para pagamento em seu website aberto ao público. Por que essas informações ainda exigem controles rigorosos de segurança mesmo sendo classificadas como públicas?",
        options: [
            "Porque precisam de criptografia de disco para impedir a leitura por concorrentes.",
            "Porque a alteração não autorizada desses dados compromete a integridade, gerando fraudes e danos à reputação.",
            "Porque toda informação em servidor web deve ser reclassificada como confidencial.",
            "Porque dados públicos dispensam integridade, mas exigem não-repúdio do visitante."
        ],
        answer: 1,
        explanations: [
            "Informações públicas não exigem sigilo de leitura.",
            "Dados públicos ainda precisam de integridade para evitar manipulação maliciosa.",
            "Conteúdo aberto ao público mantém classificação pública.",
            "A principal exigência nesse cenário é a integridade da informação."
        ]
    },
    // 182 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Ao estruturar a governança de dados, um consultor mapeia o trajeto que os pedidos percorrem entre vendas, faturamento e logística; em seguida, define como explorar esses dados para gerar vantagem competitiva. Essas duas atividades correspondem, respectivamente, a:",
        options: [
            "Gerenciamento da informação e classificação da informação.",
            "Análise da informação e gerenciamento da informação.",
            "Classificação da informação e designação de ativos.",
            "Análise de impacto no negócio e análise da informação."
        ],
        answer: 1,
        explanations: [
            "Mapear fluxos não é função primária do gerenciamento.",
            "Análise entende o fluxo; gerenciamento identifica e aproveita o valor.",
            "Classificação e designação tratam de sensibilidade e rotulagem.",
            "BIA foca em criticidade e recuperação de processos."
        ]
    },
    // 183 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Para contratar uma apólice de seguro para seu centro de processamento de dados, uma organização precisa estimar o valor de seus arquivos. Qual fator NÃO é determinante para definir o valor desses dados para o negócio?",
        options: [
            "O custo de reconstrução ou recriação dos registros perdidos.",
            "O impacto comercial ou legal caso sejam divulgados indevidamente.",
            "O conteúdo bruto analisado isoladamente, sem considerar seu contexto ou uso.",
            "A dependência dos processos operacionais críticos em relação a esses arquivos."
        ],
        answer: 2,
        explanations: [
            "Custo de reposição compõe diretamente a valoração.",
            "Impacto de vazamento define a criticidade do ativo.",
            "Dados isolados sem contexto de negócio não expressam valor real.",
            "Dependência operacional mede o impacto de indisponibilidade."
        ]
    },
    // 184 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Um relatório trimestral de resultados foi protegido como 'Altamente Confidencial' antes da publicação oficial na bolsa de valores. Após a divulgação pública obrigatória, manter o mesmo rigor máximo de restrição de acesso sobre esse arquivo:",
        options: [
            "É obrigatório, pois a classificação inicial nunca pode ser alterada.",
            "Gera custos e restrições desproporcionais, devendo o proprietário reavaliar a classificação conforme a mudança de valor no tempo.",
            "Deve ser revertido automaticamente pelo administrador do servidor sem aprovação.",
            "Viola a confidencialidade exigida pela norma ISO/IEC 27001."
        ],
        answer: 1,
        explanations: [
            "A classificação acompanha mudanças no ciclo de vida do ativo.",
            "O valor varia com o tempo e exige revisão pelo proprietário.",
            "Apenas o proprietário do ativo pode alterar sua classificação.",
            "Manter proteção excessiva afeta custo-benefício, não a confidencialidade."
        ]
    },
    // 185 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Uma organização possui controles avançados de firewall e criptografia em todos os servidores, mas descarta rascunhos impressos de contratos estratégicos no lixo comum sem trituração. Essa lacuna evidencia que a empresa:",
        options: [
            "Focou apenas na Segurança de TI, negligenciando o escopo amplo da Segurança da Informação.",
            "Cumpriu integralmente a ISO/IEC 27001, pois papéis não são ativos de informação.",
            "Aplicou corretamente a desmagnetização, faltando apenas o controle lógico.",
            "Protegeu a posse física, comprometendo apenas a disponibilidade."
        ],
        answer: 0,
        explanations: [
            "Segurança da Informação abrange dados em qualquer meio, inclusive papel.",
            "Documentos físicos integram o inventário de ativos de informação.",
            "Desmagnetização aplica-se somente a mídias magnéticas.",
            "Descarte inadequado expõe o conteúdo, quebrando a confidencialidade."
        ]
    },
    // 186 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Um servidor de comércio eletrônico avaliado em R$ 300.000,00 sofre uma ameaça com Fator de Exposição de 20% e ARO igual a 2 (duas ocorrências por ano). Uma salvaguarda que custa R$ 90.000,00 anuais reduz o risco em 80%. Qual é o veredito financeiro correto?",
        options: [
            "Inviável, pois a SLE de R$ 60.000,00 é menor que o custo anual de R$ 90.000,00.",
            "Viável, pois a ALE atual é de R$ 120.000,00 e a economia anual (R$ 96.000,00) supera o custo anual (R$ 90.000,00).",
            "Inviável, pois restam R$ 24.000,00 de risco residual anual.",
            "Viável apenas porque o valor do ativo (R$ 300.000,00) é maior que R$ 90.000,00."
        ],
        answer: 1,
        explanations: [
            "Não se compara custo anual com SLE isolada.",
            "SLE = 60k; ALE = 120k; economia de 80% = 96k/ano > 90k/ano.",
            "Existência de risco residual não inviabiliza controle com saldo positivo.",
            "A decisão baseia-se na economia anual sobre a ALE, não no valor bruto do ativo."
        ]
    },
    // 187 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Duas empresas de porte semelhante firmam um Acordo Recíproco (Reciprocal Agreement) para ceder espaço e recursos computacionais uma à outra em caso de desastre. Qual é a principal limitação prática dessa estratégia de continuidade?",
        options: [
            "Custo mensal superior ao de um Hot Site síncrono dedicado.",
            "Risco de incompatibilidade técnica ao longo do tempo e indisponibilidade de capacidade caso ambas sofram um desastre regional simultâneo.",
            "Proibição expressa pela norma ISO/IEC 27001.",
            "Dispensa automática da realização de backups externos."
        ],
        answer: 1,
        explanations: [
            "Acordos recíprocos são opções de baixo custo.",
            "Mudanças de ambiente e crises regionais compartilhadas comprometem a eficácia.",
            "A norma permite acordos de continuidade se adequados ao risco.",
            "Backups offsite continuam obrigatórios."
        ]
    },
    // 188 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Durante um incidente que paralisou o sistema de faturamento, a equipe aplica uma solução de contorno (workaround) para restabelecer as vendas em 20 minutos, antes mesmo de descobrir a falha estrutural no banco de dados. Qual é o papel correto do workaround?",
        options: [
            "Substituir definitivamente a investigação da causa raiz.",
            "Restaurar temporariamente a operação e reduzir o impacto no negócio enquanto a causa raiz é investigada e corrigida.",
            "Eliminar a necessidade de registrar o incidente no Help Desk.",
            "Transformar o incidente em uma fraqueza de segurança."
        ],
        answer: 1,
        explanations: [
            "A causa raiz ainda precisa ser eliminada para evitar recorrência.",
            "Workarounds priorizam a retomada rápida do serviço durante a crise.",
            "Todo incidente deve ser formalmente registrado.",
            "O incidente já ocorreu e continua classificado como tal."
        ]
    },
    // 189 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Na entrada de um prédio corporativo, a segurança combina câmeras de CFTV visíveis com placas de monitoramento 24h e catracas biométricas com bloqueio físico. Como atuam, respectivamente, o aviso visível de câmeras e a catraca biométrica?",
        options: [
            "Controle corretivo e controle detectivo.",
            "Controle dissuasivo (e detectivo pelo registro) e controle preventivo.",
            "Controle repressivo e controle compensatório.",
            "Controle preventivo e controle corretivo."
        ],
        answer: 1,
        explanations: [
            "Nenhum dos dois restaura danos pós-incidente.",
            "Placas/câmeras desencorajam e registram; catracas bloqueiam previamente o acesso.",
            "Não atuam contendo dano em curso nem substituindo outro controle.",
            "A catraca previne a entrada, não corrige danos."
        ]
    },
    // 190 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Ao estabelecer a governança de riscos, o conselho define que a empresa aceita exposição moderada em projetos de inovação, admitindo uma variação máxima de 10% acima desse limite antes de exigir intervenção imediata. Esses dois parâmetros correspondem, respectivamente, a:",
        options: [
            "Risco inerente e risco secundário.",
            "Apetite a risco e tolerância a risco.",
            "SLE e ARO.",
            "RTO e RPO."
        ],
        answer: 1,
        explanations: [
            "Risco inerente e secundário descrevem estados de exposição, não limites de decisão.",
            "Apetite define o nível geral aceito; tolerância fixa a margem máxima de desvio.",
            "SLE e ARO são variáveis financeiras/estatísticas de perda.",
            "RTO e RPO são metas de tempo e perda de dados na continuidade."
        ]
    },
    // 191 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Após uma falha no data center principal, o ambiente secundário assumiu a operação automaticamente (failover). Dias depois, com a sede reparada, a equipe inicia o retorno dos sistemas ao site primário (failback). Por que o failback exige planejamento rigoroso?",
        options: [
            "Porque o retorno mal coordenado ou sem sincronização prévia pode causar nova indisponibilidade ou perda de transações geradas durante a contingência.",
            "Porque o failback é executado exclusivamente por seguradoras externas.",
            "Porque o site primário perde permanentemente a validade dos certificados digitais.",
            "Porque a ISO/IEC 27001 proíbe retornar ao site original após um failover."
        ],
        answer: 0,
        explanations: [
            "Voltar sem sincronizar dados e validar controles introduz riscos de perda e parada.",
            "A operação de retorno cabe à equipe técnica da organização.",
            "Certificados permanecem válidos salvo comprometimento ou expiração.",
            "Retornar à operação normal faz parte do ciclo completo de recuperação."
        ]
    },
    // 192 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Ao comparar dois leitores biométricos para a Área Segura, o Modelo X apresenta Taxa de Erro Cruzado (CER/EER) de 0,5%, enquanto o Modelo Y apresenta CER de 2,0%. Sob o critério de precisão biométrica, qual modelo é tecnicamente superior?",
        options: [
            "O Modelo Y, pois uma CER mais alta indica maior flexibilidade de leitura.",
            "O Modelo X, pois quanto menor o ponto onde FAR e FRR se igualam, maior é a precisão geral do equipamento.",
            "Ambos são equivalentes, pois a CER mede apenas a velocidade de autenticação.",
            "O Modelo Y, pois elimina completamente a ocorrência de Falsa Aceitação."
        ],
        answer: 1,
        explanations: [
            "CER elevada indica maior taxa conjunta de erros.",
            "Menor CER significa equilíbrio mais preciso com menos falsas aceitações e rejeições.",
            "CER avalia precisão de reconhecimento, não latência.",
            "Nenhum sistema biométrico zera matematicamente a FAR em todas as condições."
        ]
    },
    // 193 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Por que a boa prática de armazenamento seguro de credenciais recomenda combinar um valor aleatório único por usuário (Salt) antes de aplicar a função Hash sobre a senha?",
        options: [
            "Para permitir que o administrador recupere a senha original do usuário caso ele a esqueça.",
            "Para impedir que senhas idênticas gerem o mesmo hash e neutralizar ataques baseados em tabelas pré-calculadas (Rainbow Tables).",
            "Para substituir a criptografia TLS durante o envio da senha pela rede.",
            "Para dispensar a obrigatoriedade de senhas complexas ou MFA."
        ],
        answer: 1,
        explanations: [
            "Funções hash continuam sendo unidirecionais e irreversíveis.",
            "O salt torna cada hash único, inviabilizando consultas em tabelas pré-computadas.",
            "Salt protege dados armazenados, não o tráfego em trânsito.",
            "Boas práticas de senha e MFA continuam necessárias."
        ]
    },
    // 194 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Em uma Infraestrutura de Chave Pública (ICP), qual é a principal vantagem operacional de utilizar o protocolo OCSP em comparação ao download tradicional da Lista de Revogação de Certificados (CRL)?",
        options: [
            "Permite consultar o status de revogação de um certificado específico em tempo real, evitando baixar listas extensas e potencialmente defasadas.",
            "Dispensa a existência de uma Autoridade Certificadora (CA).",
            "Criptografa automaticamente os arquivos locais do navegador.",
            "Renova a chave privada do servidor sem intervenção administrativa."
        ],
        answer: 0,
        explanations: [
            "OCSP oferece validação pontual e atualizada em tempo real.",
            "O OCSP consulta informações mantidas pela CA.",
            "OCSP verifica validade de certificados, não cifra arquivos locais.",
            "Renovação de chaves exige procedimento próprio de emissão."
        ]
    },
    // 195 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Uma pequena empresa com orçamento limitado não consegue manter quatro servidores físicos distintos para o modelo DTAP (Desenvolvimento, Teste, Aceitação e Produção). Segundo a literatura oficial da EXIN, qual concessão arquitetônica é aceitável?",
        options: [
            "Unificar todos os quatro ambientes em um único servidor para reduzir custos.",
            "Combinar Desenvolvimento, Teste e Aceitação, mantendo o ambiente de Produção estritamente separado e usando dados fictícios nos testes.",
            "Unificar Desenvolvimento e Produção, deixando apenas o ambiente de Teste isolado.",
            "Manter a Produção combinada com Aceitação utilizando cópia real dos dados de clientes."
        ],
        answer: 1,
        explanations: [
            "Misturar desenvolvimento e produção expõe o negócio a falhas graves.",
            "A literatura admite agrupar D, T e A em empresas menores, preservando o isolamento da Produção.",
            "Desenvolvedores não devem alterar código diretamente na Produção.",
            "Dados reais de produção não devem ser expostos em testes."
        ]
    },
    // 196 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Na engenharia ambiental de uma sala de servidores, por que o controle de umidade relativa do ar precisa ser mantido dentro de uma faixa equilibrada, evitando tanto o ar excessivamente seco quanto o excessivamente úmido?",
        options: [
            "Ar seco demais favorece descargas eletrostáticas que queimam circuitos; ar úmido demais provoca condensação e corrosão nos componentes.",
            "Ar seco demais impede o funcionamento de sensores PIR; ar úmido demais bloqueia o sinal de VPN.",
            "Ambos os extremos afetam apenas o conforto térmico dos operadores.",
            "A umidade controla apenas a validade das fitas de backup armazenadas sobre os racks."
        ],
        answer: 0,
        explanations: [
            "Baixa umidade gera estática; alta umidade gera condensação e oxidação.",
            "Umidade ambiental não interfere em túneis lógicos VPN.",
            "A prioridade do controle ambiental é a preservação do hardware crítico.",
            "Fitas de backup não devem ficar armazenadas na sala dos servidores."
        ]
    },
    // 197 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Uma empresa varejista decide criar um perfil comportamental automatizado de clientes envolvendo dados pessoais sensíveis em larga escala e contrata uma provedora de nuvem para hospedar o processamento. Sob o GDPR/LGPD, quem atua como Controlador e qual avaliação prévia é exigida antes do início do projeto?",
        options: [
            "A provedora de nuvem é o Controlador; exige-se uma Declaração de Aplicabilidade.",
            "A empresa varejista é o Controlador (e a nuvem, o Operador); exige-se uma Avaliação de Impacto à Proteção de Dados (DPIA/RIPD).",
            "Ambas são Operadoras; exige-se apenas um Acordo de Não Divulgação (NDA).",
            "A autoridade fiscalizadora é o Controlador; exige-se uma auditoria de terceira parte."
        ],
        answer: 1,
        explanations: [
            "Quem decide finalidade e meios do tratamento é o Controlador.",
            "A varejista define o tratamento e deve avaliar riscos à privacidade via DPIA.",
            "Sempre existe um Controlador responsável pelas decisões de tratamento.",
            "A autoridade fiscaliza o cumprimento da lei, não controla os dados."
        ]
    },
    // 198 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Na documentação de segurança corporativa, um documento fixa o nível mínimo obrigatório de proteção para qualquer servidor da empresa, outro especifica que toda criptografia de disco deve usar AES-256 e um terceiro sugere boas práticas opcionais para senhas memorizáveis. Esses três documentos são, respectivamente:",
        options: [
            "Diretriz, Procedimento e Política.",
            "Linha de Base (Baseline), Padrão (Standard) e Diretriz (Guideline).",
            "Política, Plano de Segurança e Procedimento.",
            "Padrão, Linha de Base e Código de Conduta."
        ],
        answer: 1,
        explanations: [
            "Diretriz é opcional e não fixa mínimo obrigatório.",
            "Baseline define o piso mínimo; Standard exige especificação técnica; Guideline orienta.",
            "Política e Plano atuam em camadas estratégicas e de projeto.",
            "A ordem entre Baseline e Standard foi invertida."
        ]
    },
    // 199 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Ao terceirizar o desenvolvimento de um software estratégico para uma fábrica externa, quais cuidados de governança previstos nos capítulos 14 e 15 da literatura oficial protegem a organização contratante?",
        options: [
            "Deixar a propriedade intelectual do código exclusivamente com o fornecedor e dispensar supervisão durante o projeto.",
            "Supervisionar o desenvolvimento, garantir contratualmente a propriedade intelectual do código-fonte quando possível e poder auditar a segurança do desenvolvedor.",
            "Permitir que o desenvolvedor teste o sistema usando a base real de produção do cliente.",
            "Substituir o contrato por um acordo verbal baseado na certificação ISO 9001."
        ],
        answer: 1,
        explanations: [
            "Ausência de controle e direitos gera dependência e risco jurídico.",
            "Supervisão, direitos sobre o código e verificação/auditoria mitigam riscos de terceirização.",
            "Dados reais não devem ser cedidos para ambientes de teste.",
            "Requisitos de segurança precisam ser formalizados em contrato."
        ]
    },
    // 200 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "No meio da vigência de um contrato de gestão de TI, o fornecedor principal migra parte das operações para uma nova ferramenta em nuvem e contrata um subcontratado desconhecido pela empresa cliente. De acordo com a ISO/IEC 27002 (Seção 15.2), qual conduta é exigida?",
        options: [
            "Aceitar tacitamente a mudança, pois a gestão interna de ferramentas cabe apenas ao fornecedor.",
            "Reavaliar os riscos introduzidos, atualizar o SLA e assegurar cláusula em que o fornecedor principal responda pelo cumprimento da política de segurança pelos subcontratados.",
            "Transferir a responsabilidade legal integral pelo incidente ao subcontratado desconhecido.",
            "Nomear um funcionário da empresa cliente como CISO dentro do subcontratado."
        ],
        answer: 1,
        explanations: [
            "Alterações tecnológicas e novos terceiros impactam o perfil de risco acordado.",
            "Mudanças relevantes exigem nova análise de risco, revisão de SLA e responsabilização na cadeia.",
            "A contratante mantém a responsabilidade final perante clientes e reguladores.",
            "O cliente não nomeia cargos na estrutura interna de fornecedores."
        ]
    },
    // 221 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Um sistema de estoque continua online e protegido contra invasões, mas uma falha de sincronização faz com que ele exiba o saldo da semana passada como se fosse o saldo atual, levando o setor comercial a vender itens esgotados. Qual pilar da Tríade CIA foi primariamente comprometido?",
        options: [
            "Confidencialidade.",
            "Integridade.",
            "Disponibilidade.",
            "Posse ou controle."
        ],
        answer: 1,
        explanations: [
            "Não houve divulgação indevida dos dados.",
            "Dados desatualizados apresentados como atuais violam a exatidão (integridade).",
            "O sistema permaneceu acessível aos usuários.",
            "A custódia do banco de dados não foi perdida."
        ]
    },
    // 222 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Um analista extrai um parágrafo de um relatório classificado como 'Confidencial' e o cola dentro de uma apresentação marcada como 'Uso Interno' para enviar a outros departamentos. Qual regra de classificação deve ser aplicada a essa apresentação?",
        options: [
            "Mantê-la como 'Uso Interno', pois a maior parte do texto é interna.",
            "Rebaixá-la para 'Público' após remover o logotipo da empresa.",
            "Dispensar classificação por se tratar de um documento derivado.",
            "Elevá-la ao nível 'Confidencial', herdando a classificação do conteúdo mais sensível incorporado."
        ],
        answer: 3,
        explanations: [
            "O trecho sigiloso continuaria exposto sob regras insuficientes.",
            "Remover identidade visual não elimina a sensibilidade do conteúdo.",
            "Cópias e extratos também exigem classificação e rotulagem.",
            "Documentos derivados assumem o nível do componente mais restrito."
        ]
    },
    // 223 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Em um portal de compras corporativas, um gerente aprova um pedido usando sua chave privada em uma assinatura digital válida e, semanas depois, alega que outra pessoa realizou a operação. Qual propriedade de segurança impede que ele negue validamente a autoria da aprovação?",
        options: [
            "Disponibilidade.",
            "Utilidade.",
            "Não-repúdio (irretratabilidade).",
            "Posse física."
        ],
        answer: 2,
        explanations: [
            "Disponibilidade garante acesso contínuo ao portal.",
            "Utilidade refere-se ao formato interpretável do registro.",
            "Não-repúdio comprova a autoria e impede negação posterior.",
            "Posse física trata da detenção material de mídias."
        ]
    },
    // 224 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Na gestão de ativos de informação, qual é a distinção correta entre o papel do 'Proprietário do Ativo' e o do 'Usuário Final'?",
        options: [
            "O Usuário Final define a classificação; o Proprietário apenas consulta os dados.",
            "O Proprietário define classificação e requisitos de acesso; o Usuário Final segue as regras de manuseio ao utilizar o ativo.",
            "Ambos compartilham a autoridade para alterar rótulos de sigilo.",
            "O Usuário Final responde pelas auditorias externas no lugar do Proprietário."
        ],
        answer: 1,
        explanations: [
            "Usuários finais não têm autoridade para classificar ativos corporativos.",
            "Separa corretamente a governança do ativo do seu uso cotidiano.",
            "Somente o proprietário pode revisar ou alterar a classificação.",
            "A responsabilização pelo ativo permanece com o proprietário."
        ]
    },
    // 225 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM1",
        q: "Uma empresa mantém notas fiscais eletrônicas por cinco anos por obrigação tributária e, após esse prazo, elimina os arquivos com sanitização segura. Esse procedimento equilibra corretamente quais exigências do ciclo de vida da informação?",
        options: [
            "Retenção legal obrigatória e descarte seguro para evitar exposição residual.",
            "Anonimização imediata na coleta e criptografia assimétrica.",
            "Disponibilidade contínua e eliminação da classificação.",
            "Segregação de ambientes e controle de acesso discricionário."
        ],
        answer: 0,
        explanations: [
            "Atende ao prazo legal e reduz riscos de guarda desnecessária.",
            "Notas fiscais exigem identificação legal durante o prazo fiscal.",
            "Retenção controlada não elimina a classificação dos documentos.",
            "Não se trata de ambientes DTAP nem de modelo DAC."
        ]
    },
    // 226 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Um ativo de R$ 800.000,00 está exposto a uma ameaça com Fator de Exposição de 25% e ARO de 0,5. Um controle anual de R$ 75.000,00 reduz o risco em 70%. Qual avaliação de custo-benefício está correta?",
        options: [
            "Viável, pois a SLE de R$ 200.000,00 supera o custo do controle.",
            "Viável, pois a ALE atual de R$ 100.000,00 é superior a R$ 75.000,00.",
            "Inviável isoladamente, pois a economia anual (R$ 70.000,00) é menor que o custo anual (R$ 75.000,00).",
            "Inviável, pois o controle não altera a SLE."
        ],
        answer: 2,
        explanations: [
            "Não se compara custo anual diretamente com a SLE.",
            "É necessário aplicar a eficácia de 70% sobre a ALE.",
            "SLE = 200k; ALE = 100k; economia de 70% = 70k/ano, inferior ao custo de 75k/ano.",
            "O critério financeiro compara economia anual sobre a ALE com o custo."
        ]
    },
    // 227 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Antes de instalar controles, um servidor apresenta risco alto (Nível A). Após aplicar MFA e firewall, o risco cai para nível baixo aceito pela diretoria (Nível B). Contudo, a complexidade do novo token faz usuários compartilharem sessões abertas (Nível C). Os níveis A, B e C representam, respectivamente:",
        options: [
            "Risco residual, risco inerente e risco secundário.",
            "Risco secundário, risco aceito e risco transferido.",
            "Vulnerabilidade, impacto e ameaça.",
            "Risco inerente, risco residual e risco secundário."
        ],
        answer: 3,
        explanations: [
            "A ordem entre inerente e residual está invertida.",
            "Não há transferência de risco nesse cenário.",
            "Os três níveis descrevem estados do risco, não seus componentes.",
            "Antes dos controles = inerente; após controles = residual; efeito colateral = secundário."
        ]
    },
    // 228 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Em um incidente de ransomware, a organização: (1) utiliza filtro de e-mail para barrar anexos maliciosos; (2) gera alerta no SIEM ao notar criptografia em massa; (3) isola imediatamente a estação da rede; e (4) restaura os arquivos via backup offsite. Essas ações exemplificam, respectivamente, controles:",
        options: [
            "Preventivo, detectivo, repressivo e corretivo.",
            "Dissuasivo, preventivo, corretivo e repressivo.",
            "Preventivo, repressivo, detectivo e compensatório.",
            "Detectivo, preventivo, corretivo e de transferência."
        ],
        answer: 0,
        explanations: [
            "Barrar = preventivo; alertar = detectivo; isolar = repressivo; restaurar = corretivo.",
            "Filtro técnico previne e alerta detecta, sem caráter apenas dissuasivo.",
            "Isolar limita o dano em curso (repressivo), não detecta.",
            "Restaurar backup é ação corretiva, não transferência."
        ]
    },
    // 229 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Após um desastre predial, o plano que orienta a equipe de negócios a realocar atendentes e manter o faturamento operando em filiais e o plano que guia a TI na reconstrução dos servidores e restauração dos bancos de dados são, respectivamente:",
        options: [
            "DRP e BIA.",
            "BCP e DRP.",
            "BIA e SLA.",
            "DRP e BCP."
        ],
        answer: 1,
        explanations: [
            "A BIA é análise prévia de impacto, não plano operacional de restauração.",
            "BCP mantém o negócio funcionando; DRP foca na recuperação técnica de TI.",
            "SLA rege contratos com fornecedores.",
            "Os escopos de negócio e TI foram invertidos."
        ]
    },
    // 230 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Qual característica permite diferenciar com precisão um Vírus clássico de um Worm em uma investigação de incidente?",
        options: [
            "O Worm depende de e-mails com anexo executável; o Vírus propaga-se sem intervenção humana.",
            "O Vírus atua apenas em smartphones; o Worm atua apenas em servidores Linux.",
            "O Vírus exige um arquivo hospedeiro e ação do usuário para se propagar; o Worm replica-se autonomamente pela rede explorando vulnerabilidades.",
            "Ambos se disfarçam de aplicativos úteis sem realizar autorreplicação."
        ],
        answer: 2,
        explanations: [
            "As características de propagação foram invertidas.",
            "Ambos podem afetar diferentes plataformas.",
            "Define corretamente a dependência de hospedeiro versus propagação autônoma.",
            "Disfarçar-se sem se replicar caracteriza o Trojan."
        ]
    },
    // 231 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM2",
        q: "Um invasor acompanha de perto um funcionário carregando caixas na portaria para passar pela porta eletrônica antes que ela trave e, já no escritório, observa por cima do ombro a senha digitada por outro colaborador. Essas duas técnicas de engenharia social são, respectivamente:",
        options: [
            "Baiting e Vishing.",
            "Tailgating e Shoulder Surfing.",
            "Dumpster Diving e Smishing.",
            "Quid pro quo e Phishing."
        ],
        answer: 1,
        explanations: [
            "Baiting usa iscas e Vishing ocorre por telefone.",
            "Pegar carona na porta é Tailgating; observar a digitação é Shoulder Surfing.",
            "Dumpster Diving vasculha lixo e Smishing usa SMS.",
            "Ambos envolvem engano remoto ou oferta de favor."
        ]
    },
    // 232 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Para distribuir um instalador de software publicamente e permitir que qualquer usuário verifique se o arquivo baixado não foi adulterado, sem precisar ocultar o conteúdo do instalador, qual mecanismo criptográfico é mais adequado?",
        options: [
            "Criptografia simétrica com chave secreta única.",
            "Preenchimento de tráfego (Traffic Padding).",
            "Esteganografia em arquivo de imagem.",
            "Função Hash (resumo criptográfico) publicada em canal confiável."
        ],
        answer: 3,
        explanations: [
            "Criptografia simétrica foca em confidencialidade e exige compartilhar chave secreta.",
            "Traffic Padding mascara padrões de tráfego em rede.",
            "Esteganografia oculta a existência de uma mensagem.",
            "Hashes verificam integridade de forma rápida sem cifrar o conteúdo."
        ]
    },
    // 233 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Na defesa física em profundidade, posicionar cercas iluminadas com cancelas e instalar uma eclusa (mantrap) com biometria na entrada do data center correspondem, respectivamente, a medidas aplicadas em quais anéis de proteção?",
        options: [
            "Prédio e Espaço de Trabalho.",
            "Anel Externo e Área Segura.",
            "Área Intermediária e Área Segura.",
            "Anel Externo e Prédio."
        ],
        answer: 1,
        explanations: [
            "Cercas e cancelas ficam antes da estrutura do prédio.",
            "Perímetro do terreno = Anel Externo; entrada do data center = Área Segura.",
            "Não existe 'Área Intermediária' nos 4 anéis da EXIN.",
            "Eclusas biométricas de data center pertencem à Área Segura."
        ]
    },
    // 234 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Em um sistema financeiro, o analista recebe acesso apenas às telas de lançamento de faturas (sem acesso à folha de pagamento), não podendo aprovar os próprios lançamentos, e suas permissões são revalidadas a cada seis meses pelo gestor. Estão aplicados, respectivamente:",
        options: [
            "Menor privilégio, segregação de funções e revisão periódica de acessos.",
            "DAC, autenticação multifator e SSO.",
            "Privilege creep, MAC e accounting.",
            "Need-to-know, CBAC e controle corretivo."
        ],
        answer: 0,
        explanations: [
            "Acesso mínimo, divisão de aprovação e revalidação semestral correspondem aos três controles.",
            "Não descreve compartilhamento livre nem login único.",
            "Privilege creep é uma falha, não um controle aplicado.",
            "Não há referência a reivindicações dinâmicas (CBAC) nem reparo pós-dano."
        ]
    },
    // 235 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Qual combinação associa corretamente cada ferramenta de segurança técnica à sua função primária na arquitetura corporativa?",
        options: [
            "WAF bloqueia saída de arquivos por USB; DLP filtra ataques SQL Injection em HTTP.",
            "NAT substitui o firewall de aplicação; SIEM bloqueia ataques em linha como um IPS.",
            "WAF filtra ataques na camada de aplicação web (como SQL Injection e XSS); DLP monitora e bloqueia a saída não autorizada de dados sensíveis.",
            "DLP realiza tradução de endereços IP; WAF sincroniza relógios via NTP."
        ],
        answer: 2,
        explanations: [
            "As funções de WAF e DLP foram invertidas.",
            "NAT apenas traduz IPs e SIEM correlaciona logs sem substituir IPS.",
            "Associa corretamente proteção web (WAF) e prevenção de vazamento (DLP).",
            "Tradução de IP é NAT e sincronização de tempo é NTP."
        ]
    },
    // 236 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM3",
        q: "Uma organização executa rigorosamente a rotação de mídias Avô-Pai-Filho (GFS) enviando cópias para um cofre externo, mas nunca realizou testes práticos de restauração. Qual risco permanece sem mitigação?",
        options: [
            "As mídias podem estar corrompidas ou o procedimento pode falhar na crise, inviabilizando o cumprimento do RTO.",
            "Os dados em produção perdem automaticamente a criptografia.",
            "A falta de teste invalida o protocolo NTP dos servidores.",
            "O backup offsite deixa de proteger contra incêndio físico no prédio."
        ],
        answer: 0,
        explanations: [
            "Backup não testado não garante integridade nem recuperação dentro do tempo esperado.",
            "Testes de restauração não alteram a cifragem do ambiente ativo.",
            "NTP opera de forma independente da rotina de backup.",
            "O isolamento geográfico continua protegendo contra incêndio local."
        ]
    },
    // 237 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Ao revisar a Declaração de Aplicabilidade (SoA) de um SGSI em certificação ISO/IEC 27001, qual informação é obrigatória para cada controle listado no Anexo A?",
        options: [
            "Apenas os controles implementados, omitindo os excluídos para simplificar o documento.",
            "O valor financeiro exato de compra de cada licença de software utilizada.",
            "A lista nominal de senhas dos administradores responsáveis por cada controle.",
            "A indicação de inclusão ou exclusão, a justificativa correspondente e o status de implementação dos controles incluídos."
        ],
        answer: 3,
        explanations: [
            "Controles excluídos também precisam constar com justificativa formal.",
            "Orçamentos detalhados não são requisito obrigatório da SoA.",
            "Credenciais jamais constam em documentação de governança.",
            "A SoA documenta seleção, justificativa e estado de implementação."
        ]
    },
    // 238 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "No ciclo PDCA da ISO/IEC 27001, em qual fase a organização executa o monitoramento e medição de desempenho, a auditoria interna e a análise crítica pela direção?",
        options: [
            "Plan (Planejar).",
            "Do (Fazer).",
            "Check (Verificar).",
            "Act (Agir)."
        ],
        answer: 2,
        explanations: [
            "Plan trata de escopo, política, riscos e SoA.",
            "Do trata da operação e execução do plano de tratamento.",
            "Check concentra avaliação de desempenho, auditoria interna e análise crítica.",
            "Act concentra ações corretivas e melhoria contínua."
        ]
    },
    // 239 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Uma organização avalia dois certificados independentes apresentados por um fornecedor de TI: ISO/IEC 27001 e ISO 9001. O que cada certificação atesta, respectivamente?",
        options: [
            "Qualidade de processos e segurança da informação.",
            "Segurança da informação (SGSI) e sistema de gestão da qualidade.",
            "Conformidade obrigatória com o GDPR e continuidade de negócios.",
            "Auditoria financeira SOX e segurança de cartões PCI-DSS."
        ],
        answer: 1,
        explanations: [
            "Os escopos das duas normas foram invertidos.",
            "ISO 27001 certifica o SGSI; ISO 9001 certifica gestão da qualidade.",
            "Nenhuma das duas concede conformidade legal automática com o GDPR.",
            "SOX e PCI-DSS são frameworks distintos das normas ISO citadas."
        ]
    },
    // 240 - GERADA POR IA COM BASE NA EXIN
    {
        domain: "DOM4",
        q: "Quando um funcionário com acesso privilegiado pede demissão, qual conjunto de controles de segurança de recursos humanos da ISO/IEC 27002 deve ser acionado no desligamento?",
        options: [
            "Revogar imediatamente acessos físicos e lógicos, recolher ativos corporativos e reforçar a continuidade das obrigações de confidencialidade (NDA).",
            "Manter o acesso por trinta dias para passagem de bastão e cancelar o NDA.",
            "Realizar apenas um novo certificado de boa índole sem alterar senhas.",
            "Transferir as credenciais do ex-funcionário diretamente para o substituto."
        ],
        answer: 0,
        explanations: [
            "Desligamento seguro exige revogação imediata, devolução de ativos e sigilo contínuo.",
            "Acessos ativos pós-desligamento criam alto risco e o NDA permanece vigente.",
            "Verificação de antecedentes ocorre na pré-contratação, não na demissão.",
            "Credenciais são individuais e intransferíveis para preservar a responsabilização."
        ]
    }
];
