import Footer from './components/footer'
import Navbar from './components/navbar'
import WhatsAppButton from './components/whatsappButton'
import About from './pages/about'
import Brands from './pages/brands'
import Contact from './pages/contact'
import Gallery from './pages/gallery'
import Hero from './pages/hero'
import Services from './pages/services'
import Testimonials from './pages/testimonials'

function App() {
  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Brands />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
