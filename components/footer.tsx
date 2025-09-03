import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lv-logo.jpg-wfEmNPwpzOQbt7D7mdwJ0GOT7flrSt.jpeg"
                alt="LV Aberturas de Demoliciones"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-muted-foreground text-sm">
              Especialistas en aberturas de alta calidad y servicios profesionales de demolición. Más de 20 años de
              experiencia en el sector.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="p-2">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Enlaces Rápidos</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/productos" className="text-sm text-muted-foreground hover:text-primary">
                Productos
              </Link>
              <Link href="/servicios" className="text-sm text-muted-foreground hover:text-primary">
                Servicios
              </Link>
              <Link href="/proyectos" className="text-sm text-muted-foreground hover:text-primary">
                Proyectos
              </Link>
              <Link href="/nosotros" className="text-sm text-muted-foreground hover:text-primary">
                Sobre Nosotros
              </Link>
              <Link href="/contacto" className="text-sm text-muted-foreground hover:text-primary">
                Contacto
              </Link>
            </nav>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-semibold">Productos</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/productos?category=Puertas" className="text-sm text-muted-foreground hover:text-primary">
                Puertas Blindadas
              </Link>
              <Link href="/productos?category=Ventanas" className="text-sm text-muted-foreground hover:text-primary">
                Ventanas de Aluminio
              </Link>
              <Link href="/productos?category=Portones" className="text-sm text-muted-foreground hover:text-primary">
                Portones Automáticos
              </Link>
              <Link href="/servicios/demoliciones" className="text-sm text-muted-foreground hover:text-primary">
                Servicios de Demolición
              </Link>
              <Link href="/servicios/instalacion" className="text-sm text-muted-foreground hover:text-primary">
                Instalación Profesional
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+54 11 1234-5678</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@lvaberturas.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Buenos Aires, Argentina</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span>Lun - Vie: 8:00 - 18:00</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Newsletter */}
        <div className="text-center mb-8">
          <h3 className="font-semibold mb-2">Suscríbete a nuestro newsletter</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Recibe las últimas novedades y ofertas especiales directamente en tu email
          </p>
          <div className="flex max-w-md mx-auto gap-2">
            <Input type="email" placeholder="Tu email" className="flex-1" />
            <Button>Suscribirse</Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div>© 2024 LV Aberturas de Demoliciones. Todos los derechos reservados.</div>
          <nav className="flex gap-6">
            <Link href="/politicas/privacidad" className="hover:text-primary">
              Política de Privacidad
            </Link>
            <Link href="/politicas/terminos" className="hover:text-primary">
              Términos y Condiciones
            </Link>
            <Link href="/politicas/cookies" className="hover:text-primary">
              Política de Cookies
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
