import Header from "@/components/Header"
import Hero from "@/components/Hero"
import QuemSomos from "@/components/QuemSomos"
import Programacao from "@/components/Programacao"
import Ministerios from "@/components/Ministerios"
import Galeria from "@/components/Galeria"
import Contato from "@/components/Contato"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <QuemSomos />
      <Programacao />
      <Ministerios />
      <Galeria />
      <Contato />
      <Footer />
    </main>
  )
}
