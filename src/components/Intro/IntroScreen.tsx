import { motion } from "framer-motion";
import { useAppStore } from "../../store";
import { useEasterEggs } from "../../hooks/useEasterEggs";

// Re-export so App can wire them together
export { useEasterEggs };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: "easeOut", delay },
});

export function IntroScreen({ onTitleClick }: { onTitleClick: () => void }) {
  const { goTo } = useAppStore();

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 60%, #2a0f18 0%, #0e0609 100%)",
      }}
    >
      {/* Big ghost heart */}
      <motion.div
        className="pointer-events-none absolute select-none text-[clamp(120px,28vw,220px)]"
        style={{
          color: "#e8b4b8",
          opacity: 0.04,
          top: "50%",
          left: "50%",
          x: "-50%",
          y: "-53%",
        }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        ♥
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.p
          {...fadeUp(0.3)}
          className="mb-8 font-sans text-[11px] uppercase tracking-[.25em]"
          style={{ color: "#b89099" }}
        >
          Uma surpresa especial para você
        </motion.p>

        <motion.h1
          {...fadeUp(0.6)}
          className="mb-6 font-serif font-light leading-none"
          style={{ fontSize: "clamp(3rem,10vw,7rem)", color: "#fdf8f4" }}
          onClick={onTitleClick}
          role="button"
          tabIndex={0}
          aria-label="Clique várias vezes para encontrar um segredo"
        >
          Tenho algo
          <br />
          para te <em style={{ color: "#e8b4b8" }}>mostrar...</em>
        </motion.h1>

        <motion.p
          {...fadeUp(1.0)}
          className="mb-12 font-sans font-light text-[15px]"
          style={{ color: "#b89099" }}
        >
          Uma história que começamos juntos e não para de crescer.
        </motion.p>

        <motion.div {...fadeUp(1.4)}>
          <motion.button
            onClick={() => goTo("timeline")}
            className="relative overflow-hidden rounded-full border px-10 py-[14px] font-sans text-sm tracking-wide"
            style={{ borderColor: "rgba(232,180,184,0.5)", color: "#e8b4b8" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{ background: "#e8b4b8" }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            />
            <span className="relative z-10 transition-colors duration-200">
              Começar ❤️
            </span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
