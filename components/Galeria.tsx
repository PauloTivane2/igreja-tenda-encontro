"use client"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"

export default function Galeria() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const fotos = [
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Culto de Adoração",
      titulo: "Momentos de Adoração",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Batismo",
      titulo: "Batismos",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Ministério Infantil",
      titulo: "Ministério Infantil",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Comunhão",
      titulo: "Comunhão Fraterna",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Oração",
      titulo: "Momentos de Oração",
    },
    {
      src: "/placeholder.svg?height=400&width=600",
      alt: "Jovens",
      titulo: "Ministério de Jovens",
    },
  ]

  const videos = [
    {
      thumbnail: "/placeholder.svg?height=300&width=400",
      titulo: "Louvor e Adoração",
      duracao: "15:30",
    },
    {
      thumbnail: "/placeholder.svg?height=300&width=400",
      titulo: "Palavra do Pastor",
      duracao: "45:20",
    },
    {
      thumbnail: "/placeholder.svg?height=300&width=400",
      titulo: "Testemunhos",
      duracao: "8:45",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % fotos.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + fotos.length) % fotos.length)
  }

  return (
    <section id="galeria" className="py-20 bg-church-lightGold">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-church-brown mb-6">Nossa Galeria</h2>
          <p className="text-lg text-church-sage max-w-2xl mx-auto">
            Reviva os momentos especiais da nossa comunidade e veja como Deus tem se movido em nosso meio através de
            fotos e vídeos.
          </p>
        </div>

        {/* Carrossel de Fotos */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-church-brown text-center mb-8">Momentos Especiais</h3>

          <div className="relative max-w-4xl mx-auto">
            <Card className="overflow-hidden shadow-xl">
              <div className="relative h-96 md:h-[500px]">
                <Image
                  src={fotos[currentSlide].src || "/placeholder.svg"}
                  alt={fotos[currentSlide].alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h4 className="text-white text-xl md:text-2xl font-bold">{fotos[currentSlide].titulo}</h4>
                </div>
              </div>
            </Card>

            {/* Controles do Carrossel */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-church-gold"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-6 w-6 text-church-brown" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-church-gold"
              onClick={nextSlide}
            >
              <ChevronRight className="h-6 w-6 text-church-brown" />
            </Button>

            {/* Indicadores */}
            <div className="flex justify-center space-x-2 mt-6">
              {fotos.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentSlide ? "bg-church-gold" : "bg-church-beige"
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Grid de Vídeos */}
        <div>
          <h3 className="text-2xl font-bold text-church-brown text-center mb-8">Vídeos em Destaque</h3>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {videos.map((video, index) => (
              <Card
                key={index}
                className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
              >
                <div className="relative h-48">
                  <Image
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.titulo}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-church-gold p-3 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-6 w-6 text-church-brown fill-current" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duracao}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-church-brown text-center">{video.titulo}</h4>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
