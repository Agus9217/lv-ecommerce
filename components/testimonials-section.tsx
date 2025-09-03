import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "María González",
    role: "Propietaria",
    content:
      "Excelente calidad en las puertas blindadas. La instalación fue perfecta y el servicio post-venta excepcional. Muy recomendable.",
    rating: 5,
    avatar: "/professional-woman-smiling.png",
  },
  {
    name: "Carlos Rodríguez",
    role: "Arquitecto",
    content:
      "Trabajamos con LV en varios proyectos. Su profesionalismo y calidad de productos es consistente. Los recomiendo sin dudas.",
    rating: 5,
    avatar: "/professional-man-architect-portrait.jpg",
  },
  {
    name: "Ana Martínez",
    role: "Constructora",
    content:
      "Los servicios de demolición fueron impecables. Cumplieron con todos los plazos y dejaron el sitio completamente limpio.",
    rating: 5,
    avatar: "/professional-woman-construction-manager.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-4">Lo Que Dicen Nuestros Clientes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mayor recompensa. Conoce sus experiencias trabajando con
            nosotros.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                      <AvatarFallback>
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
