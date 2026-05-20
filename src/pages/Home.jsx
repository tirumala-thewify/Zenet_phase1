import About from '../components/home/About'
import Contact from '../components/home/Contact'
import CTA from '../components/home/CTA'
import FAQ from '../components/home/FAQ'
import Hero from '../components/home/Hero'
import Plans from '../components/home/Plans'
import Testimonials from '../components/home/Testimonials'

function Home() {
  return (
    <>
      <Hero />
      <Plans showVisual={false} />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <CTA />
    </>
  )
}

export default Home
