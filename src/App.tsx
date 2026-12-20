import { About } from './components/About'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Nav } from './components/Nav'
import { Products } from './components/Products'

function App() {
  return (
    <>
      <Intro />
      <a className="skip" href="#top">跳到正文</a>
      <Nav />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Products />
        <About />
      </main>
      <Footer />
    </>
  )
}

export default App
