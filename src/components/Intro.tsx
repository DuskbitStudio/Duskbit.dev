import { useState } from 'react'
import { Logo } from './Logo'
import './Intro.css'

export function Intro() {
  const [done, setDone] = useState(() =>
    !!location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  if (done) return null

  return (
    <div
      className="intro"
      aria-hidden="true"
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setDone(true)
      }}
    >
      <Logo className="intro-mark" />
    </div>
  )
}
