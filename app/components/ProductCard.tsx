import Image from "next/image"
import type { Product } from "../../types"
import { useStore } from "../contexts/StoreContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          width={100}
          height={100}
          className="mx-auto mb-4"
        />
        <p className="text-2xl font-bold text-center">{product.price} บาท</p>
        <p className="text-center">สต็อก: {product.stock}</p>
      </CardContent>
      <CardFooter className="flex justify-center">
        <Button onClick={() => addToCart(product)} disabled={product.stock === 0}>
          เพิ่มลงตะกร้า
        </Button>
      </CardFooter>
    </Card>
  )
}

