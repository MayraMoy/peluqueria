import Navbar from './components/navbar'
import WhatsAppButton from './components/whatsappButton'
import Gallery from './pages/gallery'
import Hero from './pages/hero'
import Services from './pages/services'

function App() {
  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
      </main>
      <WhatsAppButton />
    </div>
  )
}

export default App
