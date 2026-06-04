import { useEffect } from "react";
import { motion } from "framer-motion";

// ✏️ PERSONALIZE AQUI — texto final
const FINAL_CONFIG = {
  mainTitle: ["Feliz nosso", "dia"], // quebra em 2 linhas
  paragraph: [
    "Cada dia ao seu lado é um presente que eu não esperava merecer.",
    "Você virou meu lar, meu sorriso preferido, minha",
    "pessoa favorita no mundo inteiro.",
    "",
    "Obrigado por cada abraço, cada mensagem,",
    "cada risada que doeu o estômago — e cada momento quieto também.",
    "",
    "Eu estarei sempre contigo meu amor!",
    "Eu te amo, hoje e sempre❤️.",
  ],
};

const CONFETTI = ["♥", "✦", "★", "•", "◆"];
const COLORS = ["#e8b4b8", "#c9a96e", "#f9eeef", "#7a3040", "#fdf8f4"];

function spawnConfetti() {
  const container = document.getElementById("confetti-container");
  if (!container) return;
  for (let i = 0; i < 48; i++) {
    setTimeout(() => {
      const el = document.createElement("span");
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const size = 10 + Math.random() * 14;
      el.textContent = CONFETTI[Math.floor(Math.random() * CONFETTI.length)];
      el.style.cssText = `
        position:fixed;
        left:${Math.random() * 100}%;
        top:-20px;
        color:${color};
        font-size:${size}px;
        pointer-events:none;
        z-index:50;
        animation: confettiFall 3.5s ease-in forwards;
        animation-delay: ${Math.random() * 0.6}s;
      `;
      container.appendChild(el);
      setTimeout(() => el.remove(), 4200);
    }, i * 55);
  }
}

export function FinalScreen() {
  useEffect(() => {
    spawnConfetti();
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: "easeOut", delay },
  });

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-y-auto"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #2a0f18 0%, #0e0609 100%)",
      }}
    >
      {/* Confetti layer */}
      <div
        id="confetti-container"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      />

      <div className="relative z-10 flex flex-col items-center px-6 py-12 text-center">
        {/* Eyebrow */}
        <motion.p
          {...fadeUp(0.2)}
          className="mb-4 font-sans text-[11px] uppercase tracking-[.25em]"
          style={{ color: "#b89099" }}
        >
          Para você, com todo meu amor
        </motion.p>

        {/* Heart */}
        <motion.span
          {...fadeUp(0.4)}
          className="mb-3 block text-[clamp(2rem,5vw,3.5rem)]"
          animate={{ scale: [1, 1.15, 1, 1.1, 1] }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          ❤️
        </motion.span>

        {/* Title */}
        <motion.h2
          {...fadeUp(0.6)}
          className="mb-6 font-serif font-light leading-none"
          style={{ fontSize: "clamp(2.8rem,9vw,5.5rem)", color: "#fdf8f4" }}
        >
          {FINAL_CONFIG.mainTitle[0]}{" "}
          <em style={{ color: "#e8b4b8" }}>{FINAL_CONFIG.mainTitle[1]}</em>
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          {...fadeUp(0.9)}
          className="mb-10 max-w-[480px] font-sans text-[15px] font-light leading-[1.9]"
          style={{ color: "#b89099" }}
        >
          {FINAL_CONFIG.paragraph.map((line, i) =>
            line === "" ? (
              <br key={i} />
            ) : (
              <span key={i}>
                {line.includes("pessoa favorita") ? (
                  <>
                    {line.split("pessoa favorita")[0]}
                    <strong style={{ color: "#e8b4b8", fontWeight: 400 }}>
                      pessoa favorita
                    </strong>
                    {line.split("pessoa favorita")[1]}
                  </>
                ) : line.includes("Eu te amo") ? (
                  <strong style={{ color: "#e8b4b8", fontWeight: 400 }}>
                    {line}
                  </strong>
                ) : (
                  line
                )}
                {i < FINAL_CONFIG.paragraph.length - 1 && line !== "" && <br />}
              </span>
            ),
          )}
        </motion.p>
      </div>

      <style>{`
        @keyframes confettiFall {
          0%   { opacity: 1; transform: translateY(0) rotate(0deg); }
          100% { opacity: 0; transform: translateY(100vh) rotate(720deg); }
        }
      `}</style>
    </div>
  );
}
