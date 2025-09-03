import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Hammer, Wrench, Truck, HeadphonesIcon } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Hammer,
    title: "Demoliciones Profesionales",
    description: "Servicios especializados de demolición con equipos de última generación y personal capacitado.",
    features: ["Demolición controlada", "Limpieza de escombros", "Permisos incluidos"],
  },
  {
    icon: Wrench,
    title: "Instalación Especializada",
    description: "Instalación profesional de todas nuestras aberturas con garantía de calidad.",
    features: ["Instalación certificada", "Herramientas profesionales", "Garantía de instalación"],
  },
  {
    icon: Truck,
    title: "Entrega a Domicilio",
    description: "Servicio de entrega segura y puntual en toda la región metropolitana.",
    features: ["Entrega programada", "Embalaje seguro", "Seguimiento en tiempo real"],
  },
  {
    icon: HeadphonesIcon,
    title: "Asesoramiento Técnico",
    description: "Consultoría especializada para ayudarte a elegir la mejor solución para tu proyecto.",
    features: ["Consulta gratuita", "Medición a domicilio", "Presupuesto sin compromiso"],
  },
]

export function ServicesSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos servicios integrales para cubrir todas las necesidades de tu proyecto, desde la consultoría hasta
            la instalación final.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{service.description}</p>
                <ul className="text-sm space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/servicios">Ver Todos los Servicios</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
