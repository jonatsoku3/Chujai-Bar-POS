"use client"

import { useState } from "react"
import { useStore } from "../contexts/StoreContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Promotion } from "../../types"

export default function PromotionManagement() {
  const { products, promotions, addPromotion, editPromotion, deletePromotion } = useStore()
  const [newPromotion, setNewPromotion] = useState<Omit<Promotion, "id">>({
    name: "",
    productId: 0,
    requiredQuantity: 0,
    discountedPrice: 0,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setNewPromotion((prev) => ({
      ...prev,
      [name]: name === "productId" || name === "requiredQuantity" || name === "discountedPrice" ? Number(value) : value,
    }))
  }

  const handleAddPromotion = () => {
    if (newPromotion.name && newPromotion.productId && newPromotion.requiredQuantity && newPromotion.discountedPrice) {
      addPromotion(newPromotion)
      setNewPromotion({
        name: "",
        productId: 0,
        requiredQuantity: 0,
        discountedPrice: 0,
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>จัดการโปรโมชั่น</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Input name="name" value={newPromotion.name} onChange={handleInputChange} placeholder="ชื่อโปรโมชั่น" />
          <Select onValueChange={(value) => setNewPromotion((prev) => ({ ...prev, productId: Number(value) }))}>
            <SelectTrigger>
              <SelectValue placeholder="เลือกสินค้า" />
            </SelectTrigger>
            <SelectContent>
              {products.map((product) => (
                <SelectItem key={product.id} value={product.id.toString()}>
                  {product.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            name="requiredQuantity"
            type="number"
            value={newPromotion.requiredQuantity || ""}
            onChange={handleInputChange}
            placeholder="จำนวนขวดที่ต้องซื้อ"
          />
          <Input
            name="discountedPrice"
            type="number"
            value={newPromotion.discountedPrice || ""}
            onChange={handleInputChange}
            placeholder="ราคาโปรโมชั่น"
          />
          <Button onClick={handleAddPromotion}>เพิ่มโปรโมชั่น</Button>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">โปรโมชั่นที่มีอยู่</h3>
          {promotions.map((promotion) => (
            <div key={promotion.id} className="flex items-center justify-between mb-2">
              <span>
                {promotion.name} - {products.find((p) => p.id === promotion.productId)?.name}{" "}
                {promotion.requiredQuantity} ขวด {promotion.discountedPrice} บาท
              </span>
              <Button variant="destructive" onClick={() => deletePromotion(promotion.id)}>
                ลบ
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

