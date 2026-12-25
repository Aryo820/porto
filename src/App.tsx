import { useLayoutEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { QuickFacts } from './components/QuickFacts'
import { Projects } from './components/Projects'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { applyTheme, getInitialTheme, revealTheme, storeTheme, type Theme, type ThemeOrigin } from './lib/theme'

function getRevealOrigin(event: MouseEvent<HTMLButtonElement>): ThemeOrigin {
  const usesPointerCoords = event.detail !== 0 && (event.clientX !== 0 || event.clientY !== 0)

  if (usesPointerCoords) {
    return { x: event.clientX, y: event.clientY }
  }

  const rect = event.currentTarget.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useLayoutEffect(() => {
    applyTheme(theme)
    storeTheme(theme)
  }, [theme])

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    revealTheme(getRevealOrigin(event), () => {
      flushSync(() => {
        setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
      })
    })
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        className="fixed top-3 left-3 z-[1000] -translate-y-[160%] rounded-sm border border-primary bg-bg px-md py-3 font-body text-label-lg text-primary transition-transform duration-200 focus:translate-y-0"
        href="#konten"
      >
        Lewati ke konten utama
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="konten" className="flex-1 focus:outline-none" tabIndex={-1}>
        <Hero theme={theme} />
        <QuickFacts />
        <About theme={theme} />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
