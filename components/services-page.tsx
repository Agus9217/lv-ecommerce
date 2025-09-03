import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Hammer, Wrench, Truck, HeadphonesIcon, Shield, Clock, Award, CheckCircle } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Hammer,
    title: "Demoliciones Profesionales",
    description: "Servicios especializados de demolición con equipos de última generación y personal capacitado.",
    features: [
      "Demolición controlada y segura",
      "Limpieza completa de escombros",
      "Gestión de permisos municipales",
      "Equipos especializados",
      "Personal certificado",
      "Seguro de responsabilidad civil",
    ],
    price: "Desde $50.000",
    duration: "1-5 días",
  },
  {
    icon: Wrench,
    title: "Instalación Especializada",
    description: "Instalación profesional de todas nuestras aberturas con garantía de calidad.",
    features: [
      "Instalación certificada",
      "Herramientas profesionales",
      "Garantía de instalación",
      "Ajustes y calibración",
      "Pruebas de funcionamiento",
      "Capacitación de uso",
    ],
    price: "Incluido en productos",
    duration: "1-2 días",
  },
  {
    icon: Truck,
    title: "Entrega y Logística",
    description: "Servicio de entrega segura y puntual en toda la región metropolitana.",
    features: [
      "Entrega programada",
      "Embalaje profesional",
      "Seguimiento en tiempo real",
      "Carga y descarga incluida",
      "Seguro de transporte",
      "Entrega en planta alta",
    ],
    price: "Gratis > $100.000",
    duration: "15-30 días",
  },
  {
    icon: HeadphonesIcon,
    title: "Asesoramiento Técnico",
    description: "Consultoría especializada para ayudarte a elegir la mejor solución para tu proyecto.",
    features: [
      "Consulta gratuita",
      "Medición a domicilio",
      "Presupuesto detallado",
      "Recomendaciones técnicas",
      "Planificación de proyecto",
      "Seguimiento post-venta",
    ],
    price: "Gratuito",
    duration: "Inmediato",
  },
]

const processSteps = [
  {
    step: "01",
    title: "Consulta Inicial",
    description: "Contactanos para una consulta gratuita donde evaluaremos tus necesidades específicas.",
  },
  {
    step: "02",
    title: "Visita Técnica",
    description: "Nuestro equipo realiza una visita para tomar medidas y evaluar las condiciones del sitio.",
  },
  {
    step: "03",
    title: "Propuesta Personalizada",
    description: "Desarrollamos una propuesta técnica y comercial adaptada a tu proyecto y presupuesto.",
  },
  {
    step: "04",
    title: "Ejecución del Proyecto",
    description: "Llevamos a cabo el trabajo con los más altos estándares de calidad y seguridad.",
  },
  {
    step: "05",
    title: "Entrega y Seguimiento",
    description: "Entregamos el proyecto terminado y brindamos seguimiento para garantizar tu satisfacción.",
  },
]

export function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <Badge variant="secondary" className="mb-4">
          Nuestros Servicios
        </Badge>
        <h1 className="text-4xl lg:text-5xl font-bold text-balance mb-6">
          Servicios <span className="text-primary">Integrales</span> para tu Proyecto
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Ofrecemos una gama completa de servicios profesionales, desde la consultoría inicial hasta la instalación
          final, garantizando la máxima calidad en cada etapa de tu proyecto.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {services.map((service, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline">{service.price}</Badge>
                    <Badge variant="outline">{service.duration}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{service.description}</p>
              <div className="space-y-2">
                <h4 className="font-semibold">Incluye:</h4>
                <ul className="space-y-1">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Button className="w-full" asChild>
                <Link href="/contacto">Solicitar Información</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Process Section */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Nuestro Proceso de Trabajo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Seguimos un proceso estructurado para garantizar que cada proyecto se ejecute de manera eficiente y con los
            mejores resultados.
          </p>
        </div>
        <div className="grid md:grid-cols-5 gap-6">
          {processSteps.map((step, index) => (
            <Card key={index} className="text-center relative">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </CardContent>
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30 transform -translate-y-1/2" />
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Guarantees */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Nuestras Garantías</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Respaldamos nuestro trabajo con garantías sólidas que te brindan tranquilidad y confianza.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardContent className="p-8">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Garantía de Calidad</h3>
              <p className="text-muted-foreground mb-4">
                Todos nuestros productos cuentan con garantía de 5 años contra defectos de fabricación.
              </p>
              <Badge>5 años</Badge>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-8">
              <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Garantía de Instalación</h3>
              <p className="text-muted-foreground mb-4">
                Garantizamos la correcta instalación y funcionamiento de todos nuestros productos.
              </p>
              <Badge>2 años</Badge>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-8">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Satisfacción Garantizada</h3>
              <p className="text-muted-foreground mb-4">
                Si no estás completamente satisfecho, trabajaremos hasta que lo estés.
              </p>
              <Badge>100%</Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-12 text-center">
          <h2 className="text-3xl font-bold mb-6">¿Listo para comenzar tu proyecto?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Contáctanos hoy mismo para una consulta gratuita y descubre cómo podemos ayudarte a hacer realidad tu
            proyecto.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contacto">Solicitar Consulta Gratuita</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/productos">Ver Productos</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
