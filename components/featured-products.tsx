import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star } from "lucide-react"
import Link from "next/link"

const featuredProducts = [
  {
    id: 1,
    name: "Puerta Blindada Premium",
    category: "Puertas",
    price: "$125.000",
    originalPrice: "$150.000",
    image: "/modern-security-door-steel-reinforced-premium-qual.jpg",
    rating: 4.9,
    reviews: 127,
    badge: "Más Vendido",
    features: ["Cerradura multipunto", "Acero reforzado", "Garantía 5 años"],
  },
  {
    id: 2,
    name: "Ventana Corrediza Aluminio",
    category: "Ventanas",
    price: "$45.000",
    image: "/aluminum-sliding-window-modern-design-double-glass.jpg",
    rating: 4.8,
    reviews: 89,
    badge: "Nuevo",
    features: ["Doble vidriado", "Perfil reforzado", "Fácil mantenimiento"],
  },
  {
    id: 3,
    name: "Portón Automático Seccional",
    category: "Portones",
    price: "$280.000",
    image: "/automatic-sectional-garage-door-modern-residential.jpg",
    rating: 4.9,
    reviews: 56,
    badge: "Premium",
    features: ["Motor incluido", "Control remoto", "Instalación incluida"],
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance mb-4">Productos Destacados</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubre nuestra selección de productos más populares, diseñados para brindar la máxima calidad y
            durabilidad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge
                    className="absolute top-4 left-4"
                    variant={product.badge === "Más Vendido" ? "default" : "secondary"}
                  >
                    {product.badge}
                  </Badge>
                  {product.originalPrice && (
                    <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">Oferta</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{product.category}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <div className="w-full space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">{product.originalPrice}</span>
                    )}
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={`/productos/${product.id}`}>
                      Ver Detalles
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/productos">
              Ver Todos los Productos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
