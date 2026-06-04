import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { chatData, chatConfig, ChatMessage } from '../../data/chatData'
import { useAppStore } from '../../store'

function TypingIndicator() {
  return (
    <motion.div
      className="flex w-16 items-center gap-1.5 rounded-2xl rounded-bl-sm px-4 py-3"
      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.06)' }}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: '#e8b4b8' }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </motion.div>
  )
}

function Bubble({ msg }: { msg: ChatMessage }) {
  const isMe = msg.sender === 'me'
  const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  const bubbleStyle = msg.special
    ? {
        background: 'linear-gradient(135deg, #7a3040, #c17b82)',
        color: '#ffffff',
        fontFamily: '"Cormorant Garamond", serif',
        fontSize: '1rem',
        fontStyle: 'italic',
        alignSelf: 'flex-end',
        borderBottomRightRadius: '4px',
      }
    : isMe
    ? { background: '#7a3040', color: '#fdf8f4', alignSelf: 'flex-end', borderBottomRightRadius: '4px' }
    : {
        background: 'rgba(255,255,255,0.08)',
        color: '#fdf8f4',
        alignSelf: 'flex-start',
        borderBottomLeftRadius: '4px',
        border: '1px solid rgba(255,255,255,0.06)',
      }

  return (
    <motion.div
      className="max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed"
      style={bubbleStyle}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {msg.text}
      <div className="mt-1 text-right text-[10px] opacity-40">{time}</div>
    </motion.div>
  )
}

export function ChatScreen() {
  const { goTo } = useAppStore()
  const [visible, setVisible] = useState<ChatMessage[]>([])
  const [typing, setTyping] = useState(false)
  const [done, setDone] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const ranRef = useRef(false)

  useEffect(() => {
    if (ranRef.current) return
    ranRef.current = true

    chatData.forEach((msg, i) => {
      // Show typing indicator before message
      setTimeout(() => setTyping(true), msg.delay - 900)
      setTimeout(() => {
        setTyping(false)
        setVisible((prev) => [...prev, msg])
        if (i === chatData.length - 1) setTimeout(() => setDone(true), 1200)
      }, msg.delay)
    })
  }, [])

  // Auto-scroll
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [visible, typing])

  return (
    <div
      className="mx-auto flex h-full w-full max-w-[480px] flex-col"
      style={{ background: 'linear-gradient(160deg, #1a0f12 0%, #0e0609 100%)' }}
    >
      {/* Header */}
      <div
        className="flex flex-shrink-0 items-center gap-3 px-5 py-4"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full text-xl flex-shrink-0"
          style={{ background: '#e8b4b8' }}
        >
          {chatConfig.avatarEmoji}
        </div>
        <div>
          <p className="font-sans text-sm font-medium" style={{ color: '#fdf8f4' }}>
            {chatConfig.herName}
          </p>
          <p className="font-sans text-xs" style={{ color: '#b89099' }}>
            online agora
          </p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-5">
        <AnimatePresence>
          {visible.map((msg) => (
            <Bubble key={msg.id} msg={msg} />
          ))}
          {typing && <TypingIndicator key="typing" />}
        </AnimatePresence>
      </div>

      {/* CTA */}
      <div className="flex-shrink-0 px-5 py-4 text-center">
        <AnimatePresence>
          {done && (
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => goTo('final')}
              className="rounded-full px-8 py-3 font-sans text-sm font-medium"
              style={{ background: '#e8b4b8', color: '#1a0f12' }}
              whileHover={{ background: '#fdf8f4', scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Ver a surpresa final ✨
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
