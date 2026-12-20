import type { PointerEvent } from 'react'
import './HeroLandscape.css'

function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const scene = event.currentTarget
  const bounds = scene.getBoundingClientRect()
  const horizontal = (event.clientX - bounds.left) / bounds.width - .5
  const vertical = (event.clientY - bounds.top) / bounds.height - .5
  scene.style.setProperty('--drift', `${horizontal * 3.2}%`)
  scene.style.setProperty('--lift', `${vertical * 3.6}%`)
}

function recenter(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--drift')
  event.currentTarget.style.removeProperty('--lift')
}

export function HeroLandscape({ paused }: { paused: boolean }) {
  return (
    <figure
      className={`landscape${paused ? ' paused' : ''}`}
      aria-hidden="true"
      onPointerMove={paused ? undefined : followPointer}
      onPointerLeave={recenter}
    >
      <div className="hills" />
      <svg viewBox="0 0 800 600" fill="var(--accent)">
        <g className="sun">
          <path d="M310 122H426V195H310z M310 196H426v8H310z M310 206H426v7H310z M310 216H426v6H310z M310 226H426v4H310z M310 235H426v3H310z" />
        </g>
        <g className="reflection">
          <path d="M315 362h94v2h-94z M342 372h63v2h-63z M321 380h87v2h-87z M360 385h38v3h-38z M313 396h30v2h-30z M356 402h46v2h-46z M346 413h28v3h-28z M343 430h33v2h-33z M370 452h24v3h-24z M350 475h18v2h-18z M377 496h7v2h-7z M343 468h17v1h-17z M351 441h14v1h-14z M340 412h31v1h-31z" />
          <path d="M319 366h101v3h-101z M318 375h58v2h-58z M329 384h23v2h-23z M347 392h71v2h-71z M328 405h50v3h-50z M359 419h46v2h-46z M352 443h45v2h-45z M351 462h32v2h-32z M357 506h13v1h-13z M361 525h6v1h-6z M347 493h8v1h-8z" />
          <path d="M344 370h82v1h-82z M389 376h26v2h-26z M309 389h58v1h-58z M348 396h65v3h-65z M388 410h13v2h-13z M331 424h36v2h-36z M371 435h26v2h-26z M335 451h27v2h-27z M371 483h11v2h-11z M356 455h18v1h-18z M372 516h8v1h-8z" />
        </g>
        <g className="birds" fill="currentColor">
          <g className="flock">
            <path d="M177 155q8-1 12 4 2-7 11-10-7 5-10 13h-2q-4-5-11-7" />
            <path d="M213 130q7 0 9 3 2-4 9-5-7 4-8 8h-2q-2-4-8-6" />
            <path d="M221 173q5 0 8 2 1-3 6-4-4 2-5 7h-2q-2-3-7-5" />
          </g>
          <g className="flock">
            <path d="M488 199q4-2 7 1 1-5 7-6-5 3-6 8h-2q-2-3-6-3" />
            <path d="M512 178q4 0 6 2 1-3 6-4-4 2-5 6h-2q-1-2-5-4" />
          </g>
        </g>
      </svg>
    </figure>
  )
}
