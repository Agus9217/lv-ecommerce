import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Shield, Clock, Award } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/20 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                +20 años de experiencia
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Aberturas de <span className="text-primary">Alta Calidad</span> y{" "}
                <span className="text-primary">Demoliciones</span> Profesionales
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-lg">
                Especialistas en puertas, ventanas, portones y servicios de demolición. Calidad garantizada y atención
                personalizada para cada proyecto.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/productos">
                  Ver Productos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                <Link href="/contacto">Solicitar Presupuesto</Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold">Garantía</div>
                  <div className="text-sm text-muted-foreground">5 años</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold">Entrega</div>
                  <div className="text-sm text-muted-foreground">15-30 días</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold">Calidad</div>
                  <div className="text-sm text-muted-foreground">Certificada</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content - Hero image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/30">
              <img
                src="/modern-construction-site-with-doors-and-windows-in.jpg"
                alt="Instalación profesional de aberturas"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-background border rounded-xl p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">+500 Proyectos</div>
                  <div className="text-sm text-muted-foreground">Completados exitosamente</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
