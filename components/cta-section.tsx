import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-4">¿Listo para tu Próximo Proyecto?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
              Contáctanos hoy mismo para recibir un presupuesto personalizado y sin compromiso. Nuestro equipo de
              expertos está listo para ayudarte.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                <Link href="/contacto">Solicitar Presupuesto</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                asChild
              >
                <Link href="/productos">Ver Catálogo</Link>
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3">
                <Phone className="h-5 w-5" />
                <span>+54 11 1234-5678</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Mail className="h-5 w-5" />
                <span>info@lvaberturas.com</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <MapPin className="h-5 w-5" />
                <span>Buenos Aires, Argentina</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
