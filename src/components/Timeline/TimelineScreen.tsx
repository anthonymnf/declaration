import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { timelineData, TimelineItem } from "../../data/timelineData";
import { useAppStore } from "../../store";

function TimelineModal({
  item,
  onClose,
}: {
  item: TimelineItem;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: "rgba(26,15,18,0.78)",
            backdropFilter: "blur(6px)",
          }}
          onClick={onClose}
        />

        {/* Modal Card */}
        <motion.div
          className="relative z-10 w-full max-w-md overflow-hidden rounded-[2rem] p-8"
          style={{
            background: "#fdf8f4",
            boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
          }}
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 22,
          }}
        >
          {/* Glow decor */}
          <div
            className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,180,184,0.18) 0%, transparent 70%)",
            }}
          />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-sm transition-all duration-300"
            style={{
              border: "1px solid rgba(122,48,64,.15)",
              color: "#b89099",
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(4px)",
            }}
            aria-label="Fechar"
          >
            ✕
          </button>

          {/* Emoji */}
          <motion.p
            className="mb-3 text-center text-4xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {item.emoji}
          </motion.p>

          {/* Image */}
          <motion.div
            className="relative mb-5 overflow-hidden rounded-3xl border-[10px] border-white bg-white"
            style={{
              boxShadow:
                "0 12px 30px rgba(122,48,64,0.16), 0 2px 10px rgba(0,0,0,0.06)",
            }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            whileHover={{ scale: 1.015 }}
          >
            {/* brilho suave */}
            <div
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 35%)",
              }}
            />

            <motion.img
              src={item.image}
              alt={item.title}
              className="h-72 w-full object-cover"
            />
          </motion.div>

          {/* Date */}
          <p
            className="mb-1 text-center font-sans text-[11px] uppercase tracking-[0.3em]"
            style={{ color: "#b89099" }}
          >
            {item.date}
          </p>

          {/* Title */}
          <h3
            className="mb-4 text-center font-serif font-normal leading-tight"
            style={{
              fontSize: "1.9rem",
              color: "#7a3040",
            }}
          >
            {item.title}
          </h3>

          {/* Description */}
          <motion.p
            className="text-center font-sans text-[15px] leading-7"
            style={{ color: "#7a5560" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            {item.description}
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function TimelineCard({
  item,
  index,
  onClick,
}: {
  item: TimelineItem;
  index: number;
  onClick: () => void;
}) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      className={`flex items-start gap-4 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      {/* Card */}
      <motion.div
        className="flex-1 cursor-pointer rounded-2xl p-5"
        style={{
          background: "#ffffff",
          boxShadow: "0 2px 20px rgba(122,48,64,0.07)",
          border: "1px solid rgba(232,180,184,0.2)",
        }}
        onClick={onClick}
        whileHover={{
          y: -3,
          boxShadow: "0 8px 30px rgba(122,48,64,0.14)",
          borderColor: "#e8b4b8",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <p className="mb-2 text-2xl">{item.emoji}</p>
        <p
          className="mb-1 font-sans text-[11px] uppercase tracking-widest"
          style={{ color: "#b89099" }}
        >
          {item.date}
        </p>
        <h3
          className="mb-2 font-serif text-xl font-semibold"
          style={{ color: "#7a3040" }}
        >
          {item.title}
        </h3>
        <p
          className="font-sans text-[13px] leading-relaxed"
          style={{ color: "#7a5560" }}
        >
          {item.description.slice(0, 90)}…
        </p>
      </motion.div>

      {/* Center dot */}
      <div
        className="relative z-10 mt-6 h-3 w-3 flex-shrink-0 rounded-full border-2"
        style={{
          background: "#e8b4b8",
          borderColor: "#fdf8f4",
          boxShadow: "0 0 0 1px #e8b4b8",
        }}
      />

      {/* Spacer */}
      <div className="flex-1" />
    </motion.div>
  );
}

export function TimelineScreen() {
  const { goTo } = useAppStore();
  const [selected, setSelected] = useState<TimelineItem | null>(null);

  return (
    <div
      className="flex h-full w-full flex-col"
      style={{ background: "#fdf8f4" }}
    >
      {/* Header */}
      <div className="flex-shrink-0 px-6 pb-4 pt-10 text-center">
        <h2
          className="font-serif font-normal"
          style={{ fontSize: "clamp(1.8rem,5vw,3rem)", color: "#7a3040" }}
        >
          Nossa história
        </h2>
        <p className="mt-1 font-sans text-[13px]" style={{ color: "#7a5560" }}>
          Cada momento que nos trouxe até aqui
        </p>
      </div>

      {/* Scrollable timeline */}
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        <div className="relative mx-auto max-w-[560px]">
          {/* Vertical line */}
          <div
            className="absolute bottom-0 top-0 left-1/2 w-px -translate-x-1/2"
            style={{
              background:
                "linear-gradient(180deg, transparent, #e8b4b8 10%, #e8b4b8 90%, transparent)",
            }}
          />

          <div className="flex flex-col gap-7 py-4">
            {timelineData.map((item, i) => (
              <TimelineCard
                key={item.id}
                item={item}
                index={i}
                onClick={() => setSelected(item)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="flex-shrink-0 px-6 py-5 text-center">
        <motion.button
          onClick={() => goTo("chat")}
          className="rounded-full px-9 py-3 font-sans text-sm tracking-wide"
          style={{ background: "#7a3040", color: "#fdf8f4" }}
          whileHover={{ background: "#4a2530", scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          Continuar → Algo especial te espera
        </motion.button>
      </div>

      {/* Modal */}
      {selected && (
        <TimelineModal item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
