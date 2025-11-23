/**
 * @module insightsModule
 * @description Módulo para gerar insights pastorais e aprofundados com base nos resultados do quiz.
 */

/**
 * Define os novos níveis de pontuação para uma análise mais granular.
 */
const SCORE_THRESHOLDS = {
  CRITICAL: 4.0,
  MODERATE: 6.0,
  BALANCED: 8.0,
};

/**
 * Matriz de feedback detalhado, com abordagem pastoral e contextualizada para o Brasil.
 */
const DEEP_INSIGHTS = {
  "purpose-identity": {
    strong: {
      title: "Identidade Forte e Propósito Claro",
      message: "Sua alma respira um senso de propósito. Você demonstra uma profunda conexão com quem você é e com o chamado que Deus colocou em seu coração. Essa clareza é um farol, não apenas para você, mas para aqueles ao seu redor. Você vive de dentro para fora, e isso é um testemunho poderoso.",
      actions: [
        "**Mentorize alguém:** Use sua clareza para guiar alguém que se sente perdido.",
        "**Escreva seu manifesto pessoal:** Documente seus valores e a missão que guia sua vida.",
        "**Celebre sua jornada:** Reserve um tempo para agradecer a Deus pelo caminho que te trouxe até aqui.",
      ],
    },
    balanced: {
      title: "Equilibrado, com Pontos de Atenção",
      message: "Você tem uma boa noção de quem é, mas às vezes as tempestades da vida ou as opiniões externas parecem abalar essa fundação. É como conhecer o caminho de casa, mas se distrair com outras paisagens. A voz de Deus te chama de volta ao centro: sua identidade Nele.",
      actions: [
        "**Defina 'não-negociáveis':** Liste 3 valores que você não abrirá mão, não importa a pressão.",
        "**Agende um 'encontro com você mesmo':** Um tempo semanal para refletir e se realinhar, sem distrações.",
        "**Relembre suas vitórias:** Anote 5 momentos em que você agiu alinhado com seus valores e sentiu paz.",
      ],
    },
    moderate: {
      title: "Desequilíbrio Moderado",
      message: "Há uma tensão visível em sua alma. Um lado seu anseia por significado, enquanto o outro se sente preso a uma rotina ou a expectativas que não são suas. Esse conflito consome energia e alegria. Lembre-se que você não foi criado para viver uma vida que não te cabe.",
      actions: [
        "**Faça um 'detox de opiniões':** Passe 48 horas sem pedir conselhos ou validação externa para suas decisões.",
        "**Experimente algo novo:** Dedique duas horas a um hobby que você abandonou ou sempre quis tentar.",
        "**Converse com um mentor:** Busque alguém maduro na fé para te ajudar a discernir sua verdadeira identidade.",
      ],
    },
    critical: {
      title: "Ponto Crítico de Identidade",
      message: "Sua pontuação revela uma dor profunda, a dor de se sentir perdido, como um barco sem leme. A sensação de não saber quem você é ou para onde está indo pode ser paralisante. Mas ouça: mesmo no caos, sua identidade de filho(a) amado(a) de Deus permanece intacta. É hora de se agarrar a essa verdade.",
      actions: [
        "**Afirme sua identidade em voz alta:** Declare diariamente: 'Eu sou filho(a) amado(a) de Deus, e meu valor não depende do meu desempenho'.",
        "**Liste 3 coisas que você sabe que NÃO é:** Começar pela negação pode ajudar a limpar o terreno para a verdade.",
        "**Busque ajuda profissional e pastoral:** Um terapeuta cristão ou um pastor pode ser um guia essencial nesta jornada de redescoberta.",
      ],
    },
  },
  "relationships-family": {
    strong: {
      title: "Conexões Fortes e Saudáveis",
      message: "Seus relacionamentos são uma fonte de vida e força. Você cultiva e protege seus laços com sabedoria, refletindo o amor e a graça que vêm do Pai. Suas conexões são um lugar de segurança e cura, um verdadeiro oásis em meio ao deserto deste mundo.",
      actions: [
        "**Planeje uma 'celebração de gratidão':** Organize um jantar ou encontro para honrar as pessoas que te sustentam.",
        "**Seja uma ponte de reconciliação:** Use sua habilidade para ajudar a restaurar um relacionamento quebrado ao seu redor.",
        "**Ensine o que você pratica:** Compartilhe com alguém mais jovem seus princípios para construir relacionamentos saudáveis.",
      ],
    },
    balanced: {
      title: "Equilibrado, com Pontos de Atenção",
      message: "Você valoriza seus relacionamentos, mas a correria do dia a dia ou conflitos não resolvidos por vezes criam distância. O amor existe, mas a intimidade pode estar enfraquecida. É preciso intencionalidade para não deixar que o que é importante se perca no que é urgente.",
      actions: [
        "**Estabeleça uma 'noite de conexão':** Uma noite por semana (ou quinzena) dedicada a conversas de coração, sem telas.",
        "**Peça perdão ou perdoe:** Identifique um pequeno ressentimento que está no caminho e tome a iniciativa de liberar ou pedir perdão.",
        "**Faça uma pergunta profunda:** Em vez de 'tudo bem?', pergunte a alguém que você ama: 'Como está seu coração de verdade?'.",
      ],
    },
    moderate: {
      title: "Desequilíbrio Moderado",
      message: "A solidão parece te visitar mesmo quando você está rodeado de pessoas. Há uma sensação de desconexão, de que as conversas são superficiais e o apoio é condicional. Essa sede de pertencimento é legítima e aponta para a necessidade de buscar vínculos mais autênticos.",
      actions: [
        "**Avalie seu círculo:** Identifique um relacionamento que drena sua energia e estabeleça limites saudáveis.",
        "**Invista em uma amizade promissora:** Chame para um café aquela pessoa com quem você sente uma conexão genuína.",
        "**Seja vulnerável primeiro:** Compartilhe um sentimento ou uma luta com alguém de confiança. A vulnerabilidade gera intimidade.",
      ],
    },
    critical: {
      title: "Ponto Crítico nos Relacionamentos",
      message: "Sua pontuação reflete um profundo estado de isolamento ou dor relacional. Feridas abertas, traições ou um histórico de abandono podem ter criado muros ao redor do seu coração. Saiba que o desejo de se proteger é natural, mas você foi criado para a comunhão. A cura é possível.",
      actions: [
        "**Busque um grupo de apoio ou célula:** Encontrar um ambiente seguro é o primeiro passo para reconstruir a confiança.",
        "**Leia um livro sobre limites nos relacionamentos:** Entender como dizer 'não' é fundamental para a cura.",
        "**Considere terapia familiar ou de casal:** Um profissional pode mediar conversas difíceis e guiar o processo de cura.",
      ],
    },
  },
  "work-leadership-finance": {
    strong: {
      title: "Liderança e Mordomia Excelentes",
      message: "Você entende que seu trabalho e suas finanças são uma extensão do seu propósito e uma ferramenta para o Reino. Você lidera com integridade e administra seus recursos com sabedoria e generosidade, gerando frutos que vão muito além do lucro material.",
      actions: [
        "**Crie um 'fundo de generosidade':** Separe uma porcentagem de seus ganhos para investir em missões ou abençoar pessoas inesperadamente.",
        "**Desenvolva um novo líder:** Identifique alguém com potencial e invista seu tempo para treiná-lo e capacitá-lo.",
        "**Compartilhe seu testemunho:** Sua jornada de sucesso e fidelidade pode inspirar muitos. Não a guarde para si.",
      ],
    },
    balanced: {
      title: "Equilibrado, com Pontos de Atenção",
      message: "Você é competente e responsável, mas pode haver uma desconexão entre seu trabalho diário e um senso maior de propósito. Nas finanças, você paga as contas, mas talvez não sinta a liberdade e a paz que uma mordomia alinhada com Deus pode trazer.",
      actions: [
        "**Faça um 'orçamento de propósito':** Além de despesas, mapeie como suas finanças podem servir a seus valores e ao Reino.",
        "**Encontre significado na tarefa:** Ore antes de começar a trabalhar e peça a Deus para te mostrar o impacto eterno de suas tarefas diárias.",
        "**Estude sobre finanças à luz da Bíblia:** Busque cursos ou livros que te ajudem a construir uma perspectiva de mordomia.",
      ],
    },
    moderate: {
      title: "Desequilíbrio Moderado",
      message: "O peso do trabalho e das preocupações financeiras parece constante. A sensação é de estar sempre 'correndo atrás', o que gera ansiedade e impede um planejamento de longo prazo. O trabalho pode ter se tornado apenas um meio de sobrevivência, e não de realização.",
      actions: [
        "**Automatize sua generosidade e seus investimentos:** Configure transferências automáticas, mesmo que pequenas. A disciplina gera paz.",
        "**Busque aconselhamento financeiro:** Um mentor ou consultor pode te ajudar a criar um plano para sair das dívidas e prosperar.",
        "**Redefina 'sucesso':** Escreva o que uma vida profissional e financeira de sucesso significa para você, além do dinheiro.",
      ],
    },
    critical: {
      title: "Ponto Crítico Profissional e Financeiro",
      message: "A angústia nesta área é palpável. Seja pelo desemprego, por dívidas esmagadoras ou por um trabalho que viola seus valores, a pressão é imensa. É vital lembrar que sua identidade não é seu cargo ou seu saldo bancário. Deus é seu provedor, e Ele não te abandonou nesta crise.",
      actions: [
        "**Dê o primeiro passo, por menor que seja:** Atualize seu currículo, faça uma ligação para renegociar uma dívida, peça ajuda.",
        "**Cerque-se de fé e esperança:** Conecte-se com pessoas que possam orar com você e te lembrar das promessas de Deus.",
        "**Busque ajuda prática e urgente:** Procure organizações da igreja ou da comunidade que oferecem apoio profissional e financeiro.",
      ],
    },
  },
  "spirituality-god-life": {
    strong: {
      title: "Intimidade e Vida Espiritual Vibrante",
      message: "Sua conexão com Deus é a âncora da sua alma. Você não apenas conhece a Deus, mas caminha com Ele. Sua vida de oração, leitura da Palavra e comunhão são fontes constantes de força, sabedoria e paz. Sua espiritualidade não é uma religião, mas um relacionamento vivo.",
      actions: [
        "**Experimente uma nova disciplina espiritual:** Jejum, silêncio, oração contemplativa. Aprofunde ainda mais suas raízes.",
        "**Lidere um grupo de estudo bíblico ou oração:** Transborde para outros a riqueza que você tem recebido.",
        "**Planeje um retiro espiritual:** Separe um ou dois dias para se desconectar do mundo e se conectar exclusivamente com o Pai.",
      ],
    },
    balanced: {
      title: "Equilibrado, com Pontos de Atenção",
      message: "Sua fé é sincera e fundamentada, mas a rotina pode ter tornado sua caminhada com Deus mais morna. Você cumpre suas 'obrigações' espirituais, mas talvez sinta falta daquele 'primeiro amor', da paixão e da novidade de vida. Deus te convida a sair do piloto automático.",
      actions: [
        "**Mude sua rotina devocional:** Troque o horário, o local, ou o método. Leia um livro diferente da Bíblia, ouça a Palavra em áudio.",
        "**Faça uma 'caminhada de oração':** Ore enquanto caminha na natureza, observando a criação de Deus.",
        "**Sirva em uma nova área na sua igreja:** Sair da zona de conforto pode reacender a paixão espiritual.",
      ],
    },
    moderate: {
      title: "Desequilíbrio Moderado",
      message: "A dúvida e o desânimo parecem ter se instalado em seu coração. Talvez uma oração não respondida, uma decepção com a igreja ou o peso das lutas tenham criado uma distância de Deus. Você crê, mas a alegria da salvação parece distante. Deus não se ofende com suas dúvidas, Ele te convida a trazê-las a Ele.",
      actions: [
        "**Escreva uma carta honesta para Deus:** Coloque toda a sua dor, raiva e frustração no papel, sem censura.",
        "**Leia os Salmos de lamento:** Veja como Davi e outros homens de Deus lidaram com a angústia e a dúvida.",
        "**Converse com um líder espiritual maduro:** Compartilhar seu fardo com alguém que já passou por desertos pode ser libertador.",
      ],
    },
    critical: {
      title: "Ponto Crítico na Fé",
      message: "Sua pontuação aponta para um deserto espiritual profundo. A sensação pode ser de abandono, silêncio e escuridão. A fé que um dia te sustentou parece ter desaparecido. Esta é a 'noite escura da alma'. Saiba que, mesmo que você não O sinta, Deus está mais perto do que nunca, te segurando no silêncio.",
      actions: [
        "**Pare de 'tentar' sentir algo:** Apenas se apresente a Deus, em silêncio, por 5 minutos diários. Sua presença é o suficiente.",
        "**Agarre-se a uma única promessa:** Escolha um versículo como 'Nunca te deixarei, nem te desampararei' e repita-o como uma âncora.",
        "**Permita que outros 'carreguem' sua fé por você:** Peça a amigos de confiança que orem e creiam por você enquanto você não consegue.",
      ],
    },
  },
};

/**
 * Gera insights com base na pontuação, usando a nova matriz de feedback.
 */
export function generateInsights(areaScores, areas) {
  const insights = {};

  for (const area of areas) {
    const scoreData = areaScores[area.code];
    const insightMatrix = DEEP_INSIGHTS[area.code];

    if (!scoreData || scoreData.count === 0 || !insightMatrix) {
      continue;
    }

    const averageScore = scoreData.total / scoreData.count;
    let level;

    if (averageScore < SCORE_THRESHOLDS.CRITICAL) {
      level = "critical";
    } else if (averageScore < SCORE_THRESHOLDS.MODERATE) {
      level = "moderate";
    } else if (averageScore < SCORE_THRESHOLDS.BALANCED) {
      level = "balanced";
    } else {
      level = "strong";
    }

    const template = insightMatrix[level];
    if (template) {
      insights[area.code] = {
        title: template.title,
        message: template.message,
        actions: template.actions,
      };
    }
  }

  return insights;
}