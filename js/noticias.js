/* Notícias da SUEP (página noticias.html). Cada notícia é lida no próprio site (noticias.html#id).
   Para publicar uma notícia nova, copie um bloco { ... } e cole no topo da lista. Campos:
   - id: nome curto, só letras minúsculas e hífens (vira o endereço noticias.html#id)
   - data: "AAAA-MM-DD" quando se sabe o dia; "AAAA-MM" quando não. Serve para ordenar.
   - quando: a data como aparece ("12 de março de 2026", "Junho de 2026")
   - fixada: true deixa a notícia sempre em destaque no topo (use em uma só)
   - tema: Eventos, Avisos, Programas, Rede, Escolas...
   - titulo, resumo: o texto do cartão (resumo com 1 ou 2 frases)
   - texto: os parágrafos da notícia completa. Linhas que começam com "## " viram subtítulo e com "• " viram lista.
   - imagem, alt: foto principal em img/noticias/ ou img/fotos/ e a descrição dela
   - fotos: galeria opcional de fotos extras na leitura da notícia, como [{ src: "...", alt: "...", legenda: "..." }]
   - paginaCompartilhar: página HTML curta opcional para prévia no WhatsApp (ex.: "estudantes-ept-apresentam-tccs.html")
   - links: atalhos dentro da notícia, como [{ texto: "Ler o edital (PDF)", url: "..." }] (opcional)
   - fonte: de onde vieram as informações; fonteUrl: link da fonte (opcional)
   Nunca publicar número sem fonte. Nomes de estudantes: só com autorização (muitos são menores).
   Foto de jornal só com autorização: use as fotos da rede. */
window.NOTICIAS = [
  {
    id: "seec-parcela-extra-paguetec-equivalente-2026",
    data: "2026-12-30",
    quando: "30 de dezembro de 2026",
    tema: "Programas",
    titulo: "SEEC/RN garante parcela extra do PAGUETEC Equivalente para escolas de Educação Profissional",
    resumo: "Recursos provenientes do Programa Juros por Educação serão destinados ao fortalecimento das atividades práticas e à manutenção dos laboratórios dos cursos técnicos.",
    texto: [
      "A Secretaria de Estado da Educação, do Esporte e do Lazer (SEEC), por meio da Subcoordenadoria de Educação Profissional (SUEP), realizou o repasse de uma parcela adicional de recursos financeiros do PAGUETEC Equivalente às escolas da Rede Estadual de Ensino que ofertam cursos técnicos de nível médio.",
      "Os recursos são provenientes do Programa Juros por Educação, no âmbito da adesão do Rio Grande do Norte ao Programa de Pleno Pagamento de Dívidas dos Estados (PROPAG), que prevê investimentos na expansão, no fortalecimento e na melhoria da qualidade da Educação Profissional e Tecnológica (EPT).",
      "O repasse direto às unidades escolares fortalece a autonomia da gestão escolar, proporcionando maior agilidade no atendimento às especificidades dos cursos técnicos e às demandas pedagógicas da Educação Profissional.",
      "Os recursos são destinados exclusivamente a despesas de custeio, contemplando a aquisição de insumos e materiais para atividades práticas e serviços de manutenção dos laboratórios dos cursos técnicos. As unidades escolares terão o prazo de 45 dias corridos para execução dos recursos.",
      "A aplicação dos recursos e a prestação de contas deverão observar as disposições da Resolução e da Cartilha do PAGUETEC Equivalente.",
      "A iniciativa integra as ações da SEEC/SUEP voltadas ao fortalecimento da Educação Profissional e à melhoria das condições de ensino e aprendizagem dos estudantes da Rede Estadual de Ensino."
    ],
    imagem: "img/noticias/paguetec-equivalente-parcela-extra-2026.jpg",
    alt: "Estudantes do curso técnico em Química de IERN realizando experimento prático em bancada de laboratório",
    links: [
      { texto: "Conhecer os cursos técnicos", url: "cursos.html" },
      { texto: "Acessar documentos orientadores", url: "documentos.html" }
    ],
    fonte: "SUEP/SEEC-RN."
  },
  {
    id: "resultado-final-selecao-professores-ept-2026",
    data: "2026-12-30",
    quando: "30 de dezembro de 2026",
    tema: "Avisos",
    titulo: "SEEC/RN divulga resultado final do processo seletivo para cadastro de reserva de professores da Educação Profissional",
    resumo: "Publicação no Diário Oficial do Estado nº 16.307 traz o resultado final e a homologação do Edital nº 03/2026, organizado por curso técnico e DIREC.",
    texto: [
      "A Secretaria de Estado da Educação, do Esporte e do Lazer do Rio Grande do Norte (SEEC/RN) publicou, nesta quarta-feira (30), no Diário Oficial do Estado (DOE), o resultado final e a homologação do Processo Seletivo Simplificado regido pelo Edital nº 03/2026, destinado à formação de cadastro de reserva para contratação temporária de professores da Educação Profissional da Rede Estadual de Ensino.",
      "A classificação dos candidatos está organizada por curso técnico e Diretoria Regional de Educação (DIREC), considerando os critérios de titulação acadêmica e experiência docente estabelecidos no edital.",
      "É importante destacar que o processo seletivo destina-se exclusivamente à formação de cadastro de reserva. A classificação não garante a contratação imediata dos candidatos. Eventuais convocações ocorrerão de acordo com as necessidades temporárias da Rede Estadual de Ensino, a disponibilidade orçamentária e financeira, a ordem de classificação e as disposições legais vigentes.",
      "O processo seletivo terá validade de um ano, contado a partir da publicação de sua homologação, podendo ser prorrogado uma única vez por igual período.",
      "A Subcoordenadoria de Educação Profissional (SUEP) orienta os candidatos a acompanharem as futuras publicações no Diário Oficial do Estado e no portal do SIGEduc.",
      "Confira o resultado final no Diário Oficial do Estado nº 16.307, de 30 de dezembro de 2026, disponível em anexo abaixo, e acesse também o Portal SIGEduc."
    ],
    imagem: "img/noticias/resultado-selecao-professores-ept-2026.jpg",
    alt: "Professora da Educação Profissional da rede estadual do RN em laboratório de informática de IERN, com estudantes ao fundo",
    links: [
      { texto: "Baixar resultado final — DOE nº 16.307 (PDF)", url: "docs/editais/resultado-final-edital-03-2026-doe-16307.pdf" },
      { texto: "Acessar Portal SIGEduc", url: "https://sigeduc.rn.gov.br" }
    ],
    fonte: "Diário Oficial do Estado do RN nº 16.307, de 30 de dezembro de 2026 (SEEC/RN)."
  },
  {
    id: "formaturas-cursos-tecnicos-concomitantes-2026",
    data: "2026-12-28",
    quando: "28 de dezembro de 2026",
    tema: "Rede",
    titulo: "Educação Profissional: estudantes da rede estadual concluem cursos técnicos e iniciam novos caminhos",
    resumo: "Formaturas dos cursos técnicos concomitantes ofertados pela Bolsa-Formação EM-EPT celebram conquistas dos estudantes e ampliam as perspectivas de continuidade dos estudos e de inserção no mundo do trabalho.",
    texto: [
      "“Hoje encerramos uma etapa importante, mas não uma história. O diploma que recebemos simboliza uma conquista, mas também representa o início de novas possibilidades. Há outros caminhos a percorrer, novos desafios a enfrentar e muitos sonhos a realizar.”",
      "As palavras de Maria da Glória da Costa Oliveira, concluinte do Curso Técnico em Informática do Instituto Estadual de Educação Profissional, Tecnologia e Inovação do Rio Grande do Norte (IERN), Campus Maria do Carmo Ferreira, em Jardim de Piranhas, expressam o significado da conclusão dos cursos técnicos concomitantes ao Ensino Médio ofertados pela rede estadual de ensino no âmbito da Bolsa-Formação EM-EPT.",
      "Desenvolvida em parceria entre os governos estadual e federal, por meio do Programa Nacional de Acesso ao Ensino Técnico e Emprego (Pronatec), a iniciativa contemplou nove instituições de ensino, distribuídas em seis municípios potiguares, com a oferta de cursos técnicos em Administração, Informática, Redes de Computadores e Segurança do Trabalho.",
      "Neste encerramento do ano letivo de 2026, as cerimônias de formatura celebram a trajetória dos estudantes que conciliaram a formação escolar com a formação técnica e profissional. Entre as instituições que vivenciam esse momento estão o IERN Natal, o IERN Jardim de Piranhas, a Escola Estadual Myriam Coeli, em Natal, e a Escola Estadual Tabelião Júlio Maria, em Touros.",
      "A vice-diretora do IERN Maria do Carmo Ferreira, Janille Fernandes de Araújo, destaca o significado desse momento para a comunidade escolar:",
      "“Como gestora, é uma emoção imensa fazer parte dessa conquista! Ver a turma concomitante do Curso Técnico em Informática concluir essa etapa é motivo de orgulho e gratidão. Mais do que acompanhar uma formação, é ter a alegria de contribuir para a realização de sonhos e para a construção de novos caminhos por meio da educação. Cada conquista dos nossos estudantes também representa uma conquista da nossa gestão!”",
      "Ao longo do percurso formativo, os estudantes participaram de aulas teóricas e práticas, visitas técnicas e atividades de pesquisa, culminando no desenvolvimento e na apresentação dos Trabalhos de Conclusão de Curso (TCCs).",
      "Para Karla Pinheiro, assessora pedagógica da Subcoordenadoria de Educação Profissional (SUEP), a conclusão dos cursos evidencia, sobretudo, o compromisso dos estudantes com a própria formação.",
      "“A jornada dos estudantes do ensino concomitante exigiu dedicação, perseverança e compromisso, especialmente diante do desafio de conciliar o Ensino Médio e a educação profissional em uma rotina de 11 tempos de aula. A conclusão dessa etapa representa uma importante conquista, que amplia horizontes, fortalece perspectivas profissionais e abre novos caminhos para a continuidade dos estudos e a realização de projetos de vida.”",
      "A oferta da Educação Profissional e Tecnológica nos diferentes territórios do Rio Grande do Norte possibilita que os jovens tenham acesso à formação técnica pública e gratuita em seus próprios municípios, contribuindo para a democratização das oportunidades educacionais e para o desenvolvimento social e econômico local.",
      "Mais do que o encerramento de um ciclo escolar, as formaturas reafirmam o papel da educação pública na construção de novas possibilidades de vida, na valorização das juventudes potiguares e no fortalecimento dos territórios onde esses estudantes vivem, estudam e constroem suas trajetórias."
    ],
    imagem: "img/noticias/formaturas-ept-2026-capa.jpg",
    alt: "Turma de formandos do curso técnico da Escola Estadual Myriam Coeli, em Natal, exibindo seus certificados na cerimônia de conclusão",
    fotos: [
      {
        src: "img/noticias/formaturas-ept-2026-jardim-piranhas-mesa.jpg",
        alt: "Mesa solene da colação de grau do Curso Técnico em Informática no IERN Jardim de Piranhas, diante do letreiro luminoso IERN",
        legenda: "Colação de grau do Curso Técnico em Informática no IERN Campus Maria do Carmo Ferreira, em Jardim de Piranhas."
      },
      {
        src: "img/noticias/formaturas-ept-2026-jardim-piranhas-turma.jpg",
        alt: "Formandos de beca segurando seus certificados no palco da colação de grau do IERN Jardim de Piranhas",
        legenda: "Concluintes do Curso Técnico em Informática do IERN Jardim de Piranhas com seus certificados."
      },
      {
        src: "img/noticias/formaturas-ept-2026-iern-natal-grupo.jpg",
        alt: "Formandos de beca azul, docentes e equipe gestora reunidos na cerimônia de colação de grau do IERN Natal",
        legenda: "Formandos, docentes e equipe gestora na cerimônia de formatura do IERN Natal."
      },
      {
        src: "img/noticias/formaturas-ept-2026-iern-natal-cerimonia.jpg",
        alt: "Visão geral das turmas de formandos de beca e familiares durante a solenidade na quadra do IERN Natal",
        legenda: "Turmas concluintes e familiares celebrando a formatura no IERN Natal."
      },
      {
        src: "img/noticias/formaturas-ept-2026-myriam-certificado.jpg",
        alt: "Estudante concluinte sorrindo com o certificado em mãos durante a formatura da Escola Estadual Myriam Coeli",
        legenda: "Entrega de certificados aos concluintes do curso técnico na EE Myriam Coeli, em Natal."
      },
      {
        src: "img/noticias/formaturas-ept-2026-myriam-mesa.jpg",
        alt: "Mesa de honra e pronunciamento durante a solenidade de formatura da Escola Estadual Myriam Coeli",
        legenda: "Mesa solene na cerimônia de conclusão da turma técnica na EE Myriam Coeli."
      }
    ],
    links: [
      { texto: "Conhecer os cursos técnicos", url: "cursos.html" },
      { texto: "Encontre sua escola", url: "onde-estudar.html" }
    ],
    fonte: "SUEP/SEEC-RN."
  },
  {
    id: "tcc-bolsa-formacao-alexandria-touros-2026",
    data: "2026-12-17",
    quando: "17 de dezembro de 2026",
    tema: "Rede",
    titulo: "Educação Profissional: estudantes da Rede Estadual apresentam trabalhos de conclusão de cursos técnicos em Alexandria e Touros",
    resumo: "Experiências desenvolvidas no âmbito da Bolsa-Formação evidenciam o protagonismo estudantil, a iniciação à pesquisa e a articulação entre a formação profissional e as demandas dos territórios potiguares.",
    texto: [
      "A Secretaria de Estado da Educação, do Esporte e do Lazer do Rio Grande do Norte (SEEC/RN), por meio da Subcoordenadoria de Educação Profissional (SUEP), segue acompanhando a conclusão dos cursos técnicos ofertados na forma concomitante ao Ensino Médio, no âmbito da Bolsa-Formação do Programa Nacional de Acesso ao Ensino Técnico e Emprego (Pronatec), iniciativa desenvolvida em parceria com o Governo Federal.",
      "Entre as instituições que realizaram as apresentações dos Trabalhos de Conclusão de Curso (TCCs) estão o Instituto Estadual de Educação Profissional, Tecnologia e Inovação do Rio Grande do Norte (IERN), Unidade Alexandria, e a Escola Estadual Tabelião Júlio Maria, localizada no município de Touros. As experiências evidenciam as possibilidades formativas da Educação Profissional e Tecnológica (EPT), articulando conhecimentos científicos, tecnológicos e profissionais à realidade social dos estudantes.",
      "## Tecnologia, inovação e inclusão no IERN Alexandria",
      "No IERN Alexandria, os trabalhos apresentados abordaram temáticas relacionadas à inteligência artificial, ao desenvolvimento de sistemas e à criação de soluções tecnológicas para demandas educacionais e profissionais.",
      "Entre os projetos desenvolvidos pelos estudantes, destacam-se:",
      "• Aplicação Web Integrada à Inteligência Artificial para Adaptação de Materiais Didáticos Acessíveis;",
      "• Desenvolvimento de uma Plataforma de Gestão de Biblioteca para o IERN – Alexandria/RN;",
      "• Trampo Fácil — Plataforma de Conexão entre Clientes e Prestadores de Serviços.",
      "Os trabalhos foram orientados pelo professor Thiago da Costa Moreira, com a coorientação dos professores Suely de Oliveira Sousa, Flávio Soares da Silva e Francisco Hélio da Silva. As bancas examinadoras contaram também com a participação das professoras Rayanna Campos Ferreira e Ana Paula Santos de Souza.",
      "As produções demonstram como a formação técnica pode contribuir para o desenvolvimento de soluções voltadas à acessibilidade, à gestão de instituições educacionais e às demandas do mundo do trabalho, mobilizando os conhecimentos construídos ao longo do percurso formativo.",
      "## Formação profissional e desenvolvimento territorial em Touros",
      "Na Escola Estadual Tabelião Júlio Maria, as defesas dos TCCs do Curso Técnico em Administração representam um marco histórico para o município de Touros, com a conclusão da primeira turma de um curso técnico ofertado pela rede pública de ensino no município.",
      "Ao longo de três semestres de formação, os estudantes desenvolveram pesquisas relacionadas à administração, ao empreendedorismo, à logística, à gestão da alimentação escolar, ao comércio local e à organização do tempo.",
      "Os trabalhos tiveram como referência a realidade social e econômica do território, aproximando os conhecimentos desenvolvidos no curso das demandas da comunidade. Essa perspectiva possibilitou aos estudantes investigar problemas concretos e refletir sobre as contribuições da formação profissional para o desenvolvimento local.",
      "As bancas examinadoras contaram com a participação de profissionais da SUEP, da 5ª Diretoria Regional de Educação e Cultura (DIREC) e da própria instituição escolar, fortalecendo a integração entre as equipes pedagógicas da Rede Estadual de Ensino.",
      "## A Bolsa-Formação e o fortalecimento da Educação Profissional no RN",
      "A oferta dos cursos técnicos concomitantes integra as estratégias de ampliação do acesso à Educação Profissional e Tecnológica na Rede Estadual de Ensino do Rio Grande do Norte, possibilitando aos estudantes cursarem o Ensino Médio articulado à formação técnica e profissional.",
      "Para o professor João Inácio, coordenador da Bolsa-Formação na SEEC/RN:",
      "“A Bolsa-Formação constitui uma importante estratégia de fortalecimento da Educação Profissional e Tecnológica na Rede Estadual de Ensino do Rio Grande do Norte. Por meio do EM-EPT, ampliamos as oportunidades de formação técnica para os nossos estudantes, enquanto o Programa Mulheres Mil contribui para a inclusão socioprodutiva, a qualificação profissional e a autonomia das mulheres. São iniciativas que reafirmam o compromisso da SEEC com a democratização do acesso à formação profissional, considerando as especificidades dos sujeitos e dos diferentes territórios potiguares.”",
      "As experiências desenvolvidas em Alexandria e Touros reafirmam a importância da continuidade das políticas públicas de Educação Profissional e Tecnológica, na perspectiva da formação humana integral, da democratização do conhecimento e da ampliação das oportunidades educacionais e profissionais dos estudantes da rede pública."
    ],
    imagem: "img/noticias/tcc-alexandria-touros-2026-touros-feira.jpg",
    alt: "Três estudantes uniformizados apresentando pesquisa sobre comércio local e logística na EE Tabelião Júlio Maria, em Touros",
    fotos: [
      {
        src: "img/noticias/tcc-alexandria-touros-2026-capa.jpg",
        alt: "Estudantes, docentes e equipe pedagógica celebrando a defesa dos Trabalhos de Conclusão de Curso da primeira turma técnica da EE Tabelião Júlio Maria, em Touros",
        legenda: "Primeira turma de curso técnico da rede pública em Touros com a equipe pedagógica da EE Tabelião Júlio Maria."
      },
      {
        src: "img/noticias/tcc-alexandria-touros-2026-touros-empreender.jpg",
        alt: "Duas estudantes da EE Tabelião Júlio Maria, em Touros, apresentando TCC sobre empreendedorismo na juventude",
        legenda: "Defesa de TCC do Curso Técnico em Administração na EE Tabelião Júlio Maria, em Touros."
      },
      {
        src: "img/noticias/tcc-alexandria-touros-2026-alexandria-equipe.jpg",
        alt: "Estudantes e docentes da banca avaliadora no IERN Alexandria diante da projeção do TCC com inteligência artificial",
        legenda: "Estudantes e banca avaliadora após defesa de TCC no IERN Alexandria."
      },
      {
        src: "img/noticias/tcc-alexandria-touros-2026-alexandria-defesa.jpg",
        alt: "Três estudantes apresentando Trabalho de Conclusão de Curso diante da projeção na sala do IERN Alexandria",
        legenda: "Apresentação de projeto tecnológico desenvolvido por estudantes do IERN Alexandria."
      },
      {
        src: "img/noticias/tcc-alexandria-touros-2026-alexandria-banca.jpg",
        alt: "Professores da banca examinadora acompanhando e avaliando as apresentações de TCC no IERN Alexandria",
        legenda: "Banca examinadora durante as defesas de TCC no IERN Alexandria."
      },
      {
        src: "img/noticias/tcc-alexandria-touros-2026-alexandria-trampo-facil.jpg",
        alt: "Estudante e professores da banca diante da projeção do projeto Trampo Fácil no IERN Alexandria",
        legenda: "Apresentação da plataforma Trampo Fácil no IERN Alexandria."
      }
    ],
    links: [
      { texto: "Conhecer os cursos técnicos", url: "cursos.html" },
      { texto: "Encontre sua escola", url: "onde-estudar.html" }
    ],
    fonte: "SUEP/SEEC-RN."
  },
  {
    id: "tcc-cursos-concomitantes-2026",
    paginaCompartilhar: "estudantes-ept-apresentam-tccs.html",
    data: "2026-12-15",
    quando: "15 de dezembro de 2026",
    tema: "Rede",
    titulo: "Estudantes dos cursos técnicos concomitantes da rede estadual apresentam Trabalhos de Conclusão de Curso",
    resumo: "Ofertados por meio da Bolsa-Formação EM-EPT, em parceria entre os governos estadual e federal, os cursos ampliam as oportunidades de formação técnica e profissional dos estudantes potiguares.",
    texto: [
      "A rede estadual de ensino do Rio Grande do Norte avança na conclusão dos cursos técnicos concomitantes ao Ensino Médio, ofertados por meio da Bolsa-Formação do Programa Nacional de Acesso ao Ensino Técnico e Emprego (Pronatec). Entre as atividades que marcam essa etapa formativa, destacam-se as apresentações dos Trabalhos de Conclusão de Curso (TCCs), nas quais os estudantes socializam os conhecimentos construídos ao longo de sua trajetória na Educação Profissional e Tecnológica (EPT).",
      "Iniciada no segundo semestre de 2025, a oferta é resultado da parceria entre o Governo do Rio Grande do Norte, por meio da Secretaria de Estado da Educação, do Esporte e do Lazer (SEEC), e o Governo Federal, por meio do Ministério da Educação (MEC), com acompanhamento da Subcoordenadoria de Educação Profissional (SUEP).",
      "A iniciativa contempla nove instituições de ensino, distribuídas em seis municípios potiguares, com a oferta dos cursos técnicos em Administração, Informática, Redes de Computadores e Segurança do Trabalho.",
      "Na forma concomitante, os estudantes têm a oportunidade de realizar a formação técnica e profissional paralelamente ao Ensino Médio, ampliando suas possibilidades de inserção no mundo do trabalho, continuidade dos estudos e desenvolvimento de seus projetos de vida. Essa oferta constitui mais uma estratégia de democratização do acesso à Educação Profissional e Tecnológica pública e gratuita no Rio Grande do Norte.",
      "Para o coordenador pedagógico da SUEP, professor doutor Kaio Cavalcante, a iniciativa representa um importante avanço na diversificação das oportunidades formativas da rede estadual.",
      "“A parceria entre os governos estadual e federal possibilita ampliar o acesso dos nossos estudantes à formação técnica e profissional. Mais do que expandir o número de matrículas na EPT, estamos construindo oportunidades para que esses jovens se apropriem dos conhecimentos científicos e tecnológicos, compreendam criticamente o mundo do trabalho e tenham melhores condições de construir suas trajetórias acadêmicas e profissionais. As apresentações dos TCCs materializam parte desse percurso formativo”, destaca o coordenador.",
      "## Pesquisa, ciência e tecnologia no IERN Natal",
      "No dia 3 de outubro de 2026, os estudantes do Curso Técnico em Redes de Computadores do Instituto Estadual de Educação Profissional, Tecnologia e Inovação do Rio Grande do Norte (IERN), Unidade Natal, realizaram as defesas de seus Trabalhos de Conclusão de Curso.",
      "Ao todo, cinco trabalhos foram apresentados por 12 estudantes, contemplando temáticas relacionadas à inteligência artificial, à segurança digital, à tecnologia 5G e à utilização das tecnologias digitais nas práticas pedagógicas.",
      "As pesquisas abordaram o uso da inteligência artificial por professores e estudantes nos processos de ensino e aprendizagem; os conhecimentos e hábitos dos estudantes relacionados à segurança digital; a evolução, os benefícios e os desafios das redes móveis 5G; e as percepções de professores sobre a utilização das Tecnologias Digitais da Informação e Comunicação (TDIC) no contexto escolar.",
      "As bancas avaliadoras foram compostas por professores especialistas do IERN Natal, que contribuíram com questionamentos, reflexões e sugestões para o aperfeiçoamento dos trabalhos desenvolvidos.",
      "O professor Mestrando Arthur Assunção, bolsista do EM-EPT e docente do Curso Técnico em Redes de Computadores, destaca a importância dessa experiência para o desenvolvimento acadêmico e profissional dos estudantes.",
      "“Durante esse processo, os estudantes tiveram a oportunidade de escolher problemas que despertaram seu interesse, pesquisar, comparar informações, analisar dados e, principalmente, transformar aquilo que aprenderam ao longo do curso em conhecimento produzido por eles próprios”, ressalta o professor.",
      "Para Arthur, a defesa pública dos trabalhos também contribui para o desenvolvimento da autonomia, da comunicação, do pensamento crítico e da capacidade de argumentação dos estudantes, dimensões da formação que ultrapassam o domínio dos conhecimentos específicos da área técnica.",
      "“O TCC é, nesse sentido, não apenas um trabalho final, mas uma demonstração do quanto esses estudantes foram capazes de aprender, amadurecer e produzir ao longo de sua trajetória no IERN Natal”, complementa.",
      "## A pesquisa como princípio pedagógico da formação profissional",
      "Na Educação Profissional e Tecnológica, o Trabalho de Conclusão de Curso constitui uma importante experiência de articulação entre teoria e prática, possibilitando aos estudantes mobilizar os conhecimentos científicos e tecnológicos na investigação de problemas relacionados ao seu campo de formação e à realidade social.",
      "“A pesquisa precisa ser compreendida como princípio pedagógico da Educação Profissional e Tecnológica. Quando o estudante investiga um problema, mobiliza os conhecimentos construídos ao longo do curso e apresenta os resultados de sua pesquisa, ele assume uma participação ativa no próprio processo formativo. É nessa perspectiva que defendemos uma formação técnica e profissional comprometida com a formação humana integral”, explica Kaio Cavalcante.",
      "Ao longo de 2025 e 2026, a SUEP desenvolveu ações de formação continuada dos professores, acompanhamento do planejamento docente, orientação pedagógica às instituições de ensino e acompanhamento do desenvolvimento dos Trabalhos de Conclusão de Curso, em articulação com as equipes escolares e as Diretorias Regionais de Educação (DIRECs).",
      "A conclusão dos cursos reafirma o compromisso do Governo do Rio Grande do Norte com a democratização do acesso à Educação Profissional e Tecnológica, a valorização da escola pública e a garantia do direito à formação técnica e profissional dos estudantes potiguares."
    ],
    imagem: "img/noticias/tcc-concomitante-2026-seguranca-digital.jpg",
    alt: "Duas estudantes do Curso Técnico em Redes de Computadores do IERN Natal diante da projeção do TCC sobre Segurança Digital",
    fotos: [
      {
        src: "img/noticias/tcc-concomitante-2026-ia.jpg",
        alt: "Três estudantes apresentando Trabalho de Conclusão de Curso sobre os riscos do uso excessivo da inteligência artificial e impactos no pensamento crítico",
        legenda: "Apresentação de TCC sobre inteligência artificial e pensamento crítico no IERN Natal."
      },
      {
        src: "img/noticias/tcc-concomitante-2026-5g.jpg",
        alt: "Estudante apresentando Trabalho de Conclusão de Curso sobre a evolução e os desafios da tecnologia 5G diante da banca",
        legenda: "Defesa de trabalho sobre redes móveis 5G para a banca avaliadora."
      },
      {
        src: "img/noticias/tcc-concomitante-2026-ata-1.jpg",
        alt: "Estudante assinando a ata da defesa de TCC diante da projeção do trabalho sobre Segurança Digital no IERN Natal",
        legenda: "Registro e assinatura da ata de defesa no Curso Técnico em Redes de Computadores."
      },
      {
        src: "img/noticias/tcc-concomitante-2026-ata-2.jpg",
        alt: "Estudantes assinando a documentação da defesa de TCC na sala de apresentações do IERN Natal",
        legenda: "Encerramento da apresentação com assinatura dos documentos da banca avaliadora."
      }
    ],
    links: [
      { texto: "Conhecer os cursos técnicos", url: "cursos.html" },
      { texto: "Encontre sua escola", url: "onde-estudar.html" }
    ],
    fonte: "SUEP/SEEC-RN."
  },
  {
    id: "selecao-professores-ept-2026",
    data: "2026-11-25",
    quando: "25 de novembro de 2026",
    tema: "Avisos",
    titulo: "Seleção de professores para a educação profissional: inscrições até 9 de dezembro",
    resumo: "A SEEC-RN abriu o Edital nº 03/2026, que forma cadastro de reserva de professores temporários para 20 cursos técnicos, nas 16 DIRECs. A seleção é por títulos e experiência, sem prova.",
    texto: [
      "A Secretaria de Estado da Educação (SEEC-RN) publicou no Diário Oficial do Estado de 25 de novembro de 2026 o Edital nº 03/2026, do processo seletivo simplificado para formar cadastro de reserva de professores da educação profissional. Os aprovados poderão ser contratados por tempo determinado, conforme a necessidade da rede estadual.",
      "A seleção abrange 20 cursos técnicos de nível médio, distribuídos pelas 16 Diretorias Regionais de Educação (DIRECs). A remuneração é de R$ 5.387,16, para 30 horas semanais.",
      "Como participar:",
      "• Inscrições de 26 de novembro a 9 de dezembro de 2026, somente pela internet, no SIGEduc (sigeduc.rn.gov.br).",
      "• Taxa de inscrição de R$ 30. O pedido de isenção pôde ser feito em 26 e 27 de novembro.",
      "• A seleção é feita só pela análise de títulos e da experiência docente, sem prova.",
      "• 10% das vagas são reservadas para pessoas com deficiência.",
      "Datas seguintes: o resultado preliminar sai em 22 de dezembro, e o resultado final, com a homologação, em 29 de dezembro de 2026. Os contratos podem durar até 24 meses, prorrogáveis por igual período, e a seleção vale por um ano a partir da homologação.",
      "Leia o edital completo antes de se inscrever: ele traz os requisitos de cada curso e a tabela de pontuação."
    ],
    imagem: "img/fotos/laboratorio-informatica.jpg",
    alt: "Professor dando aula para uma turma no laboratório de informática",
    links: [
      { texto: "Ler o edital (PDF)", url: "https://www.educacao.rn.gov.br/wp-json/nextcloud/v1/download?filePath=SEEC-GOVRN%2FDocumentos%2FEditais%2Fedital003-2026-PSS-Educa%C3%A7%C3%A3o%20Profissional.pdf" },
      { texto: "Fazer a inscrição no SIGEduc", url: "https://sigeduc.rn.gov.br/sigeduc/public/concurso/inscricao/form_lista.jsf" }
    ],
    fonte: "Edital nº 03/2026 – SEEC/RN, publicado no Diário Oficial do Estado de 25/11/2026."
  },
  {
    id: "mostra-iern-natal-2026",
    data: "2026-12-01",
    quando: "Dezembro de 2026",
    tema: "Eventos",
    titulo: "IERN Natal abre sua Mostra Científica e Acadêmica com minicurso sobre hidrogênio verde",
    resumo: "No primeiro dia da mostra, os estudantes participaram do minicurso “Tratamento Eletroquímico Avançado e Hidrogênio Verde”, ministrado no laboratório do instituto.",
    texto: [
      "O IERN Natal começou a sua Mostra Científica e Acadêmica com um minicurso no laboratório do instituto: “Tratamento Eletroquímico Avançado e Hidrogênio Verde”.",
      "O minicurso foi ministrado pelo professor Dr. Júlio César Oliveira da Silva, assessor pedagógico da SUEP. Os estudantes acompanharam a aula em volta das bancadas do laboratório, entre os pôsteres dos projetos de pesquisa produzidos no próprio instituto.",
      "O hidrogênio verde e o tratamento de efluentes por processos eletroquímicos estão entre os temas da química ligados à transição energética, área que também aparece em projetos dos estudantes da rede estadual."
    ],
    imagem: "img/noticias/mostra-iern-natal-2026-minicurso.jpg",
    alt: "Professor de jaleco explica a estudantes do IERN Natal, em volta de uma bancada de laboratório, com pôsteres de pesquisa nas paredes",
    fonte: "Instagram da SUEP (@suepseecrn).",
    fonteUrl: "https://www.instagram.com/suepseecrn/"
  },
  {
    id: "fect-pb-2026",
    data: "2026-11-30",
    quando: "30 de novembro e 1º de dezembro de 2026",
    tema: "Eventos",
    titulo: "Rede estadual do RN leva quatro projetos à Feira de Cursos Técnicos da Paraíba",
    resumo: "O IERN Natal e a Escola Estadual Professora Josefa Sampaio Marinho, de Pedro Avelino, representaram o RN na FECT PB 2026, em Campina Grande.",
    texto: [
      "A Feira Estadual de Cursos Técnicos da Paraíba (FECT PB 2026) aconteceu em 30 de novembro e 1º de dezembro de 2026, no Centro de Convenções de Campina Grande. O tema desta edição foi “Profissões do futuro: criando soluções para 2035”, e o evento reuniu projetos e experiências da educação profissional e tecnológica.",
      "A rede estadual do RN foi convidada e levou uma comitiva do IERN Natal e da Escola Estadual Professora Josefa Sampaio Marinho, de Pedro Avelino, acompanhada pelas assessoras pedagógicas da SUEP Camila Duarte e Karla Pinheiro. Foram apresentados quatro projetos:",
      "• Produção de hidrogênio por eletrólise da água: construção e avaliação de um sistema experimental de baixo custo (IERN Natal, orientação do professor Helton Alves).",
      "• Produção, captura e quantificação de CO₂: investigação experimental no contexto da descarbonização (IERN Natal, orientação do professor Helton Alves).",
      "• Eletrocoagulação e colorimetria digital: uma abordagem sustentável para o tratamento de soluções de corantes têxteis (IERN Natal, orientação da professora Sheila Pricila Marques Cabral de Souza).",
      "• Perneira sustentável: desenvolvimento de um EPI biodegradável utilizando fécula de mandioca (EE Professora Josefa Sampaio Marinho, Pedro Avelino, orientação do professor José Elenildo de Lima Junior).",
      "Os projetos trabalham investigação científica e experimentação tecnológica, com ênfase na sustentabilidade ambiental e na inovação, e levaram para fora do estado as experiências desenvolvidas na educação profissional da rede estadual do Rio Grande do Norte."
    ],
    imagem: "img/noticias/fect-pb-2026-equipe-rn.jpg",
    alt: "Estudantes e professores da rede estadual do RN, de camiseta roxa da feira, no estande com a bandeira do Rio Grande do Norte e os equipamentos dos projetos",
    fonte: "Instagram da SUEP (@suepseecrn).",
    fonteUrl: "https://www.instagram.com/suepseecrn/"
  },
  {
    id: "fect-pb-2026-palestra",
    data: "2026-11-30",
    quando: "Novembro de 2026",
    tema: "Eventos",
    titulo: "SUEP apresenta a experiência da educação profissional do RN na FECT PB",
    resumo: "A assessora pedagógica Camila Alves Duarte apresentou “Gestão que transforma: a experiência do Rio Grande do Norte”, com os números da rede estadual.",
    texto: [
      "Na programação da FECT PB 2026, em Campina Grande, a assessora pedagógica da SUEP Camila Alves Duarte apresentou a palestra “Educação Profissional da Rede Estadual do RN — Gestão que transforma: a experiência do Rio Grande do Norte”.",
      "A apresentação mostrou o tamanho atual da educação profissional na rede estadual:",
      "• cerca de 24 mil matrículas em cursos técnicos, segundo o SIGEduc (maio de 2026);",
      "• 145 escolas com oferta de EPT, em 80 municípios;",
      "• 18 cursos técnicos ofertados;",
      "• cerca de 11 mil matrículas na 1ª série.",
      "A apresentação também mostrou as quatro formas de oferta da rede (integrado ao ensino médio, EJATEC, concomitante e subsequente) e, no mapa, a expansão para o interior: só em 2025, a rede chegou a 30 novos municípios, muitos deles sem nenhuma outra oferta pública de educação profissional."
    ],
    imagem: "img/noticias/fect-pb-2026-palestra-suep.jpg",
    alt: "Assessora da SUEP fala ao microfone no palco da FECT, diante do telão com o título Educação Profissional da Rede Estadual do RN",
    links: [{ texto: "Conhecer a EPT no RN", url: "ept.html" }, { texto: "Encontre sua escola", url: "onde-estudar.html" }],
    fonte: "Instagram da SUEP (@suepseecrn) e apresentação da SUEP na FECT PB 2026. Matrículas: SIGEduc, maio de 2026.",
    fonteUrl: "https://www.instagram.com/suepseecrn/"
  },
  {
    id: "revista-mulheres-mil-2a-edicao",
    data: "2026-06",
    quando: "Junho de 2026",
    tema: "Programas",
    titulo: "Revista Mulheres Mil RN chega à 2ª edição",
    resumo: "A revista reúne as histórias das turmas, das alunas e das cidades que recebem o programa Mulheres Mil no estado. A edição pode ser lida em PDF.",
    texto: [
      "A 2ª edição da revista Mulheres Mil RN saiu em junho de 2026. A publicação da Secretaria de Educação conta as histórias das turmas, das alunas e das cidades que recebem o programa no estado.",
      "O Mulheres Mil oferece cursos de qualificação profissional para mulheres. Na rede estadual, o programa é executado pela SEEC-RN, por meio da SUEP, desde 2024.",
      "De 2024 a 2026, o programa teve 3.040 vagas na rede estadual, com turmas em 46 municípios.",
      "A revista está disponível em PDF, e a página Programas da EPT mostra o mapa dos municípios e os cursos de cada turma."
    ],
    imagem: "img/fotos/revista-mulheres-mil-2a-edicao-capa.jpg",
    alt: "Capa da 2ª edição da revista Mulheres Mil RN, com duas alunas segurando uma caixa de cajus",
    links: [
      { texto: "Ler a revista (PDF, 55 MB)", url: "docs/orientadores/revista-mulheres-mil-rn-2a-edicao-2026.pdf" },
      { texto: "Ver o Mulheres Mil no site", url: "programas.html#titulo-revista-mm" }
    ],
    fonte: "Revista Mulheres Mil RN, 2ª edição (2026), SEEC-RN; vagas e municípios: tabela da SUEP."
  },
  {
    id: "ceeps-manutencao-2026",
    data: "2026-03-24",
    quando: "24 de março de 2026",
    tema: "Rede",
    titulo: "R$ 13,9 milhões para a manutenção de 10 centros de educação profissional",
    resumo: "O FNDE liberou recursos do Programa Brasil Profissionalizado para reformar 10 CEEPs da rede estadual.",
    texto: [
      "O Governo do RN recebeu autorização para usar R$ 13,9 milhões do Programa Brasil Profissionalizado na manutenção de 10 Centros Estaduais de Educação Profissional (CEEPs). A liberação foi concedida pelo Fundo Nacional de Desenvolvimento da Educação (FNDE) e usa recursos que restavam do convênio nº 658468/2009.",
      "As unidades contempladas ficam em Mossoró, Natal, Parnamirim, São Gonçalo do Amarante, Ceará-Mirim, Macaíba, Extremoz, Assú e Alto do Rodrigues.",
      "Estão previstas intervenções como:",
      "• retelhamento e recuperação de estruturas;",
      "• impermeabilização e pintura;",
      "• revisão das instalações elétricas e hidrossanitárias;",
      "• troca de esquadrias;",
      "• melhorias de acesso, segurança e acessibilidade.",
      "A SEEC informou que já iniciou os trâmites administrativos para as licitações e as ordens de serviço."
    ],
    imagem: "img/fotos/ceep-alimentos.jpg",
    alt: "Estudantes de um CEEP em aula prática",
    fonte: "Consed, 24/03/2026.",
    fonteUrl: "https://www.consed.org.br/noticia/governo-do-rn-garante-r-139-milhoes-para-manutencao-de-10-centros-de-educacao-profissional"
  },
  {
    id: "febrace-2026",
    data: "2026-03-20",
    quando: "Março de 2026",
    tema: "Escolas",
    titulo: "Escolas estaduais do RN levam 14 projetos à FEBRACE 2026",
    resumo: "Estudantes de escolas estaduais, CEEPs e IERNs apresentaram projetos na 24ª Feira Brasileira de Ciências e Engenharia, em São Paulo.",
    texto: [
      "Catorze projetos de escolas estaduais do Rio Grande do Norte foram selecionados para a 24ª edição da Feira Brasileira de Ciências e Engenharia (FEBRACE), realizada em março de 2026 em São Paulo (SP). Os trabalhos tratam de inovação, sustentabilidade e tecnologia.",
      "As escolas que apresentaram projetos:",
      "• Marcelino Vieira: EE Desembargador Licurgo Nunes;",
      "• Caicó: EE Professora Calpúrnia Caldas de Amorim;",
      "• Mossoró: EE Professor Abel Freire Coelho (2 projetos), EE Monsenhor Raimundo Gurgel e CEEP Professor Francisco de Assis Pedrosa;",
      "• Triunfo Potiguar: EE Desembargador Felipe Guerra;",
      "• Severiano Melo: EE Severiano Melo;",
      "• Apodi: EE Professor Antônio Dantas;",
      "• Santana do Matos: EE Aristófanes Fernandes;",
      "• Alto do Rodrigues: CEEP Professora Rodrigues Gonçalves;",
      "• Campo Grande: IERN Edimar Vieira de Almeida (2 projetos);",
      "• Alexandria: IERN Professor Marcos Antônio Abrantes Formiga.",
      "A rede estadual também promove a Feira de Ciências do Semiárido Potiguar, em parceria com a UFERSA. Em 2026, a feira passou a incluir escolas das regiões de Currais Novos e Caicó."
    ],
    imagem: "img/fotos/estudante-eletronica.jpg",
    alt: "Estudante sorrindo durante prática de eletrônica",
    fonte: "Consed, 20/03/2026.",
    fonteUrl: "https://consed.org.br/noticia/escolas-estaduais-do-rn-levam-inovacao-sustentabilidade-e-tecnologia-a-febrace-2026"
  },
  {
    id: "rn-terceiro-nordeste-ept",
    data: "2026-03-06",
    quando: "6 de março de 2026",
    tema: "Rede",
    titulo: "RN é o 3º do Nordeste em ensino médio integrado à educação profissional",
    resumo: "Segundo o Censo Escolar 2025, 28,2% das matrículas de ensino médio da rede pública do RN são articuladas à educação profissional.",
    texto: [
      "O Rio Grande do Norte ocupa a 3ª posição entre os estados do Nordeste na integração entre o ensino médio e a educação profissional. Segundo a primeira etapa do Censo Escolar 2025, do Inep, 28,2% das matrículas de ensino médio da rede pública do estado são articuladas à educação profissional.",
      "O índice do RN está acima da média nacional, de 20,1%, e coloca o estado em 6º lugar no país. No Nordeste, o Piauí lidera, com 68,8%, que é também o maior índice do Brasil, seguido pela Paraíba, com 34,7%.",
      "Em todo o país, as matrículas de ensino médio integradas à educação profissional passaram de 1,8 milhão em 2021 para 3,1 milhões em 2025, um crescimento de 68,4%."
    ],
    imagem: "img/fotos/mineracao-capacetes.jpg",
    alt: "Estudantes do curso técnico em Mineração com capacetes em aula de campo",
    links: [{ texto: "A EPT no RN em números", url: "ept.html#titulo-numeros" }],
    fonte: "Censo Escolar 2025 (Inep), em reportagem da Tribuna do Norte de 06/03/2026.",
    fonteUrl: "https://tribunadonorte.com.br/rio-grande-do-norte/rn-ocupa-3a-posicao-entre-estados-do-ne-com-mais-educacao-profissional/"
  },
  {
    id: "professores-efetivos-2026",
    data: "2026-01-15",
    quando: "Janeiro de 2026",
    tema: "Rede",
    titulo: "194 professores efetivos chegam aos cursos técnicos de Administração e Informática",
    resumo: "O Governo do RN convocou os primeiros professores efetivos da educação profissional aprovados no concurso público de 2024.",
    texto: [
      "A educação profissional da rede estadual recebeu os seus primeiros professores efetivos. Foram convocados 194 docentes aprovados no concurso público de 2024, para os cursos técnicos de Administração e Informática.",
      "O concurso previa inicialmente 598 vagas, que foram ampliadas para 1.607, com cadastro de reserva."
    ],
    imagem: "img/fotos/cenep-informatica.jpg",
    alt: "Estudantes do CENEP sorrindo diante do computador no laboratório de informática",
    fonte: "Reportagem de O Poti, 15/01/2026.",
    fonteUrl: "https://opoti.com.br/expansao-de-cursos-tecnicos-no-rn-recebe-reforco-de-professores-efetivos/"
  }
];
