export const ASSET_BASE = "https://formacaojornadaholistica.com/wp-content/uploads";

export const moduleGroups = [
  ["mod-06", "mod-07", "mod-08", "mod-09", "mod-10", "mod-11"],
  ["mod-12", "mod-13", "mod-14", "mod-15", "mod-16", "mod-17"],
  ["mod-01", "mod-02", "mod-03", "mod-04", "mod-05"],
  ["mod-18", "mod-19", "mod-20", "mod-21", "mod-22"],
].map((group) =>
  group.map((module) => `${ASSET_BASE}/2025/02/${module}.webp`),
);

export const outcomes = [
  "Integrar diversos saberes e práticas holísticas, criando um atendimento personalizado e eficaz",
  "Aplicar técnicas de cura e equilíbrio energético em várias áreas, incluindo radiestesia, numerologia e aromaterapia",
  "Utilizar métodos como Reiki, Yoga, e Meditação Alfa para promover o bem-estar físico, emocional e espiritual",
  "Trabalhar com diversas terapias como Constelação Familiar, Tarot, e Cristaloterapia para ajudar seus clientes a encontrar equilíbrio e clareza",
];

export const accessItems = [
  "Certificado digital reconhecido, válido para atuação profissional",
  "Acesso ao conteúdo da plataforma durante o período contratado",
  "Suporte disponível para tirar todas as suas dúvidas ao longo do aprendizado",
  "Comunidade exclusiva de alunos para compartilhar sua evolução e se inspirar",
];

export const audience = [
  {
    number: "01",
    title: "Profissionais Holísticos que Buscam Excelência",
    text: "Se você já atua com terapias e quer dominar novas técnicas para oferecer tratamentos mais profundos e eficazes, a Jornada Holística é o caminho certo. Eleve sua prática a um novo nível, integrando múltiplas abordagens para proporcionar resultados verdadeiramente transformadores.",
  },
  {
    number: "02",
    title: "Iniciantes Prontos para Começar com Confiança",
    text: "Nunca trabalhou com terapias, mas sente que nasceu para isso? Agora é a sua vez. Nossa formação é feita para quem está dando os primeiros passos, oferecendo uma base sólida para você dominar as terapias holísticas e se sentir seguro para aplicar o que aprender desde o início.",
  },
  {
    number: "03",
    title: "Profissionais de Bem-Estar que Buscam Expansão",
    text: "Esta formação irá expandir sua visão e suas práticas, oferecendo métodos holísticos que complementam o cuidado tradicional. A Jornada Holística te equipa para cuidar do ser humano em sua totalidade – físico, emocional e energético.",
  },
  {
    number: "04",
    title: "Pessoas em Busca de Autoconhecimento e Equilíbrio",
    text: "Se você está em uma jornada pessoal em busca de mais equilíbrio e bem-estar, a Jornada Holística te ajudará a aplicar as terapias no seu próprio dia a dia, criando uma vida com mais harmonia, propósito e paz interior. Transforme sua própria vida e inspire quem está ao seu redor.",
  },
];

export const CHECKOUT_URL = "https://pay.cakto.com.br/wsdsjej_1481336";
export const OFFER_PRICE = "R$ 35,90";
export const MAIN_VIDEO_URL = "https://youtu.be/R6XdF6KyZD4";
export const TESTIMONIAL_VIDEO_URL = "https://youtube.com/shorts/cLHcobIgu2g";

export const TRIAL_EMAIL = "helporviasac@gmail.com";
export const TRIAL_SUBJECT = "Solicitação de teste gratuito — Jornada Holística";
export const TRIAL_BODY = `Olá, equipe Jornada Holística!

Gostaria de solicitar meu acesso gratuito de 24 horas para conhecer a plataforma e garantir a condição promocional de ${OFFER_PRICE} em pagamento único.

Nome:

Aguardo as orientações de acesso.

Obrigado!`;
export const TRIAL_MAILTO = `mailto:${TRIAL_EMAIL}?subject=${encodeURIComponent(TRIAL_SUBJECT)}&body=${encodeURIComponent(TRIAL_BODY)}`;

export const trialQuestions = [
  {
    question: "Preciso pagar mensalidade?",
    answer: `Não. O valor promocional de ${OFFER_PRICE} é um pagamento único, sem mensalidades ou cobranças recorrentes.`,
  },
  {
    question: "Posso experimentar antes de comprar?",
    answer: `Sim! Solicite seu acesso gratuito de 24 horas pelo e-mail ${TRIAL_EMAIL}.`,
  },
  {
    question: "O teste gratuito gera alguma cobrança automática?",
    answer: "Não. Você poderá decidir se deseja comprar após conhecer a plataforma. O teste é gratuito e não gera cobrança automática nem obrigação de compra.",
  },
  {
    question: "Como recebo meu acesso gratuito?",
    answer: "Após enviar sua solicitação por e-mail, aguarde as orientações da nossa equipe de atendimento.",
  },
];
