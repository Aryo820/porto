import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a
        className="fixed top-3 left-3 z-[1000] rounded-sm bg-ink px-[18px] py-3 text-[0.9375rem] font-semibold text-white -translate-y-[160%] transition-transform duration-200 ease-snap focus:translate-y-0 focus:outline-lime"
        href="#konten"
      >
        Lewati ke konten utama
      </a>
      <Header />
      <main id="konten" className="focus:outline-none" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
