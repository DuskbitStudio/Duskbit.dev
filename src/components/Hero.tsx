import { useState } from 'react'
import { Arrow } from './Icons'
import { HeroLandscape } from './HeroLandscape'
import './Hero.css'

export function Hero() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy wrap">
          <p className="hero-kicker eyebrow mono" lang="en">Independent Software Studio</p>
          <h1 id="hero-title">Duskbit<span aria-hidden="true" /></h1>
          <p className="hero-intro">
            <strong>暮点工作室</strong>
            <span>一家专注于日常工具的独立软件工作室。</span>
          </p>
          <div className="hero-actions">
            <a className="action" href="#products">
              探索产品 <span className="action-icon"><Arrow angle={45} /></span>
            </a>
            <a className="about-link" href="#about">关于我们 <Arrow angle={45} size={18} /></a>
          </div>
        </div>
        <HeroLandscape paused={paused} />
      </div>

      <div className="hero-foot wrap">
        <a className="scroll-cue mono" href="#products" aria-label="向下滚动至产品">
          <span className="round"><Arrow angle={90} size={19} /></span>
          Scroll down
        </a>
        <button
          className="motion-control round"
          type="button"
          aria-label={paused ? '播放山景动效' : '暂停山景动效'}
          onClick={() => setPaused(value => !value)}
        >
          <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M5 3l11 7-11 7z' : 'M5.5 4h3v12h-3z M11.5 4h3v12h-3z'} />
          </svg>
        </button>
      </div>
    </section>
  )
}
