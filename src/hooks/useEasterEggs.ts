import { useEffect, useRef, useState } from 'react'

export function useEasterEggs() {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const secretRef = useRef('')
  const timerRef  = useRef<ReturnType<typeof setTimeout> | null>(null)

  function show(msg: string) {
    setMessage(msg)
    setVisible(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), 4000)
  }

  // Easter egg 2: digitar "amor" no teclado
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      secretRef.current = (secretRef.current + e.key).slice(-4)
      if (secretRef.current.toLowerCase() === 'amor') {
        show('💌 Você digitou a palavra mágica! Te amo infinito ♾️')
        secretRef.current = ''
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Easter egg 1: exposto via função para o componente Intro
  const clickCountRef = useRef(0)
  function onTitleClick() {
    clickCountRef.current += 1
    if (clickCountRef.current >= 5) {
      show('💌 Psst... você encontrou um segredo! Eu te amo mais do que qualquer coisa nesse mundo.')
      clickCountRef.current = 0
    }
  }

  return { easterMessage: message, easterVisible: visible, onTitleClick }
}
