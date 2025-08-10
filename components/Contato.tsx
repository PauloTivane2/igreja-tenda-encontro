"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react"

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui você implementaria o envio do formulário
    console.log("Formulário enviado:", formData)
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
    setFormData({ nome: "", email: "", mensagem: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contato" className="py-20 bg-church-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-church-brown mb-6">Entre em Contato</h2>
          <p className="text-lg text-church-sage max-w-2xl mx-auto">
            Estamos aqui para você! Entre em contato conosco para oração, dúvidas ou para conhecer mais sobre nossa
            igreja.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Informações de Contato */}
          <div className="space-y-8">
            <Card className="bg-white border-church-beige shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-church-brown text-center">
                  Informações da Igreja
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-church-gold p-3 rounded-full flex-shrink-0">
                    <MapPin className="h-6 w-6 text-church-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-church-brown mb-1">Endereço</h4>
                    <p className="text-church-sage">
                      Rua da Esperança, 123
                      <br />
                      Bairro Jardim da Paz
                      <br />
                      CEP: 12345-678 - Cidade/UF
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-church-gold p-3 rounded-full flex-shrink-0">
                    <Phone className="h-6 w-6 text-church-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-church-brown mb-1">Telefone</h4>
                    <p className="text-church-sage">
                      (11) 9999-9999
                      <br />
                      (11) 8888-8888
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-church-gold p-3 rounded-full flex-shrink-0">
                    <Mail className="h-6 w-6 text-church-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-church-brown mb-1">E-mail</h4>
                    <p className="text-church-sage">
                      contato@iited.org.br
                      <br />
                      pastor@iited.org.br
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-church-gold p-3 rounded-full flex-shrink-0">
                    <Clock className="h-6 w-6 text-church-brown" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-church-brown mb-1">Horário de Atendimento</h4>
                    <p className="text-church-sage">
                      Segunda a Sexta: 9h às 17h
                      <br />
                      Sábado: 9h às 12h
                      <br />
                      Domingo: Após os cultos
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Botões de Ação Rápida */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                className="bg-green-600 hover:bg-green-700 text-white p-6 h-auto flex flex-col items-center space-y-2"
                onClick={() => window.open("https://wa.me/5511999999999", "_blank")}
              >
                <MessageCircle className="h-8 w-8" />
                <span className="font-semibold">WhatsApp</span>
              </Button>

              <Button
                variant="outline"
                className="border-church-bronze text-church-bronze hover:bg-church-bronze hover:text-white p-6 h-auto flex flex-col items-center space-y-2 bg-transparent"
                onClick={() => window.open("https://maps.google.com", "_blank")}
              >
                <MapPin className="h-8 w-8" />
                <span className="font-semibold">Localização</span>
              </Button>
            </div>
          </div>

          {/* Formulário de Contato */}
          <Card className="bg-white border-church-beige shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-church-brown text-center">Envie sua Mensagem</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-semibold text-church-brown mb-2">
                    Nome Completo *
                  </label>
                  <Input
                    id="nome"
                    name="nome"
                    type="text"
                    required
                    value={formData.nome}
                    onChange={handleChange}
                    className="border-church-beige focus:border-church-gold"
                    placeholder="Digite seu nome completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-church-brown mb-2">
                    E-mail *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="border-church-beige focus:border-church-gold"
                    placeholder="Digite seu e-mail"
                  />
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-semibold text-church-brown mb-2">
                    Mensagem *
                  </label>
                  <Textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    value={formData.mensagem}
                    onChange={handleChange}
                    className="border-church-beige focus:border-church-gold min-h-[120px]"
                    placeholder="Digite sua mensagem, pedido de oração ou dúvida..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-church-gold hover:bg-church-bronze text-church-brown font-semibold py-3"
                >
                  Enviar Mensagem
                </Button>
              </form>

              <div className="mt-6 p-4 bg-church-lightGold rounded-lg">
                <p className="text-sm text-church-sage text-center">
                  <strong>Pedidos de Oração:</strong> Sua solicitação será tratada com carinho e confidencialidade pela
                  nossa equipe de intercessão.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
