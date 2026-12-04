/* Central de dúvidas (duvidas.html). Cada assunto tem um id, um nome, um ícone e as perguntas.
   Para acrescentar uma pergunta: copie uma linha { p: "...", r: "..." } dentro do assunto certo.
   - p: a pergunta, como a pessoa escreveria
   - r: a resposta (pode ter links <a href="...">)
   Só publique resposta com fonte confirmada. Regras de programas federais (como o Pé-de-Meia)
   devem apontar para a página oficial do MEC, que é quem define e muda essas regras. */
window.DUVIDAS = [
  {
    id: "cursos", nome: "Cursos e matrícula", icone: "duv-cursos",
    perguntas: [
      { p: "O curso técnico é pago?", r: "Não. Todos os cursos técnicos da rede estadual são gratuitos." },
      { p: "O curso dá diploma de técnico?", r: "Sim. Ao concluir todas as etapas do curso, você recebe o diploma de técnico de nível médio, válido em todo o país. No integrado e na EJATEC, esse mesmo diploma também comprova a conclusão do ensino médio: é um documento só, porque o curso é um só." },
      { p: "Já terminei o ensino médio. Posso fazer um curso técnico?", r: "Sim, na forma subsequente, que é só o curso técnico. <a href=\"onde-estudar.html#forma=subsequente\">Veja as unidades que oferecem o subsequente</a>." },
      { p: "Estou no ensino médio. Posso fazer um técnico ao mesmo tempo?", r: "Sim, na forma concomitante: o técnico é feito em outro turno, com matrícula separada. <a href=\"onde-estudar.html#forma=concomitante\">Veja as unidades que oferecem o concomitante</a>." },
      { p: "Parei de estudar antes de terminar o ensino médio. Tem curso para mim?", r: "Sim. A EJATEC une a Educação de Jovens e Adultos ao curso técnico: você conclui o ensino médio e se forma técnico. <a href=\"onde-estudar.html#forma=ejatec\">Veja as unidades que oferecem a EJATEC</a>." },
      { p: "Qual a diferença entre tempo integral e tempo parcial?", r: "No curso integrado ao ensino médio, o tempo integral tem mais horas por dia na escola (4.000h ou 4.500h nos 3 anos). O tempo parcial ocupa um turno (3.000h). Em <a href=\"onde-estudar.html\">Onde estudar</a>, cada escola mostra qual ela oferta." },
      { p: "O que vou estudar?", r: "As disciplinas de cada curso estão nas estruturas curriculares e nos Projetos Pedagógicos de Curso, em <a href=\"documentos.html#estruturas\">Documentos</a>. Em <a href=\"cursos.html\">Cursos técnicos</a> você vê o que cada técnico faz." },
      { p: "Quem faz o curso técnico pode fazer o Enem e entrar na universidade?", r: "Sim. Quem conclui o integrado ou a EJATEC também conclui o ensino médio e pode fazer o Enem e outros processos seletivos." },
      { p: "Como sei se tem curso técnico na minha cidade?", r: "Em <a href=\"onde-estudar.html\">Onde estudar</a> você busca pela cidade e vê as unidades no mapa. Em 2026, são 145 unidades em 80 municípios." },
      { p: "Como faço a matrícula?", r: "As formas de entrada, o calendário e quem procurar estão em <a href=\"como-entrar.html\">Como entrar</a>. A escola onde você quer estudar também orienta sobre a matrícula." }
    ]
  },
  {
    id: "estagio", nome: "Estágio e trabalho", icone: "duv-estagio",
    perguntas: [
      { p: "Tem estágio no curso técnico?", r: "A prática profissional faz parte da formação: projetos integradores, visitas técnicas, estágio supervisionado e, em algumas escolas, contratos de aprendizagem. Como ela funciona em cada curso está no Projeto Pedagógico de Curso, em <a href=\"documentos.html#ppc\">Documentos</a>." },
      { p: "Todo curso tem estágio obrigatório?", r: "Depende do curso. O Projeto Pedagógico de Curso diz se o estágio é obrigatório e qual a carga horária. Os PPCs estão em <a href=\"documentos.html#ppc\">Documentos</a>." },
      { p: "Como consigo um estágio?", r: "Converse com a coordenação de estágio ou a gestão da sua escola. Os agentes de integração, como Nube, CIEE e IEL, também divulgam vagas. Veja a sua escola em <a href=\"onde-estudar.html\">Onde estudar</a>." },
      { p: "O estágio cria vínculo de emprego?", r: "Não. Quando segue a Lei do Estágio, o estágio é um ato educativo e não cria vínculo de emprego. Na aprendizagem profissional, ao contrário, há contrato de trabalho com carteira assinada." },
      { p: "Quanto tempo pode durar o estágio na mesma empresa?", r: "Até 2 anos na mesma empresa, exceto para estagiários com deficiência." },
      { p: "O estagiário tem férias?", r: "Sim. Em estágios de 1 ano ou mais, o estudante tem direito a 30 dias de recesso, de preferência nas férias escolares. Em estágios mais curtos, o recesso é proporcional." },
      { p: "Minha empresa quer receber estagiários. O que faço?", r: "Fale com a escola mais próxima ou com a SUEP, que articula escolas, empresas e agentes de integração. Mais informações em <a href=\"estagio-trabalho.html\">Estágio e trabalho</a>." }
    ]
  },
  {
    id: "programas", nome: "Programas e cursos curtos", icone: "duv-programas",
    perguntas: [
      { p: "Existem cursos mais curtos, de qualificação profissional?", r: "Sim. Além dos cursos técnicos, há cursos gratuitos de qualificação (FIC) do Pronatec, como os do Mulheres Mil, que a rede estadual executa com as prefeituras. Eles têm editais próprios. Veja em <a href=\"programas.html\">Programas da EPT</a>." },
      { p: "Preciso pagar alguma coisa nos cursos do Pronatec?", r: "Não. Os cursos da Bolsa-Formação, inclusive os do Mulheres Mil, são gratuitos: o MEC paga a instituição ofertante." },
      { p: "Qual a diferença entre o Pronatec e os cursos técnicos da rede estadual?", r: "Os cursos técnicos da rede estadual (integrado, EJATEC, concomitante e subsequente) são a oferta regular das escolas, CEEPs e IERNs. O Pronatec abre vagas pactuadas com o MEC, com editais próprios. A rede estadual faz as duas coisas: oferta os cursos técnicos e executa o Mulheres Mil. Para os cursos técnicos, veja <a href=\"como-entrar.html\">Como entrar</a>." },
      { p: "Curso FIC dá diploma de técnico?", r: "Não. O curso FIC dá certificado de qualificação profissional. O diploma de técnico de nível médio vem dos cursos técnicos, com pelo menos 800 horas." },
      { p: "Homens podem fazer o Mulheres Mil?", r: "O Mulheres Mil é voltado a mulheres. Para os demais públicos, há os cursos técnicos e FIC da Bolsa-Formação." },
      { p: "Estou no ensino médio. Posso fazer um curso do Pronatec?", r: "Sim. A Bolsa-Formação Estudante atende estudantes do ensino médio da rede pública, que fazem o curso técnico em outro turno. Na rede estadual, a forma concomitante funciona do mesmo jeito: <a href=\"onde-estudar.html#forma=concomitante\">veja as unidades que oferecem essa forma</a>." }
    ]
  },
  {
    id: "pe-de-meia", nome: "Pé-de-Meia", icone: "duv-pe-de-meia",
    perguntas: [
      { p: "Onde encontro as regras do Pé-de-Meia?", r: "O Pé-de-Meia é um programa do Ministério da Educação (MEC). Quem pode receber, os valores e as datas de pagamento são definidos pelo MEC e estão na <a href=\"https://www.gov.br/mec/pt-br/pe-de-meia\" target=\"_blank\" rel=\"noopener\">página oficial do Pé-de-Meia</a>. A secretaria da sua escola também orienta os estudantes." }
    ]
  },
  {
    id: "atendimento", nome: "Atendimento", icone: "duv-atendimento",
    perguntas: [
      { p: "Onde tiro outras dúvidas?", r: "Na escola, na DIREC da sua região ou com a SUEP, pelo <a data-email data-email-texto href=\"#\">e-mail</a>." },
      { p: "Onde encontro documentos, como PPCs e legislação?", r: "Em <a href=\"documentos.html\">Documentos</a>: orientações, legislação, estruturas curriculares e Projetos Pedagógicos de Curso, com busca." }
    ]
  }
];
