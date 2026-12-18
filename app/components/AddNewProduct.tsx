"use client"

import { useState } from "react"
import { useStore } from "../contexts/StoreContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AddNewProduct() {
  const { addNewProduct } = useStore()
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: 0,
    image: "",
    stock: 0,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setNewProduct((prev) => ({
      ...prev,
      [name]: name === "price" || name === "stock" ? Number(value) : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addNewProduct(newProduct)
    setNewProduct({ name: "", price: 0, image: "", stock: 0 })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>เพิ่มสินค้าใหม่</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input name="name" value={newProduct.name} onChange={handleInputChange} placeholder="ชื่อสินค้า" required />
          <Input
            name="price"
            type="number"
            value={newProduct.price}
            onChange={handleInputChange}
            placeholder="ราคา"
            required
          />
          <Input name="image" value={newProduct.image} onChange={handleInputChange} placeholder="URL รูปภาพ" required />
          <Input
            name="stock"
            type="number"
            value={newProduct.stock}
            onChange={handleInputChange}
            placeholder="จำนวนในสต็อก"
            required
          />
          <Button type="submit">เพิ่มสินค้า</Button>
        </form>
      </CardContent>
    </Card>
  )
}

