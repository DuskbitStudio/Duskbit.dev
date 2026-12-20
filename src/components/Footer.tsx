import { useInView } from '../hooks/useInView'
import { Logo } from './Logo'
import { Arrow } from './Icons'
import './Footer.css'

export function Footer() {
  const { ref, inView } = useInView<HTMLElement>(0)

  return (
    <footer ref={ref} className={`footer wrap${inView ? ' is-in' : ''}`}>
      <div className="foot-top">
        <a className="brand" href="#top" aria-label="Duskbit 首页"><Logo />Duskbit</a>
        <a className="back-top mono" href="#top">
          Back to top <span className="round"><Arrow angle={-90} size={20} /></span>
        </a>
      </div>
      <div className="foot-bottom">
        <span>© 2026 Duskbit · 暮点工作室</span>
        <div className="foot-links">
          <a href="https://duskbit.dev" rel="noopener">duskbit.dev</a>
          <a href="https://feedra.org" rel="noopener">feedra.org</a>
          <a href="https://github.com/DuskbitStudio" target="_blank" rel="noopener noreferrer">GitHub <Arrow angle={-45} size={15} /></a>
        </div>
      </div>
    </footer>
  )
}
