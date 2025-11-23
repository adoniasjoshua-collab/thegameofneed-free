# -*- coding: utf-8 -*-
import json
from pathlib import Path


def need(pain, risk, escapes):
    return {"pain": pain, "risk": risk, "escapes": escapes}


areas = {
    "vida-espiritual": {
        "nome": "Vida Espiritual & Propósito Pessoal",
        "needs": {
            "certainty": need(
                "Você ama ao Senhor, mas sua rotina espiritual é irregular. Orações apressadas e leituras feitas correndo deixam sua fé sem base.",
                "Sem constância devocional, qualquer notícia ruim derruba sua confiança e sua casa deixa de enxergar você como referência espiritual.",
                [
                    "Consumir cultos on-line em paralelo com outras tarefas e não praticar nada.",
                    "Encher a agenda ministerial para evitar silêncio e confronto interior.",
                    "Correr atrás de profecias alheias em vez de construir intimidade pessoal com Deus.",
                ],
            ),
            "variety": need(
                "Seu relacionamento com Deus ficou previsível, quase mecânico. Você repete a mesma oração, o mesmo louvor e termina vazio.",
                "Quando a espiritualidade vira tédio, o coração procura emoção em distrações que secam a alma.",
                [
                    "Mudar de igreja a cada desconforto buscando novidades.",
                    "Trocar devocional por vídeos motivacionais rápidos.",
                    "Brincar com doutrinas estranhas apenas para sentir adrenalina.",
                ],
            ),
            "significance": need(
                "Você serve muito, porém sente que ninguém percebe o que faz. Parece que sua fé não transforma nada ao redor.",
                "Esse sentimento rouba identidade, gera inveja de outros ministérios e a ideia de largar o chamado fica forte.",
                [
                    "Montar um personagem espiritual nas redes para ser notado.",
                    "Disputar microfone, cargos ou visibilidade.",
                    "Ficar em casa reclamando que ninguém reconhece sua entrega.",
                ],
            ),
            "connection": need(
                "Os relacionamentos na igreja estão superficiais. Você lidera gente, mas não abre o coração para ninguém.",
                "Sem cobertura e confissão, qualquer tentação ganha força e sua família percebe o distanciamento.",
                [
                    "Participar só de transmissões on-line e evitar célula presencial.",
                    "Fingir que está tudo bem para não pedir ajuda.",
                    "Criar panelinhas familiares dentro da igreja e excluir quem pensa diferente.",
                ],
            ),
            "growth": need(
                "Seu estudo bíblico virou repetição de frases prontas. Falta mentoria e aplicação prática.",
                "Sem aprofundar na Palavra, você ensina superficialidades e fica vulnerável a qualquer vento de doutrina.",
                [
                    "Comprar cursos e nunca terminar.",
                    "Colecionar frases de efeito no lugar de reflexão profunda.",
                    "Criticar quem estuda mais para justificar a própria estagnação.",
                ],
            ),
            "contribution": need(
                "Você diz sim para tudo, se sobrecarrega e não prepara ninguém para assumir junto.",
                "O resultado é burnout ministerial, ressentimento com a igreja e sua família pagando a conta.",
                [
                    "Assumir todas as tarefas para manter controle.",
                    "Aceitar convites por culpa, não por direção.",
                    "Ficar só na intercessão e nunca ir ao campo de ação.",
                ],
            ),
        },
    },
    "casamento": {
        "nome": "Casamento / Relacionamento Amoroso",
        "needs": {
            "certainty": need(
                "Promessas não são cumpridas, contas atrasam e toda conversa séria termina em briga ou silêncio.",
                "Sem previsibilidade, o casal cria guerras frias, dorme mal e abre espaço para traições emocionais.",
                [
                    "Esconder gastos ou fazer compras por vingança.",
                    "Ficar grudado no celular para evitar diálogo.",
                    "Fingir que está tudo bem apenas para não discutir a relação.",
                ],
            ),
            "variety": need(
                "A rotina virou planilha de boletos. Não há humor, toque espontâneo nem experiências novas juntos.",
                "O desejo esfria, outros ambientes parecem mais interessantes e o casamento fica vulnerável.",
                [
                    "Buscar atenção em redes sociais ou conversas escondidas.",
                    "Enterrar os próprios sonhos para não gerar conflito.",
                    "Repetir sempre os mesmos programas sem presença real.",
                ],
            ),
            "significance": need(
                "Nenhuma conquista é celebrada em dupla. Você se sente invisível dentro da própria casa.",
                "Surge a ideia de que seria melhor sozinho, alimentando comparações e ligações externas.",
                [
                    "Postar vida perfeita para colher elogios de fora.",
                    "Usar os filhos como escudo para não mostrar vulnerabilidade.",
                    "Atacar o cônjuge para provar valor pessoal.",
                ],
            ),
            "connection": need(
                "As conversas viraram recados logísticos. O toque é raro e condicionado.",
                "Amizades recebem o carinho que deveria ficar em casa e o casal passa a viver como colegas.",
                [
                    "Dormir em horários opostos para evitar aproximação.",
                    "Levar todas as discussões para parentes ou redes sociais.",
                    "Usar ironia e piadas ácidas como defesa.",
                ],
            ),
            "growth": need(
                "Cada um estuda, trabalha e cresce sozinho. Não existem planos para o futuro em comum.",
                "Vocês viram sócios de aluguel e não parceiros de vida; qualquer crise financeira ou emocional separa ainda mais.",
                [
                    "Criticar o ritmo do outro em vez de oferecer suporte.",
                    "Investir apenas na carreira individual.",
                    "Acreditar que casamento bom se sustenta no piloto automático.",
                ],
            ),
            "contribution": need(
                "Vocês quase não servem juntos. Cada um socorre a família, igreja ou amigos do seu jeito.",
                "Os filhos recebem mensagens confusas e o legado conjugal fica fraco.",
                [
                    "Usar voluntariado como fuga para evitar conversa difícil.",
                    "Competir para ver quem ajuda mais.",
                    "Concluir que amar em silêncio já basta e não agir em conjunto.",
                ],
            ),
        },
    },
    "vida-espiritual-do-casal": {
        "nome": "Vida Espiritual do Casal",
        "needs": {
            "certainty": need(
                "Devocional juntos é raro. Cada um ora sozinho quando sobra tempo.",
                "Sem cobrirem a casa espiritualmente, qualquer luta vira motivo para apontar o dedo.",
                [
                    "Assistir culto no mesmo sofá enquanto cada um fica no celular.",
                    "Falar de Deus apenas quando há briga.",
                    "Acreditar que o casamento já garante proteção por si só.",
                ],
            ),
            "variety": need(
                "Os momentos espirituais são previsíveis e frios. Vocês repetem o mesmo roteiro sem emoção.",
                "Quando espiritualidade vira obrigação, o casal associa buscar a Deus a tédio e se distancia.",
                [
                    "Consumir conteúdos diferentes e nunca conversar sobre o que aprenderam.",
                    "Buscar experiências esotéricas apenas para sentir algo.",
                    "Seguir o mesmo script com medo de parecer fanatismo.",
                ],
            ),
            "significance": need(
                "Parece que Deus usa cada um em missões diferentes. Vocês não sentem impacto como dupla.",
                "Propósitos desalinhados afastam o casal e o lar perde identidade espiritual.",
                [
                    "Competir para ver quem ora mais ou serve mais.",
                    "Postar espiritualidade nas redes e esquecer a intimidade real.",
                    "Esconder sonhos ministeriais para evitar discussão.",
                ],
            ),
            "connection": need(
                "As orações em casal são mecânicas. Falta confissão e acolhimento.",
                "Segredos emocionais crescem, criam ressentimento e esfriam a admiração.",
                [
                    "Usar versículos como arma durante discussões.",
                    "Transferir toda responsabilidade de cuidado para o pastor.",
                    "Rezar frases decoradas apenas para cumprir tabela.",
                ],
            ),
            "growth": need(
                "Não existe plano espiritual conjunto nem mentores acompanhando.",
                "A fé do casal fica infantil, vulnerável a fofocas e interferências externas.",
                [
                    "Participar de retiros separados e não compartilhar aprendizados.",
                    "Focar apenas nas demandas dos filhos.",
                    "Achar que ir a mais um culto resolve a estagnação.",
                ],
            ),
            "contribution": need(
                "Vocês servem em ministérios diferentes e raramente alinham agenda.",
                "A igreja deixa de ver o casal como referência e o cansaço chega rápido.",
                [
                    "Aceitar convites sem consultar o outro.",
                    "Criticar o serviço do cônjuge em público.",
                    "Ficar só intercedendo e nunca agir lado a lado.",
                ],
            ),
        },
    },
    "sexualidade": {
        "nome": "Conexão, Intimidade & Sexualidade (Casais)",
        "needs": {
            "certainty": need(
                "Você nunca sabe quando o outro está disponível. Qualquer tentativa vira um teste ou cobrança.",
                "A cama deixa de ser lugar de descanso e vira tribunal de desempenho.",
                [
                    "Inventar desculpas físicas para fugir do encontro.",
                    "Recorrer escondido à pornografia para aliviar tensão.",
                    "Cumprir o ato sexual como obrigação conjugal.",
                ],
            ),
            "variety": need(
                "O roteiro íntimo é sempre o mesmo, sem conversa nem carinho prolongado.",
                "O desejo despenca e a mente passa a buscar estímulos em outros lugares.",
                [
                    "Consumir conteúdo erótico para sentir novidade.",
                    "Focar em fantasias individuais sem compartilhar com o cônjuge.",
                    "Recusar experimentar algo simples por vergonha ou culpa.",
                ],
            ),
            "significance": need(
                "Você não se sente escolhido(a) ou admirado(a) pelo parceiro.",
                "A autoestima despenca e cada encontro vira prova de valor pessoal.",
                [
                    "Comparar o relacionamento com experiências antigas.",
                    "Usar o corpo como moeda de troca para conseguir algo.",
                    "Desligar-se emocionalmente para não se frustrar.",
                ],
            ),
            "connection": need(
                "O toque fora do quarto sumiu e falar sobre prazer parece tabu.",
                "Cada um busca carinho em filhos, amigos ou telas e o casal se fragiliza.",
                [
                    "Lotar a agenda para evitar intimidade.",
                    "Fazer piadas agressivas sobre sexo.",
                    "Ficar no celular até pegar no sono.",
                ],
            ),
            "growth": need(
                "Vocês não estudam sobre sexualidade saudável. Tabus antigos continuam ditando as regras.",
                "Erros se repetem, traumas reabrem e o casal trata intimidade como assunto proibido.",
                [
                    "Culpar a criação religiosa por toda dificuldade e não buscar ajuda.",
                    "Recusar terapia sexual por vergonha.",
                    "Achar que a idade justifica a falta de cuidado com o corpo e com o outro.",
                ],
            ),
            "contribution": need(
                "Satisfazer o outro não é prioridade. Depois do ato, cada um vai para um canto.",
                "O sexo perde poder de reconciliação e aumenta o distanciamento emocional.",
                [
                    "Contar apenas o próprio orgasmo.",
                    "Chantagear emocionalmente com intimidade.",
                    "Ignorar a dimensão espiritual do encontro conjugal.",
                ],
            ),
        },
    },
    "familia": {
        "nome": "Família & Convivência Doméstica",
        "needs": {
            "certainty": need(
                "Regras mudam conforme o humor de quem manda. As crianças não sabem o que de fato vale.",
                "A casa vive tensa, filhos crescem inseguros e os adultos querem ficar longe do lar.",
                [
                    "Gritar para impor respeito em vez de estabelecer combinados.",
                    "Delegar toda disciplina para escola ou igreja.",
                    "Fingir que não viu para evitar conflito.",
                ],
            ),
            "variety": need(
                "Tudo virou tarefa e cobrança. Falta leveza, humor e experiências em família.",
                "Cada um busca alegria fora, o lar perde brilho e a casa parece hotel.",
                [
                    "Encher a agenda com compromissos que separam a família.",
                    "Usar telas como babá permanente.",
                    "Recusar novas tradições por preguiça ou medo de bagunça.",
                ],
            ),
            "significance": need(
                "Quem cuida sente que ninguém valoriza e acumula mágoa.",
                "Cooperação desaparece e qualquer favor vira briga.",
                [
                    "Cobrar gratidão o tempo todo.",
                    "Publicar sacrifícios nas redes esperando reconhecimento.",
                    "Viver como mártir para ser notado.",
                ],
            ),
            "connection": need(
                "Cada um trancado no próprio quarto, conversando apenas por mensagem.",
                "A casa vira pensionato, não refúgio.",
                [
                    "Usar sarcasmo para encerrar assuntos sensíveis.",
                    "Chamar todos de dramáticos quando alguém sente.",
                    "Evitar refeições em conjunto.",
                ],
            ),
            "growth": need(
                "Não existem rituais de leitura, estudo ou mentoria entre gerações.",
                "Os filhos aprendem valores apenas fora de casa e repetem padrões frágeis.",
                [
                    "Terceirizar toda a formação para telas ou escola.",
                    "Culpar a adolescência por qualquer atitude.",
                    "Dizer que falta tempo para ensinar pelo exemplo.",
                ],
            ),
            "contribution": need(
                "A família só ajuda quando alguém implora. Falta cultura de serviço em casa.",
                "Egoísmo vira padrão e ninguém desenvolve empatia.",
                [
                    "Doar apenas itens velhos para aliviar culpa.",
                    "Comparar a própria casa com outras em vez de agir.",
                    "Prometer projetos sociais que nunca saem do papel.",
                ],
            ),
        },
    },
    "financas": {
        "nome": "Finanças & Segurança Material",
        "needs": {
            "certainty": need(
                "Entradas e saídas mudam todo mês. Você depende de bicos e favores para fechar as contas.",
                "Sem plano financeiro, nome sujo e juros altos viram rotina e a casa fica refém do medo.",
                [
                    "Fazer novo empréstimo para pagar o anterior.",
                    "Dizer que Deus proverá e nunca montar planilha.",
                    "Evitar olhar o extrato para não encarar os números.",
                ],
            ),
            "variety": need(
                "Falta criatividade para gerar renda saudável. Sempre que surge algo novo você acredita que é golpe.",
                "O medo paralisa, você cai em promessas milagrosas ou abandona ideias boas antes de testar.",
                [
                    "Entrar em pirâmides financeiras por impulso.",
                    "Comprar curso mágico e não aplicar nada.",
                    "Desistir de projetos que já deram certo porque perdeu o encanto inicial.",
                ],
            ),
            "significance": need(
                "Você trabalha muito e ainda sente que não entrega valor. A síndrome do impostor domina.",
                "Aceitar propostas mal pagas vira padrão e sua autoestima financeira despenca.",
                [
                    "Comprar coisas caras para provar status.",
                    "Comparar salário com colegas em vez de negociar.",
                    "Negar pedidos de reajuste com medo de parecer interesseiro.",
                ],
            ),
            "connection": need(
                "Dinheiro virou assunto proibido em casa ou na empresa. Toda conversa termina em briga.",
                "Parceiros perdem confiança e começam a esconder gastos.",
                [
                    "Fazer compras secretas.",
                    "Usar silêncio como punição financeira.",
                    "Transferir toda responsabilidade para outra pessoa.",
                ],
            ),
            "growth": need(
                "Você não estuda investimentos, organização fiscal ou gestão.",
                "O dinheiro evapora com inflação e oportunidades passam enquanto você improvisa.",
                [
                    "Seguir dicas aleatórias do TikTok.",
                    "Dizer que não leva jeito com números.",
                    "Deixar impostos para a última hora.",
                ],
            ),
            "contribution": need(
                "Generosidade depende do humor ou da sobra. Você doa apenas quando tudo está resolvido.",
                "Fechar o coração reduz conexões, oportunidades e favor.",
                [
                    "Doar só quando existe campanha emocionante.",
                    "Prometer ajuda a parentes e sumir.",
                    "Esperar ficar rico para contribuir com algo real.",
                ],
            ),
        },
    },
    "trabalho": {
        "nome": "Trabalho, Carreira & Negócios",
        "needs": {
            "certainty": need(
                "Metas mudam a cada dia e você vive apagando incêndios. Falta clareza do que importa.",
                "A equipe perde confiança e sua imagem fica instável no mercado.",
                [
                    "Aceitar todas as demandas para parecer útil.",
                    "Esconder-se atrás de e-mails e burocracias.",
                    "Culpar o mercado por qualquer atraso.",
                ],
            ),
            "variety": need(
                "Sua rotina virou um looping de reuniões e planilhas. Criatividade está sufocada.",
                "Sem estímulo novo, você perde competitividade e começa a buscar distrações.",
                [
                    "Trocar de emprego sem estratégia apenas para mudar de ares.",
                    "Lançar vários projetos e largar todos antes da metade.",
                    "Gastar horas com tarefas irrelevantes para fugir do essencial.",
                ],
            ),
            "significance": need(
                "Suas entregas passam despercebidas e você sente que não deixa marca.",
                "Acomodação toma conta e promoções deixam de acontecer.",
                [
                    "Falar mal da empresa para se defender.",
                    "Criar um personagem arrogante para se impor.",
                    "Buscar validação apenas nas redes sociais.",
                ],
            ),
            "connection": need(
                "Networking virou troca fria de cartões. Você trabalha isolado.",
                "Sem aliados, bons projetos não sustentam e portas se fecham.",
                [
                    "Ficar trancado no home office, evitando conversar.",
                    "Participar apenas de grupos que pensam igual.",
                    "Usar fofoca para tentar pertencer.",
                ],
            ),
            "growth": need(
                "Não existe plano de carreira, mentoria nem feedback verdadeiro.",
                "Competências ficam ultrapassadas e conflitos aumentam.",
                [
                    "Comprar cursos e nunca aplicar nada.",
                    "Esperar reconhecimento para só então estudar.",
                    "Culpar RH por todo atraso.",
                ],
            ),
            "contribution": need(
                "Você entrega o mínimo e não desenvolve ninguém ao redor.",
                "A equipe fica dependente e sua marca pessoal se apaga.",
                [
                    "Delegar apenas tarefas ruins.",
                    "Fazer tudo sozinho para parecer indispensável.",
                    "Confundir doação com hora extra sem propósito.",
                ],
            ),
        },
    },
    "saude-emocional": {
        "nome": "Saúde Emocional & Mentalidade",
        "needs": {
            "certainty": need(
                "Seu humor é uma montanha-russa. Basta uma mensagem para o dia desabar.",
                "Ansiedade e apatia roubam relacionamentos e produtividade.",
                [
                    "Automedicar-se sem acompanhamento profissional.",
                    "Encher a agenda para não sentir o que incomoda.",
                    "Dizer \"sou assim mesmo\" e se conformar.",
                ],
            ),
            "variety": need(
                "Você busca dopamina em comida, compras ou telas o tempo todo.",
                "O corpo paga a conta e a mente fica dependente de estímulos superficiais.",
                [
                    "Virar noites rolando o feed.",
                    "Assumir muitos desafios e abandonar todos na metade.",
                    "Fugir de atividades simples como caminhar ao ar livre.",
                ],
            ),
            "significance": need(
                "Você sente que ninguém entende sua dor e se considera invisível.",
                "Isolamento e vitimismo derrubam projetos importantes.",
                [
                    "Comparar traumas para vencer discussões.",
                    "Romantizar sofrimento nas redes sociais.",
                    "Desacreditar elogios sinceros e duvidar de qualquer apoio.",
                ],
            ),
            "connection": need(
                "Pedir ajuda parece fraqueza, então você some por dias.",
                "Explosões afastam justamente quem queria estar por perto.",
                [
                    "Sumir das mensagens quando é confrontado.",
                    "Fazer piada com a própria dor para evitar conversa séria.",
                    "Criar dependências emocionais repentinas.",
                ],
            ),
            "growth": need(
                "Você não monitora emoções nem progresso terapêutico. Sem indicadores, repete os mesmos ciclos.",
                "Recaídas viram padrão e a culpa aumenta.",
                [
                    "Apagar e instalar aplicativos toda semana na tentativa de recomeçar.",
                    "Trocar uma compulsão por outra sem tratar a raiz.",
                    "Consumir conteúdos sobre disciplina sem aplicar nada.",
                ],
            ),
            "contribution": need(
                "Suas vitórias pessoais não chegam a ninguém. Testemunhos ficam engavetados.",
                "Outras pessoas seguem sofrendo sem saber que você pode apoiá-las.",
                [
                    "Falar apenas em anonimato, sem se abrir com pessoas reais.",
                    "Exagerar histórias e depois desaparecer.",
                    "Esperar ficar 100% curado para começar a ajudar.",
                ],
            ),
        },
    },
    "habitos-vicios": {
        "nome": "Hábitos, Telas & Vícios Modernos",
        "needs": {
            "certainty": need(
                "Você promete mudar, mas sempre volta ao mesmo ciclo. Externaliza força de vontade e nunca cria estrutura.",
                "Sem limites claros, recaídas ficam mais intensas e relacionamentos perdem confiança.",
                [
                    "Trocar sono por jogos, séries ou rolagem infinita.",
                    "Justificar recaídas com desculpas espirituais.",
                    "Mentir dizendo que consegue parar quando quiser.",
                ],
            ),
            "variety": need(
                "Você precisa de estímulo o tempo todo e abandona qualquer prática profunda.",
                "Nenhum projeto dura mais do que alguns minutos e a mente busca doses de prazer cada vez mais fortes.",
                [
                    "Consumir conteúdos cada vez mais pesados para sentir algo.",
                    "Começar dezenas de hobbies e não concluir nenhum.",
                    "Fugir de ambientes silenciosos por não suportar ficar consigo mesmo.",
                ],
            ),
            "significance": need(
                "A vergonha das recaídas faz você acreditar que é caso perdido.",
                "A identidade se mistura ao vício e contamina todas as áreas.",
                [
                    "Usar humor para disfarçar dependências.",
                    "Postar indiretas para ser notado e receber pena.",
                    "Culpar família ou igreja pela falta de apoio.",
                ],
            ),
            "connection": need(
                "Você troca gente por tela e prefere interagir com algoritmos.",
                "A sensibilidade emocional morre e o toque real começa a incomodar.",
                [
                    "Ficar apenas em grupos virtuais e abandonar amigos reais.",
                    "Criar perfis secretos para se esconder.",
                    "Entrar em relacionamentos apenas para camuflar o vício.",
                ],
            ),
            "growth": need(
                "Não existe acompanhamento sério. Sem métricas, você repete a mesma sequência de tentativa e erro.",
                "A recaída vira estilo de vida e a culpa cresce.",
                [
                    "Apagar e reinstalar aplicativos toda semana.",
                    "Substituir uma compulsão por outra achando que resolveu.",
                    "Consumir conteúdo sobre disciplina, mas não pedir ajuda prática.",
                ],
            ),
            "contribution": need(
                "Cada vitória fica guardada e ninguém aprende com sua história.",
                "Outros que enfrentam o mesmo desafio não recebem coragem e permanecem presos.",
                [
                    "Compartilhar apenas em fóruns anônimos.",
                    "Aumentar relatos para parecer um herói e depois sumir.",
                    "Esperar estar perfeito para ajudar quem ainda está caído.",
                ],
            ),
        },
    },
    "produtividade": {
        "nome": "Produtividade, Disciplina & Rotina",
        "needs": {
            "certainty": need(
                "Você vive reagindo aos pedidos dos outros. Cada urgência invade a agenda.",
                "Metas não se cumprem, o sentimento de culpa trava novos planos e você se vê sempre atrasado.",
                [
                    "Criar listas enormes e não executar.",
                    "Culpar o relógio e dizer que o dia precisava de 30 horas.",
                    "Organizar a mesa para evitar começar o essencial.",
                ],
            ),
            "variety": need(
                "Para fugir do tédio, você muda tudo de uma vez e não firma nenhum hábito.",
                "Sem consistência, o caos volta em poucos dias.",
                [
                    "Comprar um planner novo todo mês.",
                    "Abandonar um método antes de completar um ciclo.",
                    "Buscar motivação somente quando há novidade.",
                ],
            ),
            "significance": need(
                "Você não enxerga sentido no que faz. Trabalha apenas para apagar incêndio.",
                "A síndrome do impostor cresce e a qualidade cai.",
                [
                    "Comparar resultados com influenciadores irreais.",
                    "Pedir validação a cada tarefa para se sentir visto.",
                    "Fugir para redes sociais quando sente pressão.",
                ],
            ),
            "connection": need(
                "Para entregar, você se isola e deixa de construir alianças.",
                "Sem rede de apoio, qualquer queda derruba a agenda inteira.",
                [
                    "Recusar ajuda para não precisar explicar processos.",
                    "Criticar o ritmo alheio para justificar o próprio.",
                    "Prometer presença só depois que tudo se ajeitar.",
                ],
            ),
            "growth": need(
                "Você apenas executa e nunca revisa processos.",
                "O trabalho fica datado e você se torna facilmente substituível.",
                [
                    "Dizer que \"sempre fiz assim\" e não testar melhorias.",
                    "Colecionar cursos de produtividade sem aplicar.",
                    "Caçar hacks milagrosos em vez de melhorar o básico.",
                ],
            ),
            "contribution": need(
                "Você guarda aprendizados e não compartilha atalhos com o time.",
                "A equipe depende eternamente de você e o cansaço aumenta.",
                [
                    "Esconder processos para parecer indispensável.",
                    "Fazer tudo sozinho para garantir controle.",
                    "Ajudar apenas quando recebe elogio imediato.",
                ],
            ),
        },
    },
    "autoestima": {
        "nome": "Autoestima, Identidade & Significado Pessoal",
        "needs": {
            "certainty": need(
                "Sua autoimagem muda conforme elogios ou críticas. Você se adapta para caber em qualquer ambiente.",
                "Decisões passam a ser tomadas para agradar, não por convicção.",
                [
                    "Virar camaleão social para ser aceito.",
                    "Prometer além do que consegue e depois sumir.",
                    "Evitar riscos por medo de parecer ridículo.",
                ],
            ),
            "variety": need(
                "Você busca validação em experiências superficiais.",
                "Nunca aprofunda em nada e vive de comparação.",
                [
                    "Mudar o visual toda semana para sentir novidade.",
                    "Seguir modinhas motivacionais sem filtrar.",
                    "Expor vulnerabilidades só para ganhar likes.",
                ],
            ),
            "significance": need(
                "Você sente que não importa para ninguém.",
                "Acaba aceitando relacionamentos e trabalhos que diminuem seu valor.",
                [
                    "Inflar histórias para parecer maior.",
                    "Desmerecer conquistas antes que alguém critique.",
                    "Buscar prêmios rápidos em vez de construir legado.",
                ],
            ),
            "connection": need(
                "O medo de ser descoberto faz você evitar intimidade real.",
                "Fica cercado de conhecidos, mas sem amigos verdadeiros.",
                [
                    "Ser engraçado o tempo todo para não se aprofundar.",
                    "Sumir quando pedem sinceridade.",
                    "Anular desejos e opiniões para ser aceito.",
                ],
            ),
            "growth": need(
                "Você nunca celebra evolução; sempre acha que falta algo.",
                "Vive como eterno aprendiz e não se posiciona.",
                [
                    "Fazer testes de personalidade sem aplicar resultados.",
                    "Comprar cursos e deixá-los parados.",
                    "Criticar quem se destaca para não admitir estagnação.",
                ],
            ),
            "contribution": need(
                "Você acredita que não tem nada a oferecer.",
                "Talentos ficam guardados e ninguém lembra do seu nome.",
                [
                    "Dar conselhos passivo-agressivos.",
                    "Esperar o convite perfeito para servir.",
                    "Opinar sobre tudo sem arregaçar as mangas.",
                ],
            ),
        },
    },
    "vida-social": {
        "nome": "Vida Social & Amizades",
        "needs": {
            "certainty": need(
                "Amizades entram e saem rápido. Você nunca sabe quem realmente ficará.",
                "Quando a crise chega, não existe rede de apoio confiável.",
                [
                    "Entrar em qualquer roda só para não ficar só.",
                    "Sumir sem explicar para evitar confronto.",
                    "Forçar intimidade em poucos dias e desistir com a mesma velocidade.",
                ],
            ),
            "variety": need(
                "Os encontros giram sempre nos mesmos assuntos mornos.",
                "Sem novas perspectivas, a rede seca e você estaciona.",
                [
                    "Viver de festas superficiais.",
                    "Repetir histórias para ser o centro das atenções.",
                    "Recusar convites novos por preguiça ou insegurança.",
                ],
            ),
            "significance": need(
                "Você sente que ninguém nota sua presença, então exagera ou se anula.",
                "O ciclo gera gente exausta ao redor e você reforça a sensação de rejeição.",
                [
                    "Criar brigas para chamar atenção.",
                    "Virar conselheiro dos dramas alheios para se sentir útil.",
                    "Sumir para ver quem sente falta.",
                ],
            ),
            "connection": need(
                "As conversas são superficiais, falta escuta de verdade.",
                "A fofoca ocupa espaço e a confiança evapora.",
                [
                    "Compartilhar segredos que não são seus.",
                    "Falar apenas de trabalho ou conquistas pessoais.",
                    "Mexer no celular enquanto o outro fala.",
                ],
            ),
            "growth": need(
                "Sua roda não provoca novas ideias nem chama para responsabilidades maiores.",
                "Você estaciona com quem só reclama e deixa oportunidades passarem.",
                [
                    "Criticar amigos que crescem.",
                    "Evitar grupos de estudo ou mentorias.",
                    "Conviver apenas com quem pensa igual.",
                ],
            ),
            "contribution": need(
                "Você oferece opinião, mas não ajuda de verdade.",
                "As amizades ficam rasas e desequilibradas.",
                [
                    "Comprar afeto com presentes caros.",
                    "Prometer presença e não aparecer.",
                    "Pagar contas para controlar decisões dos outros.",
                ],
            ),
        },
    },
    "projetos-sonhos": {
        "nome": "Projetos Pessoais & Sonhos",
        "needs": {
            "certainty": need(
                "Planos mudam toda semana e você não sabe qual sonho priorizar.",
                "Projetos morrem antes de nascer e a fé em si mesmo diminui.",
                [
                    "Começar vários cursos ao mesmo tempo.",
                    "Esperar o momento perfeito para agir.",
                    "Culpar a família pela falta de apoio e não comunicar o plano.",
                ],
            ),
            "variety": need(
                "Você tem ideias demais e zero filtro. Energia vai embora sem conclusão.",
                "O excesso de possibilidades vira paralisia.",
                [
                    "Adicionar uma nova ideia sempre que surge dificuldade.",
                    "Postar bastidores sem executar nada real.",
                    "Abandonar o projeto quando perde a euforia.",
                ],
            ),
            "significance": need(
                "Sem incentivo, você acredita que o sonho é bobagem.",
                "Acaba executando a visão de outras pessoas e desanima do que era seu.",
                [
                    "Buscar aprovação da família antes de cada passo.",
                    "Fazer discursos enormes para justificar a demora.",
                    "Comparar seu início com quem tem anos de vantagem.",
                ],
            ),
            "connection": need(
                "Você trabalha sozinho, sem mentoria ou parceria.",
                "Ideias ficam na cabeça e morrem por falta de feedback real.",
                [
                    "Esconder protótipos por medo de crítica.",
                    "Frequentar eventos apenas para sentir que está ocupado.",
                    "Esperar ficar perfeito para mostrar ao mundo.",
                ],
            ),
            "growth": need(
                "Você não estuda mercado, tendência ou técnica. Age no instinto.",
                "O sonho fica ultrapassado antes de sair do papel.",
                [
                    "Consumir inspiração sem dados e números.",
                    "Perguntar somente para amigos próximos.",
                    "Ignorar feedback profissional por insegurança.",
                ],
            ),
            "contribution": need(
                "Seus projetos ignoram impacto real. Só pensam em você.",
                "Sem tocar pessoas, fica difícil atrair parceiros e patrocinadores.",
                [
                    "Prometer ajudar depois que der certo.",
                    "Fazer campanha social apenas para marketing.",
                    "Adiar doações alegando falta de estrutura.",
                ],
            ),
        },
    },

    "contribuicao": {
        "nome": "Contribuição, Impacto & Serviço ao Próximo",
        "needs": {
            "certainty": need(
                "Você ajuda quando sobra tempo ou quando alguém pede chorando.",
                "Ninguém conta com você e os projetos não amadurecem.",
                [
                    "Assumir causas sem planejar estrutura.",
                    "Doar impulsivamente e se arrepender depois.",
                    "Esperar que instituições resolvam tudo enquanto observa.",
                ],
            ),
            "variety": need(
                "Você serve sempre do mesmo jeito e perde contato com dores reais.",
                "Cansaço chega rápido e o impacto desaparece.",
                [
                    "Inventar causa nova toda semana sem se comprometer.",
                    "Organizar eventos apenas para foto.",
                    "Recusar inovação porque dá trabalho aprender.",
                ],
            ),
            "significance": need(
                "Você acha que ninguém reconhece sua entrega e passa a servir por obrigação.",
                "O serviço deixa de ser amor e vira peso religioso.",
                [
                    "Cobrar aplausos e curtidas.",
                    "Medir valor comparando com projetos gigantes.",
                    "Usar voluntariado para inflar a autoestima.",
                ],
            ),
            "connection": need(
                "A equipe voluntária é fria e distante. Falta afeto real.",
                "Solidariedade vira burocracia e quem recebe ajuda se sente número.",
                [
                    "Fechar-se em planilhas sem olhar no olho.",
                    "Criticar voluntários em público.",
                    "Tratar beneficiados como incapazes de decidir.",
                ],
            ),
            "growth": need(
                "Você não estuda metodologias sociais nem mede impacto.",
                "Projetos ficam amadores e perdem apoio financeiro.",
                [
                    "Repetir o mesmo evento anual sem revisar.",
                    "Ignorar especialistas em ação social.",
                    "Acreditar que boa intenção resolve tudo.",
                ],
            ),
            "contribution": need(
                "Desejo de servir é grande, mas falta estratégia e continuidade.",
                "Sem planejamento, ações viram assistencialismo pontual.",
                [
                    "Tentar resolver tudo sozinho.",
                    "Criar dependência emocional dos atendidos.",
                    "Prometer presença e não cumprir.",
                ],
            ),
        },
    },
}

actions = {
    "certainty": {
        "tony": "Tony Robbins: mude seu estado agora. Respire fundo, bata no peito e escolha uma decisão simples que devolva segurança a {{area}} hoje.",
        "paulo": "Paulo Vieira: escreva três indicadores de {{need}} em {{area}} (ex.: contas pagas, rotina cumprida, pessoas alinhadas) e acompanhe semanalmente.",
        "wendel": "Wendel Carvalho: pare de enrolar. Encontre a pessoa que bagunça {{area}}, fale direto e combine novos limites.",
        "claudio": "Pr. Cláudio Duarte: meu irmão, até Noé precisou de projeto. Senta, ora e mostra para a família o passo a passo de {{area}}.",
        "transformacao": "Transformação Prática: reserve 15 minutos diários para revisar agenda, ajustar rota e agradecer o que já está seguro em {{area}}.",
        "fraseFinal": "Quando a base está firme, você obedece com paz em {{area}}.",
        "challenges": [
            "Monte um quadro com prioridades da semana para {{area}} e deixe visível em casa.",
            "Envie um áudio explicando a alguém de confiança como proteger {{area}} nos próximos sete dias.",
            "Simule um imprevisto e escreva qual plano B aplicar em {{area}} se acontecer amanhã.",
        ],
    },
    "variety": {
        "tony": "Tony Robbins: coloque música, mova o corpo e escolha uma novidade pequena para {{area}} ainda esta semana.",
        "paulo": "Paulo Vieira: planeje três experiências renovadoras que façam sentido para {{area}} e avalie qual reacendeu sua energia.",
        "wendel": "Wendel Carvalho: encara um desafio que te deixe vivo — um curso, passeio ou conversa diferente ligado a {{area}}.",
        "claudio": "Pr. Cláudio Duarte: Deus gosta de novidade também. Ria com quem caminha com você e teste algo simples em {{area}}.",
        "transformacao": "Transformação Prática: aplique o método 3x3 — crie três ideias, teste por três dias e mantenha o que trouxe vida para {{area}}.",
        "fraseFinal": "Estímulo consciente devolve brilho a {{area}}.",
        "challenges": [
            "Troque o local habitual de {{area}} por um ambiente novo (praça, café, sala arrumada).",
            "Convide alguém diferente para participar de uma atividade de {{area}} e peça feedback sincero.",
            "Inclua um elemento surpresa semanal como playlist, jogo ou leitura ligada a {{area}}.",
        ],
    },
    "significance": {
        "tony": "Tony Robbins: lembre quem depende de você em {{area}} e declare em voz alta que não vai abandonar essa missão.",
        "paulo": "Paulo Vieira: tire da cabeça e coloque no papel cinco resultados que já entregou em {{area}}.",
        "wendel": "Wendel Carvalho: pare de pedir licença. Ofereça hoje uma entrega ousada em {{area}}, nem que seja pequena.",
        "claudio": "Pr. Cláudio Duarte: até Jonas tentou fugir e deu ruim. Honre alguém real de {{area}} com um gesto simples e sincero.",
        "transformacao": "Transformação Prática: mande uma mensagem oferecendo ajuda concreta que prove seu valor em {{area}}.",
        "fraseFinal": "Quando você se reconhece importante em {{area}}, tudo muda de lugar.",
        "challenges": [
            "Grave um áudio compartilhando um aprendizado recente de {{area}} e envie para quem precisa.",
            "Celebre uma conquista pequena de {{area}} com quem está perto.",
            "Convide alguém para ser mentor ou aprendiz ao seu lado em {{area}}.",
        ],
    },
    "connection": {
        "tony": "Tony Robbins: respire gratidão e converse olhando nos olhos de quem divide {{area}} com você.",
        "paulo": "Paulo Vieira: faça um contrato emocional simples — o que cada pessoa precisa e o que pode entregar em {{area}}.",
        "wendel": "Wendel Carvalho: derrube a armadura. Conte seus medos reais ligados a {{area}} e peça o mesmo do outro.",
        "claudio": "Pr. Cláudio Duarte: menos sermão e mais abraço. Peça perdão onde pesou a mão em {{area}}.",
        "transformacao": "Transformação Prática: crie um ritual semanal sem telas dedicado à escuta e ao toque para fortalecer {{area}}.",
        "fraseFinal": "Pertencimento sincero transforma {{area}} em refúgio.",
        "challenges": [
            "Marque um café ou caminhada só para ouvir como a outra pessoa se sente em {{area}}.",
            "Envie uma carta agradecendo algo específico da relação dentro de {{area}}.",
            "Faça um dia sem celular dedicado a fortalecer {{area}}.",
        ],
    },
    "growth": {
        "tony": "Tony Robbins: entre em modo imersão. Escolha uma habilidade-chave de {{area}} e mergulhe nela por 30 dias.",
        "paulo": "Paulo Vieira: monte um plano com leitura, prática e mentoria para evoluir em {{area}}.",
        "wendel": "Wendel Carvalho: procure um mentor que te dê feedback duro sobre {{area}} e obedeça.",
        "claudio": "Pr. Cláudio Duarte: quem não cresce vira história pra contar. Compartilhe o que está aprendendo e aceite correção.",
        "transformacao": "Transformação Prática: siga o ciclo aprender-praticar-ensinar aplicando algo novo em {{area}} toda semana.",
        "fraseFinal": "Crescimento constante mantém {{area}} viva.",
        "challenges": [
            "Escolha um livro, curso ou podcast sobre {{area}} e conclua um capítulo por semana.",
            "Use a nova habilidade em um microprojeto real ligado a {{area}}.",
            "Ensine o que aprendeu sobre {{area}} para alguém em até sete dias.",
        ],
    },
    "contribution": {
        "tony": "Tony Robbins: pergunte quem precisa de você em {{area}} e aja agora.",
        "paulo": "Paulo Vieira: defina metas claras — quantas pessoas, horas ou reais você investirá em {{area}}.",
        "wendel": "Wendel Carvalho: assuma publicamente qual causa em {{area}} você abraça para ter coragem de continuar.",
        "claudio": "Pr. Cláudio Duarte: sente com quem recebe sua entrega em {{area}} e ouça suas dores. É assim que Jesus fazia.",
        "transformacao": "Transformação Prática: liste as próximas três entregas concretas de {{area}}, bloqueie agenda e cumpra.",
        "fraseFinal": "Impacto generoso transforma {{area}} em legado.",
        "challenges": [
            "Escolha uma pessoa ou família para abençoar com uma ação ligada a {{area}} esta semana.",
            "Separe um valor fixo ou horas mensais para investir em {{area}}.",
            "Monte uma pequena equipe para executar uma ideia rápida conectada a {{area}}.",
        ],
    },
}

data = {"areas": areas, "actions": actions}
Path("game-of-needs/data/feedbacks.json").write_text(
    json.dumps(data, ensure_ascii=False, indent=2),
    encoding="utf-8",
)
print("feedbacks.json atualizado com revisão linguística.")
