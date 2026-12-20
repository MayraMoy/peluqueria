import Navbar from './components/navbar'
import WhatsAppButton from './components/whatsappButton'
import Hero from './pages/hero'

function App() {
  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <Navbar />
      <main>
        <Hero />
      </main>
      <WhatsAppButton />
    </div>
  )
}

export default App
