import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Research from '@/components/Research'
import Experience from '@/components/Experience'
import Achievements from '@/components/Achievements'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--fg)] focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--bg)]"
      >
        Skip to content
      </a>
      <div id="top" />
      <Navbar />
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <main id="main">
          <Hero />
          <Projects />
          <Research />
          <Experience />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
