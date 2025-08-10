import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Eye, Star } from "lucide-react"

export default function QuemSomos() {
  const valores = [
    {
      icon: Heart,
      title: "Nossa Missão",
      description:
        "Levar o amor de Cristo a todas as nações, transformando vidas através do poder do Evangelho e formando discípulos comprometidos com o Reino de Deus.",
    },
    {
      icon: Eye,
      title: "Nossa Visão",
      description:
        "Ser uma igreja que impacta gerações, onde cada pessoa encontra seu propósito em Deus e experimenta uma vida abundante em Cristo Jesus.",
    },
    {
      icon: Star,
      title: "Nossos Valores",
      description:
        "Amor incondicional, adoração verdadeira, comunhão genuína, evangelismo apaixonado e serviço ao próximo como expressão da nossa fé.",
    },
  ]

  return (
    <section id="quem-somos" className="py-20 bg-church-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-church-brown mb-6">Quem Somos</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-church-sage leading-relaxed mb-8">
              A Igreja Internacional Tenda do Encontro com Deus (I.I.T.E.D) é uma comunidade cristã comprometida em ser
              um lugar onde vidas se encontram com o Deus vivo. Fundada no amor de Cristo, nossa igreja é um espaço de
              adoração, crescimento espiritual e comunhão fraterna.
            </p>
            <p className="text-lg text-church-sage leading-relaxed">
              Acreditamos que cada pessoa é preciosa aos olhos de Deus e tem um propósito único. Nossa missão é criar um
              ambiente acolhedor onde todos possam experimentar o amor transformador de Jesus Cristo e crescer em sua
              jornada de fé.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {valores.map((valor, index) => {
            const IconComponent = valor.icon
            return (
              <Card
                key={index}
                className="bg-white border-church-beige shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 bg-church-gold rounded-full w-16 h-16 flex items-center justify-center">
                    <IconComponent className="h-8 w-8 text-church-brown" />
                  </div>
                  <CardTitle className="text-xl font-bold text-church-brown">{valor.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-church-sage text-center leading-relaxed">{valor.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
