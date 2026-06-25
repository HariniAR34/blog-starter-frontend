import { useEffect, useState } from 'react'

const useTypingEffect = (phrases = [], typingSpeed = 90, deletingSpeed = 48, pause = 1300) => {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex % phrases.length] || ''
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const nextText = currentPhrase.slice(0, charIndex + 1)
          setText(nextText)

          if (nextText === currentPhrase) {
            setDeleting(true)
          } else {
            setCharIndex((value) => value + 1)
          }
        } else {
          const nextText = currentPhrase.slice(0, charIndex - 1)
          setText(nextText)

          if (!nextText) {
            setDeleting(false)
            setPhraseIndex((value) => value + 1)
            setCharIndex(0)
          } else {
            setCharIndex((value) => value - 1)
          }
        }
      },
      deleting ? deletingSpeed : charIndex === currentPhrase.length ? pause : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [phrases, phraseIndex, charIndex, deleting, typingSpeed, deletingSpeed, pause])

  return text
}

export default useTypingEffect