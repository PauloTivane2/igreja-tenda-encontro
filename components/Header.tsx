"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Church } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { href: "#home", label: "Home" },
    { href: "#quem-somos", label: "Quem Somos" },
    { href: "#programacao", label: "Programação" },
    { href: "#ministerios", label: "Ministérios" },
    { href: "#galeria", label: "Galeria" },
    { href: "#contato", label: "Contato" },
  ]

  return (
    <header className="bg-church-cream shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="#home" className="flex items-center space-x-3">
            <div className="bg-church-gold p-2 rounded-full">
              <Church className="h-6 w-6 text-church-brown" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-church-brown text-lg">I.I.T.E.D</span>
              <span className="text-xs text-church-sage hidden sm:block">Igreja Internacional Tenda do Encontro</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-church-brown hover:text-church-bronze transition-colors duration-200 font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-church-brown"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-church-beige">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-church-brown hover:text-church-bronze transition-colors duration-200 font-medium px-4 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
