# 💕 Amor App — Presente de Aniversário Interativo

Webapp romântico e imersivo para presentear com uma experiência digital única.

---

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Acesse: `http://localhost:5173`

---

## ✏️ Como personalizar

### 1. Linha do tempo — `src/data/timelineData.ts`

Substitua os 6 objetos pelos momentos reais de vocês:

```ts
{
  id: 1,
  emoji: '✨',              // emoji do momento
  date: '14 de fevereiro',  // data ou descrição livre
  title: 'Nosso primeiro encontro',
  description: 'O texto que aparece no modal ao clicar...',
}
```

### 2. Chat simulado — `src/data/chatData.ts`

Edite as mensagens e os delays (em milissegundos):

```ts
{ id: 1, sender: 'me',  text: 'Ei, boa noite...', delay: 1000 }
{ id: 2, sender: 'her', text: 'Oi! 🥺',           delay: 2800 }
```

Mude também os nomes:
```ts
export const chatConfig = {
  avatarEmoji: '🌸',
  herName: 'Nome dela',
}
```

### 3. Tela final — `src/components/Final/FinalScreen.tsx`

No topo do arquivo, edite `FINAL_CONFIG`:

```ts
const FINAL_CONFIG = {
  videoSrc: '/assets/video/surpresa.mp4',  // seu vídeo
  mainTitle: ['Feliz nosso', 'dia'],        // título em 2 partes
  paragraph: [
    'Sua mensagem pessoal aqui...',
  ],
}
```

### 4. Adicionar seu vídeo

Coloque o arquivo em:
```
public/assets/video/surpresa.mp4
```

### 5. Adicionar música de fundo

Substitua a música gerada proceduralmente por um arquivo real.
Em `src/hooks/useAmbientMusic.ts`, troque a lógica por:

```ts
const audio = new Audio('/assets/audio/musica.mp3')
audio.loop = true
if (playing) audio.play()
else audio.pause()
```

---

## 🗂️ Estrutura do projeto

```
src/
├── App.tsx                          # Orquestra as telas + estado global
├── store.ts                         # Zustand: tela atual, música
├── main.tsx
├── index.css
│
├── data/
│   ├── timelineData.ts              ← ✏️ EDITE OS MOMENTOS AQUI
│   └── chatData.ts                  ← ✏️ EDITE O CHAT AQUI
│
├── hooks/
│   ├── useAmbientMusic.ts           # Player de música ambient
│   └── useEasterEggs.ts             # Lógica dos easter eggs
│
└── components/
    ├── Intro/        IntroScreen.tsx
    ├── Timeline/     TimelineScreen.tsx
    ├── Chat/         ChatScreen.tsx
    ├── Final/        FinalScreen.tsx  ← ✏️ EDITE TEXTO FINAL E VÍDEO
    ├── MusicPlayer/  MusicPlayer.tsx
    └── UI/
        ├── Particles.tsx
        ├── ProgressBar.tsx
        └── EasterEggToast.tsx
```

---

## 🥚 Easter eggs

| Ação | Efeito |
|---|---|
| Clicar 5x no título da intro | Mensagem secreta + partículas |
| Digitar `amor` no teclado | Mensagem secreta + partículas |

---

## 🎨 Paleta de cores

Edite as variáveis em `tailwind.config.js`:

```js
colors: {
  rose:     '#e8b4b8',   // rosa principal
  wine:     '#7a3040',   // vinho (botões, destaques)
  cream:    '#fdf8f4',   // fundo claro
  gold:     '#c9a96e',   // dourado (barra de progresso)
  dark:     '#1a0f12',   // fundo escuro
}
```

---

## 📦 Build para produção

```bash
npm run build
```

Os arquivos ficam em `/dist` — pode hospedar no Netlify, Vercel ou GitHub Pages gratuitamente.
