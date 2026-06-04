export interface ChatMessage {
  id: number;
  sender: "me" | "her";
  text: string;
  delay: number; // ms até aparecer
  special?: boolean; // mensagem de declaração final
}

// ✏️ PERSONALIZE AQUI — troque as mensagens pelas de vocês
export const chatData: ChatMessage[] = [
  {
    id: 1,
    sender: "me",
    text: "Ei... tem uma coisa que eu quero te falar.",
    delay: 1000,
  },
  { id: 2, sender: "her", text: "Oi! Que foi? Tô curiosa 👀", delay: 2800 },
  {
    id: 3,
    sender: "me",
    text: "Sabe que hoje é um dia especial pra mim, né?",
    delay: 4200,
  },
  {
    id: 4,
    sender: "her",
    text: "Claro que sei 🥺 Pra mim também...",
    delay: 5800,
  },
  {
    id: 5,
    sender: "me",
    text: "Fiquei pensando em tudo que a gente viveu até aqui.",
    delay: 7200,
  },
  {
    id: 6,
    sender: "me",
    text: "Em como você virou a melhor parte dos meus dias sem eu nem perceber.",
    delay: 9200,
  },
  {
    id: 7,
    sender: "her",
    text: "Ai você vai me fazer chorar 😭❤️",
    delay: 11000,
  },
  {
    id: 8,
    sender: "me",
    text: "Deixa eu ser feliz com você por muito mais tempo?",
    delay: 13000,
  },
  {
    id: 9,
    sender: "her",
    text: "Sempre. Você nem precisa pedir isso.",
    delay: 14800,
  },
  {
    id: 10,
    sender: "me",
    text: "Eu te amo. Hoje, amanhã e em todos os dias que ainda vêm.",
    delay: 17000,
    special: true,
  },
];

// ✏️ PERSONALIZE — nomes exibidos no cabeçalho do chat
export const chatConfig = {
  avatarEmoji: "❤️",
  herName: "Meu amor", // nome dela no topo
  myName: "Você", // seu nome (referência interna)
};
