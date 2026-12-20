import Navbar from './components/navbar'
import WhatsAppButton from './components/whatsappButton'
import Hero from './pages/hero'
import Services from './pages/services'

function App() {
  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <Navbar />
      <main>
        <Hero />
        <Services />
      </main>
      <WhatsAppButton />
    </div>
  )
}

export default App
