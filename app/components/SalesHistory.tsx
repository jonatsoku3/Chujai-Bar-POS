"use client"

import { useState } from "react"
import { useStore } from "../contexts/StoreContext"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { Order, CartItem } from "../../types"

export default function SalesHistory() {
  const { orders, editOrder, products } = useStore()
  const [searchTerm, setSearchTerm] = useState("")
  const [editingOrder, setEditingOrder] = useState<Order | null>(null)

  const filteredOrders = orders.filter(
    (order) =>
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleEditOrder = (order: Order) => {
    setEditingOrder({ ...order, items: [...order.items] })
  }

  const handleSaveEdit = async () => {
    if (editingOrder) {
      // Recalculate total based on edited items
      const newTotal = editingOrder.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const updatedOrder = { ...editingOrder, total: newTotal }
      await editOrder(updatedOrder)
      setEditingOrder(null)
    }
  }

  const handleItemQuantityChange = (index: number, newQuantity: number) => {
    if (editingOrder) {
      const newItems = [...editingOrder.items]
      newItems[index] = { ...newItems[index], quantity: newQuantity }
      setEditingOrder({ ...editingOrder, items: newItems })
    }
  }

  const handleAddItem = () => {
    if (editingOrder && products.length > 0) {
      const newItem: CartItem = { ...products[0], quantity: 1 }
      setEditingOrder({ ...editingOrder, items: [...editingOrder.items, newItem] })
    }
  }

  const handleRemoveItem = (index: number) => {
    if (editingOrder) {
      const newItems = editingOrder.items.filter((_, i) => i !== index)
      setEditingOrder({ ...editingOrder, items: newItems })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>ประวัติการขาย</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Input
            type="text"
            placeholder="ค้นหาสินค้าหรือลูกค้า..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>วันที่</TableHead>
              <TableHead>ชื่อลูกค้า</TableHead>
              <TableHead>รายการสินค้า</TableHead>
              <TableHead>จำนวน</TableHead>
              <TableHead>ราคารวม</TableHead>
              <TableHead>วิธีการชำระเงิน</TableHead>
              <TableHead>แก้ไข</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{new Date(order.date).toLocaleString("th-TH")}</TableCell>
                <TableCell>{order.customerName}</TableCell>
                <TableCell>{order.items.map((item) => `${item.name} (${item.quantity})`).join(", ")}</TableCell>
                <TableCell>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</TableCell>
                <TableCell>{order.total} บาท</TableCell>
                <TableCell>{order.paymentMethod === "cash" ? "เงินสด" : "สแกนจ่าย"}</TableCell>
                <TableCell>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => handleEditOrder(order)}>
                        แก้ไข
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl">
                      <DialogHeader>
                        <DialogTitle>แก้ไขรายการขาย</DialogTitle>
                      </DialogHeader>
                      {editingOrder && (
                        <div className="space-y-4">
                          <Input
                            value={editingOrder.customerName}
                            onChange={(e) => setEditingOrder({ ...editingOrder, customerName: e.target.value })}
                            placeholder="ชื่อลูกค้า"
                          />
                          <select
                            value={editingOrder.paymentMethod}
                            onChange={(e) => setEditingOrder({ ...editingOrder, paymentMethod: e.target.value })}
                            className="w-full p-2 border rounded"
                          >
                            <option value="cash">เงินสด</option>
                            <option value="qr">สแกนจ่าย</option>
                          </select>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>สินค้า</TableHead>
                                <TableHead>จำนวน</TableHead>
                                <TableHead>ราคาต่อชิ้น</TableHead>
                                <TableHead>ราคารวม</TableHead>
                                <TableHead>ลบ</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {editingOrder.items.map((item, index) => (
                                <TableRow key={index}>
                                  <TableCell>{item.name}</TableCell>
                                  <TableCell>
                                    <Input
                                      type="number"
                                      value={item.quantity}
                                      onChange={(e) => handleItemQuantityChange(index, Number.parseInt(e.target.value))}
                                      min={1}
                                    />
                                  </TableCell>
                                  <TableCell>{item.price} บาท</TableCell>
                                  <TableCell>{item.price * item.quantity} บาท</TableCell>
                                  <TableCell>
                                    <Button variant="destructive" size="sm" onClick={() => handleRemoveItem(index)}>
                                      ลบ
                                    </Button>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                          <Button onClick={handleAddItem}>เพิ่มสินค้า</Button>
                          <div className="text-right font-bold">
                            ราคารวม: {editingOrder.items.reduce((sum, item) => sum + item.price * item.quantity, 0)} บาท
                          </div>
                          <Button onClick={handleSaveEdit}>บันทึก</Button>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

