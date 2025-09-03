import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Users, Clock, Shield, Target, Heart } from "lucide-react"

export function AboutPage() {
  const stats = [
    { icon: Clock, label: "Años de Experiencia", value: "20+" },
    { icon: Users, label: "Proyectos Completados", value: "500+" },
    { icon: Award, label: "Clientes Satisfechos", value: "98%" },
    { icon: Shield, label: "Garantía", value: "5 años" },
  ]

  const values = [
    {
      icon: Target,
      title: "Calidad",
      description: "Utilizamos solo materiales de primera calidad y técnicas de instalación certificadas.",
    },
    {
      icon: Heart,
      title: "Compromiso",
      description: "Nos comprometemos con cada proyecto, desde la consulta inicial hasta el servicio post-venta.",
    },
    {
      icon: Shield,
      title: "Confianza",
      description: "Más de 20 años de experiencia nos respaldan como líderes en el sector.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <Badge variant="secondary" className="mb-4">
          Sobre Nosotros
        </Badge>
        <h1 className="text-4xl lg:text-5xl font-bold text-balance mb-6">
          Más de 20 años construyendo <span className="text-primary">confianza</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Somos una empresa familiar especializada en aberturas de alta calidad y servicios profesionales de demolición.
          Nuestra pasión por la excelencia y el compromiso con nuestros clientes nos ha convertido en líderes del
          sector.
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="p-6">
              <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Story */}
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-6">Nuestra Historia</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              LV Aberturas de Demoliciones nació en 2004 como un emprendimiento familiar con la visión de ofrecer
              productos y servicios de la más alta calidad en el sector de aberturas y demoliciones.
            </p>
            <p>
              Comenzamos como un pequeño taller especializado en puertas blindadas, pero gracias a nuestro compromiso
              con la excelencia y la satisfacción del cliente, hemos crecido hasta convertirnos en una empresa líder en
              el mercado.
            </p>
            <p>
              Hoy en día, contamos con un equipo de profesionales altamente capacitados y utilizamos tecnología de
              vanguardia para garantizar que cada proyecto cumpla con los más altos estándares de calidad y seguridad.
            </p>
          </div>
        </div>
        <div className="aspect-[4/3] rounded-2xl overflow-hidden">
          <img
            src="/company-workshop-professional-team-working.jpg"
            alt="Nuestro equipo trabajando"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Nuestros Valores</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Los principios que guían nuestro trabajo y nos permiten brindar el mejor servicio a nuestros clientes.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-8">
                <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-6">Nuestro Equipo</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          Contamos con un equipo de profesionales especializados en cada área, desde el diseño hasta la instalación
          final.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Equipo Técnico</h3>
              <p className="text-sm text-muted-foreground">
                Especialistas en instalación y mantenimiento con certificaciones profesionales.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Target className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Diseño y Planificación</h3>
              <p className="text-sm text-muted-foreground">
                Arquitectos y diseñadores que crean soluciones personalizadas para cada proyecto.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Atención al Cliente</h3>
              <p className="text-sm text-muted-foreground">
                Equipo dedicado a brindar el mejor servicio y acompañamiento en cada etapa.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Mission */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-12 text-center">
          <h2 className="text-3xl font-bold mb-6">Nuestra Misión</h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Brindar soluciones integrales en aberturas y demoliciones, combinando calidad, innovación y servicio
            personalizado para superar las expectativas de nuestros clientes y contribuir al desarrollo de espacios más
            seguros y funcionales.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
