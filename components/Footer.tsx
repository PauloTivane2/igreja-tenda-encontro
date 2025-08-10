import Link from "next/link"
import { Church, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-church-brown text-church-cream">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo e Informações Principais */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-church-gold p-3 rounded-full">
                <Church className="h-8 w-8 text-church-brown" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-church-gold">I.I.T.E.D</h3>
                <p className="text-sm text-church-beige">Igreja Internacional Tenda do Encontro com Deus</p>
              </div>
            </div>

            <p className="text-church-beige mb-6 leading-relaxed">
              Uma igreja onde vidas se encontram com Deus. Venha fazer parte desta família e experimente o amor
              transformador de Jesus Cristo.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-church-gold flex-shrink-0" />
                <span className="text-church-beige text-sm">Rua da Esperança, 123 - Jardim da Paz, Cidade/UF</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-church-gold flex-shrink-0" />
                <span className="text-church-beige text-sm">(11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-church-gold flex-shrink-0" />
                <span className="text-church-beige text-sm">contato@iited.org.br</span>
              </div>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-lg font-bold text-church-gold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#home" className="text-church-beige hover:text-church-gold transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#quem-somos"
                  className="text-church-beige hover:text-church-gold transition-colors duration-200"
                >
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link
                  href="#programacao"
                  className="text-church-beige hover:text-church-gold transition-colors duration-200"
                >
                  Programação
                </Link>
              </li>
              <li>
                <Link
                  href="#ministerios"
                  className="text-church-beige hover:text-church-gold transition-colors duration-200"
                >
                  Ministérios
                </Link>
              </li>
              <li>
                <Link
                  href="#galeria"
                  className="text-church-beige hover:text-church-gold transition-colors duration-200"
                >
                  Galeria
                </Link>
              </li>
              <li>
                <Link
                  href="#contato"
                  className="text-church-beige hover:text-church-gold transition-colors duration-200"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="text-lg font-bold text-church-gold mb-4">Siga-nos</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="#"
                className="bg-church-gold p-3 rounded-full hover:bg-church-bronze transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-church-brown" />
              </a>
              <a
                href="#"
                className="bg-church-gold p-3 rounded-full hover:bg-church-bronze transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-church-brown" />
              </a>
              <a
                href="#"
                className="bg-church-gold p-3 rounded-full hover:bg-church-bronze transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5 text-church-brown" />
              </a>
            </div>

            <div className="bg-church-darkBrown p-4 rounded-lg">
              <h5 className="font-semibold text-church-gold mb-2">Horários dos Cultos</h5>
              <div className="text-sm text-church-beige space-y-1">
                <p>Dom: 10:30 e 19:00</p>
                <p>Ter: 19:30 (Oração)</p>
                <p>Qui: 19:30 (Ensino)</p>
                <p>Sáb: 19:00 (Células)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Linha Divisória */}
        <div className="border-t border-church-sage mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-church-beige text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} I.I.T.E.D - Igreja Internacional Tenda do Encontro com Deus. Todos os
              direitos reservados.
            </p>

            {/* Frase Final */}
            <div className="text-center md:text-right">
              <p className="text-church-gold font-semibold text-lg italic">"Igreja onde vidas se encontram com Deus"</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
