"use client"

import { useState } from "react"
import { useStore } from "./contexts/StoreContext"
import ProductList from "./components/ProductList"
import Cart from "./components/Cart"
import StockManagement from "./components/StockManagement"
import PromotionManagement from "./components/PromotionManagement"
import SalesHistory from "./components/SalesHistory"
import { Button } from "@/components/ui/button"

export default function Home() {
  const { products } = useStore()
  const [activeTab, setActiveTab] = useState<"pos" | "stock" | "promotion" | "history">("pos")

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">ร้านชูใจบาร์</h1>
      <div className="flex justify-center mb-4">
        <Button
          onClick={() => setActiveTab("pos")}
          variant={activeTab === "pos" ? "default" : "outline"}
          className="mr-2"
        >
          หน้าขาย
        </Button>
        <Button
          onClick={() => setActiveTab("stock")}
          variant={activeTab === "stock" ? "default" : "outline"}
          className="mr-2"
        >
          จัดการสต็อก
        </Button>
        <Button
          onClick={() => setActiveTab("promotion")}
          variant={activeTab === "promotion" ? "default" : "outline"}
          className="mr-2"
        >
          เพิ่มโปรโมชั่น
        </Button>
        <Button onClick={() => setActiveTab("history")} variant={activeTab === "history" ? "default" : "outline"}>
          ประวัติการขาย
        </Button>
      </div>
      {activeTab === "pos" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <ProductList products={products} />
          </div>
          <div>
            <Cart />
          </div>
        </div>
      )}
      {activeTab === "stock" && <StockManagement />}
      {activeTab === "promotion" && <PromotionManagement />}
      {activeTab === "history" && <SalesHistory />}
    </div>
  )
}

