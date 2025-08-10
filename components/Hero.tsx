import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-b from-church-cream to-church-lightGold">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Texto Principal */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-church-brown leading-tight">
                Igreja onde vidas se
                <span className="text-church-gold block">encontram com Deus</span>
              </h1>
              <p className="text-lg text-church-sage max-w-lg">
                Bem-vindos à I.I.T.E.D - Igreja Internacional Tenda do Encontro com Deus. Um lugar de adoração, comunhão
                e transformação de vidas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-church-gold hover:bg-church-bronze text-church-brown font-semibold">
                Participe dos Cultos
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-church-bronze text-church-bronze hover:bg-church-bronze hover:text-white bg-transparent"
              >
                Conheça Nossa História
              </Button>
            </div>
          </div>

          {/* Imagem da Igreja */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Igreja I.I.T.E.D"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Versículo em Pergaminho */}
            <Card className="absolute -bottom-6 left-4 right-4 bg-church-lightGold border-church-gold shadow-xl">
              <div className="p-6 text-center">
                <p className="text-church-brown font-medium italic text-lg mb-2">
                  "Moisés costumava armar a Tenda fora do acampamento, longe dele, e a chamava Tenda do Encontro."
                </p>
                <p className="text-church-sage font-semibold">Êxodo 33:7</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
