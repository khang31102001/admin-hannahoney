import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Edit, Trash2 } from "lucide-react"

interface HoneyProduct {
  id: string
  name: string
  type: string
  price: number
  stock: number
  status: "active" | "low_stock" | "out_of_stock"
  description: string
}

const sampleProducts: HoneyProduct[] = [
  {
    id: "1",
    name: "Raw Wildflower Honey",
    type: "Wildflower",
    price: 24.99,
    stock: 45,
    status: "active",
    description: "Pure wildflower honey with rich floral notes"
  },
  {
    id: "2",
    name: "Acacia Honey",
    type: "Acacia",
    price: 29.99,
    stock: 8,
    status: "low_stock",
    description: "Light, delicate acacia honey with mild sweetness"
  },
  {
    id: "3",
    name: "Manuka Honey",
    type: "Manuka",
    price: 89.99,
    stock: 0,
    status: "out_of_stock",
    description: "Premium manuka honey with antibacterial properties"
  }
]

export default function ProductManagement() {
  const [products] = useState<HoneyProduct[]>(sampleProducts)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: HoneyProduct["status"]) => {
    switch (status) {
      case "active":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
      case "low_stock":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Low Stock</Badge>
      case "out_of_stock":
        return <Badge variant="destructive">Out of Stock</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Honey Products</h2>
          <p className="text-muted-foreground">
            Manage your honey product inventory
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <Search className="w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <Card key={product.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription>{product.type}</CardDescription>
                </div>
                {getStatusBadge(product.status)}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {product.description}
              </p>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Price:</span>
                  <span className="text-sm">${product.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Stock:</span>
                  <span className="text-sm">{product.stock} units</span>
                </div>
              </div>

              <div className="flex justify-end space-x-2 mt-4">
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="destructive" size="sm">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found</p>
        </div>
      )}
    </div>
  )
}