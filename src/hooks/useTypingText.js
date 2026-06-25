import { useEffect, useState } from 'react'

export function useTypingText(words, speed = 120, pause = 1400) {
  const [index, setIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const currentWord = words[index % words.length]
  const text = currentWord.slice(0, charCount)

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        if (!deleting && charCount < currentWord.length) {
          setCharCount((value) => value + 1)
          return
        }

        if (!deleting && charCount === currentWord.length) {
          setDeleting(true)
          return
        }

        if (deleting && charCount > 0) {
          setCharCount((value) => value - 1)
          return
        }

        setDeleting(false)
        setIndex((value) => value + 1)
      },
      deleting ? speed / 2 : charCount === currentWord.length ? pause : speed
    )

    return () => clearTimeout(timeout)
  }, [charCount, currentWord.length, deleting, pause, speed, words, index])

  return text
}
