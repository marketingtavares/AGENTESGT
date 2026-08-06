/*
 * =====================================================================
 *  LISTA DE AGENTES  —  edite este arquivo para adicionar/trocar agentes
 * =====================================================================
 *
 *  Cada agente é um objeto com os campos:
 *
 *    nome:      Nome do agente (aparece no título do card)
 *    descricao: O que ele faz (1 a 2 frases)
 *    categoria: Grupo usado nos filtros (ex.: "Conteúdo", "Anúncios"...)
 *    emoji:     Um emoji que representa o agente (ícone do card)
 *    url:       Link do GPT personalizado (cole aqui o link do seu Custom GPT)
 *    destaque:  (opcional) true para marcar o card como "Destaque"
 *
 *  Para adicionar um novo agente, copie um bloco { ... } e cole no final,
 *  separando por vírgula. Salve o arquivo — o site atualiza sozinho.
 *
 *  Enquanto você não tiver o link do GPT, deixe url: "#" que o botão
 *  aparece como "Em breve".
 */

const AGENTES = [
  {
    nome: "Criador de Legendas",
    descricao: "Gera legendas prontas para posts do feed com tom da loja, chamada para ação e hashtags.",
    categoria: "Conteúdo",
    emoji: "✍️",
    url: "#",
    destaque: true,
  },
  {
    nome: "Ideias de Conteúdo",
    descricao: "Sugere pautas, temas e calendário de postagens da semana para não faltar assunto.",
    categoria: "Planejamento",
    emoji: "🗓️",
    url: "#",
  },
  {
    nome: "Roteirista de Reels",
    descricao: "Cria roteiros de Reels e vídeos curtos com gancho, desenvolvimento e CTA.",
    categoria: "Vídeo",
    emoji: "🎬",
    url: "#",
    destaque: true,
  },
  {
    nome: "Respostas de Comentários e DM",
    descricao: "Ajuda a responder clientes com agilidade e simpatia, mantendo o tom da marca.",
    categoria: "Atendimento",
    emoji: "💬",
    url: "#",
  },
  {
    nome: "Textos para Anúncios",
    descricao: "Escreve copies para campanhas pagas no Instagram e Facebook focadas em conversão.",
    categoria: "Anúncios",
    emoji: "📣",
    url: "#",
  },
  {
    nome: "Descrições de Produto",
    descricao: "Transforma características do produto em descrições que vendem para o feed e stories.",
    categoria: "Conteúdo",
    emoji: "🛍️",
    url: "#",
  },
  {
    nome: "Ideias de Stories",
    descricao: "Sugere sequências de stories com enquetes, bastidores e ofertas do dia.",
    categoria: "Planejamento",
    emoji: "📸",
    url: "#",
  },
  {
    nome: "Hashtags Estratégicas",
    descricao: "Monta conjuntos de hashtags por nicho e alcance para aumentar a visibilidade.",
    categoria: "Conteúdo",
    emoji: "#️⃣",
    url: "#",
  },
];
