"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Search, Filter, Star, ShoppingCart, Eye } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { toast } from "@/hooks/use-toast"

const products = [
  {
    id: 1,
    name: "Puerta Blindada Premium",
    category: "Puertas",
    subcategory: "Blindadas",
    price: 125000,
    originalPrice: 150000,
    image: "/modern-security-door-steel-reinforced-premium-qual.jpg",
    rating: 4.9,
    reviews: 127,
    badge: "Más Vendido",
    inStock: true,
    features: ["Cerradura multipunto", "Acero reforzado", "Garantía 5 años"],
  },
  {
    id: 2,
    name: "Ventana Corrediza Aluminio",
    category: "Ventanas",
    subcategory: "Corredizas",
    price: 45000,
    image: "/aluminum-sliding-window-modern-design-double-glass.jpg",
    rating: 4.8,
    reviews: 89,
    badge: "Nuevo",
    inStock: true,
    features: ["Doble vidriado", "Perfil reforzado", "Fácil mantenimiento"],
  },
  {
    id: 3,
    name: "Portón Automático Seccional",
    category: "Portones",
    subcategory: "Automáticos",
    price: 280000,
    image: "/automatic-sectional-garage-door-modern-residential.jpg",
    rating: 4.9,
    reviews: 56,
    badge: "Premium",
    inStock: true,
    features: ["Motor incluido", "Control remoto", "Instalación incluida"],
  },
  {
    id: 4,
    name: "Puerta de Entrada Clásica",
    category: "Puertas",
    subcategory: "Entrada",
    price: 85000,
    image: "/classic-wooden-entrance-door-elegant-design.jpg",
    rating: 4.7,
    reviews: 203,
    inStock: true,
    features: ["Madera maciza", "Herrajes de calidad", "Diseño clásico"],
  },
  {
    id: 5,
    name: "Ventana Batiente PVC",
    category: "Ventanas",
    subcategory: "Batientes",
    price: 52000,
    image: "/pvc-casement-window-white-double-glazed.jpg",
    rating: 4.6,
    reviews: 145,
    inStock: false,
    features: ["PVC de alta calidad", "Aislación térmica", "Bajo mantenimiento"],
  },
  {
    id: 6,
    name: "Portón Corredizo Manual",
    category: "Portones",
    subcategory: "Manuales",
    price: 95000,
    image: "/manual-sliding-gate-steel-residential.jpg",
    rating: 4.5,
    reviews: 78,
    inStock: true,
    features: ["Acero galvanizado", "Ruedas industriales", "Fácil operación"],
  },
]

const categories = ["Todas", "Puertas", "Ventanas", "Portones"]
const subcategories = {
  Puertas: ["Todas", "Blindadas", "Entrada", "Interior"],
  Ventanas: ["Todas", "Corredizas", "Batientes", "Proyectantes"],
  Portones: ["Todas", "Automáticos", "Manuales", "Seccionales"],
}

export function ProductCatalog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todas")
  const [selectedSubcategory, setSelectedSubcategory] = useState("Todas")
  const [priceRange, setPriceRange] = useState([0, 300000])
  const [sortBy, setSortBy] = useState("featured")
  const [showInStock, setShowInStock] = useState(false)

  const { addItem } = useCart()

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "Todas" || product.category === selectedCategory
    const matchesSubcategory = selectedSubcategory === "Todas" || product.subcategory === selectedSubcategory
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesStock = !showInStock || product.inStock

    return matchesSearch && matchesCategory && matchesSubcategory && matchesPrice && matchesStock
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleAddToCart = (product: (typeof products)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      inStock: product.inStock,
    })

    toast({
      title: "Producto agregado al carrito",
      description: `${product.name} se agregó correctamente a tu carrito.`,
    })
  }

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Categoría</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={selectedCategory === category}
                onCheckedChange={() => setSelectedCategory(category)}
              />
              <label htmlFor={category} className="text-sm cursor-pointer">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {selectedCategory !== "Todas" && subcategories[selectedCategory as keyof typeof subcategories] && (
        <div>
          <h3 className="font-semibold mb-3">Subcategoría</h3>
          <div className="space-y-2">
            {subcategories[selectedCategory as keyof typeof subcategories].map((subcategory) => (
              <div key={subcategory} className="flex items-center space-x-2">
                <Checkbox
                  id={subcategory}
                  checked={selectedSubcategory === subcategory}
                  onCheckedChange={() => setSelectedSubcategory(subcategory)}
                />
                <label htmlFor={subcategory} className="text-sm cursor-pointer">
                  {subcategory}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-semibold mb-3">Rango de Precio</h3>
        <div className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={300000}
            min={0}
            step={5000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center space-x-2">
          <Checkbox id="inStock" checked={showInStock} onCheckedChange={setShowInStock} />
          <label htmlFor="inStock" className="text-sm cursor-pointer">
            Solo productos en stock
          </label>
        </div>
      </div>
    </div>
  )

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-balance mb-4">Catálogo de Productos</h1>
        <p className="text-lg text-muted-foreground">
          Descubre nuestra amplia gama de aberturas de alta calidad para tu hogar o proyecto.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <Card className="p-6">
            <h2 className="font-semibold mb-4">Filtros</h2>
            <FilterSidebar />
          </Card>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Search and Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Destacados</SelectItem>
                <SelectItem value="price-low">Precio: Menor a Mayor</SelectItem>
                <SelectItem value="price-high">Precio: Mayor a Menor</SelectItem>
                <SelectItem value="rating">Mejor Valorados</SelectItem>
                <SelectItem value="name">Nombre A-Z</SelectItem>
              </SelectContent>
            </Select>
            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <div className="mt-8">
                  <h2 className="font-semibold mb-4">Filtros</h2>
                  <FilterSidebar />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Mostrando {sortedProducts.length} de {products.length} productos
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.badge && (
                        <Badge variant={product.badge === "Más Vendido" ? "default" : "secondary"}>
                          {product.badge}
                        </Badge>
                      )}
                      {!product.inStock && <Badge variant="destructive">Sin Stock</Badge>}
                    </div>
                    {product.originalPrice && (
                      <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
                        Oferta
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <Button size="sm" variant="secondary" asChild>
                        <Link href={`/productos/${product.id}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          Ver
                        </Link>
                      </Button>
                      <Button size="sm" disabled={!product.inStock} onClick={() => handleAddToCart(product)}>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Agregar
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{product.category}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-sm text-muted-foreground">({product.reviews})</span>
                      </div>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">{product.name}</CardTitle>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <div className="w-full space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-primary">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1" size="sm" asChild>
                        <Link href={`/productos/${product.id}`}>Ver Detalles</Link>
                      </Button>
                      <Button size="sm" variant="outline" disabled={!product.inStock}>
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No se encontraron productos con los filtros aplicados
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("Todas")
                  setSelectedSubcategory("Todas")
                  setPriceRange([0, 300000])
                  setShowInStock(false)
                }}
              >
                Limpiar Filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
