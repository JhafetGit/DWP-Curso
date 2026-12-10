import AcercaDe from "./components/layout/AcercaDe"
import Clientes from "./components/layout/Clientes"
import Contacto from "./components/layout/Contacto"
import Footer from "./components/layout/Footer"
import Header from "./components/layout/Header"
import Hero from "./components/layout/Hero"
import Trabajos from "./components/layout/Trabajos"

function App() {

  return (
    <>
      <Header />
      <Hero />
      <Clientes />
      <Trabajos />
      <AcercaDe />
      <Contacto />
      <Footer />
    </>
  )
}

export default App
