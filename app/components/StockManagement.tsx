"use client"

import { useState } from "react"
import { useStore } from "../contexts/StoreContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import AddNewProduct from "./AddNewProduct"
import type { Product } from "../../types"

export default function StockManagement() {
  const { products, updateStock, decreaseStock, editProduct } = useStore()
  const [stockUpdates, setStockUpdates] = useState<{ [key: number]: number }>({})
  const [stockDecreases, setStockDecreases] = useState<{ [key: number]: number }>({})
  const [priceUpdates, setPriceUpdates] = useState<{ [key: number]: number }>({})

  const handleStockChange = (productId: number, value: string) => {
    setStockUpdates((prev) => ({ ...prev, [productId]: Number.parseInt(value) || 0 }))
  }

  const handleStockDecrease = (productId: number, value: string) => {
    setStockDecreases((prev) => ({ ...prev, [productId]: Number.parseInt(value) || 0 }))
  }

  const handlePriceChange = (productId: number, value: string) => {
    setPriceUpdates((prev) => ({ ...prev, [productId]: Number.parseFloat(value) || 0 }))
  }

  const handleUpdateStock = (productId: number) => {
    const newStock = stockUpdates[productId]
    if (newStock !== undefined) {
      updateStock(productId, newStock)
      setStockUpdates((prev) => ({ ...prev, [productId]: 0 }))
    }
  }

  const handleDecreaseStock = (productId: number) => {
    const amount = stockDecreases[productId]
    if (amount !== undefined) {
      decreaseStock(productId, amount)
      setStockDecreases((prev) => ({ ...prev, [productId]: 0 }))
    }
  }

  const handleUpdatePrice = (product: Product) => {
    const newPrice = priceUpdates[product.id]
    if (newPrice !== undefined) {
      editProduct({ ...product, price: newPrice })
      setPriceUpdates((prev) => ({ ...prev, [product.id]: 0 }))
    }
  }

  return (
    <div className="space-y-8">
      <AddNewProduct />
      <Card>
        <CardHeader>
          <CardTitle>จัดการสต็อกสินค้า</CardTitle>
        </CardHeader>
        <CardContent>
          {products.map((product) => (
            <div key={product.id} className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded"
                />
                <span>{product.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  value={priceUpdates[product.id] || product.price}
                  onChange={(e) => handlePriceChange(product.id, e.target.value)}
                  className="w-24"
                  placeholder="ราคา"
                />
                <Button onClick={() => handleUpdatePrice(product)}>อัพเดทราคา</Button>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  value={stockUpdates[product.id] || ""}
                  onChange={(e) => handleStockChange(product.id, e.target.value)}
                  className="w-20"
                  placeholder="เพิ่ม"
                />
                <Button onClick={() => handleUpdateStock(product.id)}>เพิ่ม</Button>
                <Input
                  type="number"
                  value={stockDecreases[product.id] || ""}
                  onChange={(e) => handleStockDecrease(product.id, e.target.value)}
                  className="w-20"
                  placeholder="ลด"
                />
                <Button onClick={() => handleDecreaseStock(product.id)} variant="destructive">
                  ลด
                </Button>
              </div>
              <span>สต็อกปัจจุบัน: {product.stock}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

