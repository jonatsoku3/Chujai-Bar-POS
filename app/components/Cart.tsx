"use client"

import { useState } from "react"
import { useStore } from "../contexts/StoreContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import type { CartItem } from "../../types"

export default function Cart() {
  const { cart, removeFromCart, promotions, checkout } = useStore()
  const [paymentMethod, setPaymentMethod] = useState<string>("")
  const [customerName, setCustomerName] = useState("")

  const calculateItemTotal = (item: CartItem) => {
    const promotion = promotions.find((p) => p.productId === item.id && item.quantity >= p.requiredQuantity)
    if (promotion) {
      const promotionSets = Math.floor(item.quantity / promotion.requiredQuantity)
      const remainingItems = item.quantity % promotion.requiredQuantity
      return promotionSets * promotion.discountedPrice + remainingItems * item.price
    }
    return item.quantity * item.price
  }

  const total = cart.reduce((sum, item) => sum + calculateItemTotal(item), 0)

  const handleCheckout = async () => {
    if (paymentMethod && customerName) {
      await checkout(paymentMethod, customerName)
      setCustomerName("")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>ตะกร้าสินค้า</CardTitle>
      </CardHeader>
      <CardContent>
        {cart.length === 0 ? (
          <p>ไม่มีสินค้าในตะกร้า</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between items-center mb-2">
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>{calculateItemTotal(item)} บาท</span>
                <Button variant="destructive" size="sm" onClick={() => removeFromCart(item.id)}>
                  ลบ
                </Button>
              </li>
            ))}
          </ul>
        )}
        <p className="font-bold mt-4">รวม: {total} บาท</p>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-2">
        <Input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="ชื่อลูกค้า"
          className="mb-2"
        />
        <Select onValueChange={setPaymentMethod}>
          <SelectTrigger>
            <SelectValue placeholder="เลือกวิธีการชำระเงิน" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cash">เงินสด</SelectItem>
            <SelectItem value="qr">สแกนจ่าย</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={handleCheckout} disabled={cart.length === 0 || !paymentMethod || !customerName}>
          ชำระเงิน
        </Button>
      </CardFooter>
    </Card>
  )
}

