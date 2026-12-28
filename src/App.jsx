import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Credentials from './components/Credentials.jsx'
import BeforeVisit from './components/BeforeVisit.jsx'
import BookVisit from './components/BookVisit.jsx'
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
          <Credentials />
          <BeforeVisit />
          <BookVisit />
        </main>
      </div>
      <Footer />
    </>
  )
}
