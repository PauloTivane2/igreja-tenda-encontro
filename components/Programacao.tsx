import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Calendar, Users } from "lucide-react"

export default function Programacao() {
  const programacao = [
    {
      dia: "Domingo",
      eventos: [
        { tipo: "Escola Dominical", horario: "09:00", icon: Users },
        { tipo: "Culto de Celebração", horario: "10:30", icon: Calendar },
        { tipo: "Culto da Família", horario: "19:00", icon: Users },
      ],
    },
    {
      dia: "Terça-feira",
      eventos: [{ tipo: "Culto de Oração", horario: "19:30", icon: Calendar }],
    },
    {
      dia: "Quinta-feira",
      eventos: [{ tipo: "Culto de Ensino", horario: "19:30", icon: Calendar }],
    },
    {
      dia: "Sábado",
      eventos: [{ tipo: "Células (Grupos Pequenos)", horario: "19:00", icon: Users }],
    },
  ]

  return (
    <section id="programacao" className="py-20 bg-church-lightGold">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-church-brown mb-6">Nossa Programação</h2>
          <p className="text-lg text-church-sage max-w-2xl mx-auto">
            Participe dos nossos cultos e atividades. Todos são bem-vindos para adorar e crescer juntos na presença de
            Deus.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programacao.map((dia, index) => (
            <Card
              key={index}
              className="bg-white border-church-beige shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardHeader className="bg-church-gold text-center">
                <CardTitle className="text-xl font-bold text-church-brown">{dia.dia}</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {dia.eventos.map((evento, eventIndex) => {
                    const IconComponent = evento.icon
                    return (
                      <div key={eventIndex} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 p-2 bg-church-beige rounded-full">
                          <IconComponent className="h-4 w-4 text-church-bronze" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-church-brown text-sm">{evento.tipo}</h4>
                          <div className="flex items-center space-x-1 mt-1">
                            <Clock className="h-3 w-3 text-church-sage" />
                            <span className="text-church-sage text-sm">{evento.horario}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Card className="bg-church-cream border-church-gold max-w-2xl mx-auto">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-church-brown mb-3">Células - Grupos Pequenos</h3>
              <p className="text-church-sage">
                Nossas células acontecem aos sábados em diversos bairros da cidade. São grupos pequenos onde cultivamos
                relacionamentos, estudamos a Palavra e oramos uns pelos outros. Entre em contato para encontrar a célula
                mais próxima de você!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
