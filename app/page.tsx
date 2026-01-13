import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import SpecializedServices from './components/SpecializedServices'
import About from './components/About'
import BetterWay from './components/BetterWay'
import Credentials from './components/Credentials'
import FAQ from './components/FAQ'
import Resources from './components/Resources'
import InstitutionalServices from './components/InstitutionalServices'
import LocalSEO from './components/LocalSEO'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <SpecializedServices />
      <About />
      <BetterWay />
      <Credentials />
      <FAQ />
      <Resources />
      <InstitutionalServices />
      <LocalSEO />
      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}
