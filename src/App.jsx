import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import StubSection from './components/StubSection.jsx'
import Footer from './components/Footer.jsx'
import DriftSparkles from './components/DriftSparkles.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link pill" href="#main">
        Skip to content
      </a>
      <div id="top">
        <Header />
        <DriftSparkles />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Intro />
          <Services />
          <About />
          <StubSection
            id="credentials"
            title="Credentials"
            note="[PLACEHOLDER: courses completed, as text. Dates to confirm.]"
          />
          <StubSection
            id="before-your-visit"
            title="Before your visit"
            note="[PLACEHOLDER: her booking policies and prep steps]"
          />
          {/* PLACEHOLDER target for Book links until the booking popup exists (pass 6) */}
          <StubSection id="book" title="Book a visit" note="[PLACEHOLDER: booking popup comes later]" />
        </main>
      </div>
      <Footer />
    </>
  )
}
