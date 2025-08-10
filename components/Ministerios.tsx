import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Music, Heart, Baby, MessageCircle, HandHeart } from "lucide-react"

export default function Ministerios() {
  const ministerios = [
    {
      icon: Music,
      title: "Ministério de Louvor",
      description:
        "Conduzindo a igreja em adoração através da música, levantando um som profético que toca o coração de Deus e das pessoas.",
      cor: "bg-church-gold",
    },
    {
      icon: Heart,
      title: "Ministério de Intercessão",
      description:
        "Guerreiros de oração que se colocam na brecha, intercedendo pela igreja, cidade e nações com fervor e dedicação.",
      cor: "bg-church-bronze",
    },
    {
      icon: Baby,
      title: "Ministério Infantil",
      description:
        "Cuidando e ensinando as crianças com amor, plantando sementes da Palavra de Deus nos pequenos corações.",
      cor: "bg-church-mediumBrown",
    },
    {
      icon: MessageCircle,
      title: "Ministério de Evangelismo",
      description:
        "Levando as Boas Novas de salvação às ruas, casas e corações, cumprindo a Grande Comissão de Jesus Cristo.",
      cor: "bg-church-sage",
    },
    {
      icon: HandHeart,
      title: "Ministério de Ação Social",
      description:
        "Expressando o amor de Cristo através de ações práticas, cuidando dos necessitados e promovendo justiça social.",
      cor: "bg-church-darkBrown",
    },
  ]

  return (
    <section id="ministerios" className="py-20 bg-church-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-church-brown mb-6">Nossos Ministérios</h2>
          <p className="text-lg text-church-sage max-w-3xl mx-auto">
            Cada ministério é uma expressão do amor de Deus em ação. Descubra como você pode usar seus dons e talentos
            para servir ao Reino e impactar vidas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ministerios.map((ministerio, index) => {
            const IconComponent = ministerio.icon
            return (
              <Card
                key={index}
                className="bg-white border-church-beige shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`mx-auto mb-4 p-4 ${ministerio.cor} rounded-full w-20 h-20 flex items-center justify-center`}
                  >
                    <IconComponent className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-church-brown">{ministerio.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-church-sage text-center leading-relaxed">{ministerio.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <Card className="bg-church-lightGold border-church-gold max-w-3xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-church-brown mb-4">Faça Parte de um Ministério</h3>
              <p className="text-church-sage text-lg mb-6">
                Deus tem um chamado específico para sua vida. Venha descobrir como seus dons podem ser usados para
                edificar o Reino e abençoar vidas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center px-6 py-3 bg-church-gold hover:bg-church-bronze text-church-brown font-semibold rounded-lg transition-colors duration-200"
                >
                  Quero Servir
                </a>
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-church-bronze text-church-bronze hover:bg-church-bronze hover:text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  Saiba Mais
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
