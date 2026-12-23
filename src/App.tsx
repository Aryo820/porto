import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { QuickFacts } from './components/QuickFacts'
import { Projects } from './components/Projects'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        className="fixed top-3 left-3 z-[1000] -translate-y-[160%] rounded-sm border border-primary bg-bg px-md py-3 font-body text-label-lg text-primary transition-transform duration-200 focus:translate-y-0"
        href="#konten"
      >
        Lewati ke konten utama
      </a>
      <Header />
      <main id="konten" className="flex-1 focus:outline-none" tabIndex={-1}>
        <Hero />
        <QuickFacts />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
