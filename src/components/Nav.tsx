import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useTheme } from '../hooks/useTheme'
import { useActiveSection } from '../hooks/useActiveSection'
import { Logo } from './Logo'
import { GitHub } from './Icons'
import './Nav.css'

const sections = ['products', 'about']

export function Nav() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  const active = useActiveSection(sections)
  const marker = useRef<HTMLDivElement>(null)
  const [compact, setCompact] = useState(false)

  function switchTheme(event: MouseEvent<HTMLButtonElement>) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toggle()
      return
    }
    const button = event.currentTarget.getBoundingClientRect()
    const origin = [button.left + button.width / 2, button.top + button.height / 2]
    document.documentElement.style.setProperty('--origin', origin.map(value => `${value}px`).join(' '))
    document.startViewTransition(() => flushSync(toggle))
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting))
    if (marker.current) observer.observe(marker.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div ref={marker} className="nav-marker" aria-hidden="true" />
      <header className={`nav wrap${compact ? ' compact' : ''}`}>
        <a className="brand" href="#top" aria-label="Duskbit 暮点工作室 首页">
          <Logo />
          Duskbit
        </a>
        <div className="nav-right">
          <nav aria-label="主导航">
            <a href="#products" aria-current={active === 'products' ? 'location' : undefined}>产品</a>
            <a href="#about" aria-current={active === 'about' ? 'location' : undefined}>关于</a>
          </nav>
          <div className="nav-tools">
            <a
              href="https://github.com/DuskbitStudio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Duskbit GitHub"
            >
              <GitHub />
            </a>
            <button
              className="theme-btn"
              type="button"
              onClick={switchTheme}
              title={dark ? '切换到浅色主题' : '切换到深色主题'}
              aria-label={dark ? '切换到浅色主题' : '切换到深色主题'}
              aria-pressed={dark}
            >
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9.3" stroke="currentColor" strokeWidth="1.7" fill="none" />
                <path d="M12 2.7a9.3 9.3 0 0 1 0 18.6Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
