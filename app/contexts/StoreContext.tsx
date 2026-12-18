"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { Product, CartItem, Promotion, Order } from "../../types"
import * as db from "../utils/db"

interface StoreContextType {
  products: Product[]
  cart: CartItem[]
  promotions: Promotion[]
  orders: Order[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: number) => void
  updateStock: (productId: number, newStock: number) => Promise<void>
  decreaseStock: (productId: number, amount: number) => Promise<void>
  addPromotion: (promotion: Omit<Promotion, "id">) => Promise<void>
  editPromotion: (promotion: Promotion) => Promise<void>
  deletePromotion: (promotionId: number) => Promise<void>
  addNewProduct: (product: Omit<Product, "id">) => Promise<void>
  editProduct: (product: Product) => Promise<void>
  checkout: (paymentMethod: string, customerName: string) => Promise<void>
  getOrders: () => Order[]
  editOrder: (order: Order) => Promise<void>
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export const useStore = () => {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider")
  }
  return context
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [promotions, setPromotions] = useState<Promotion[]>([])
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const initializeData = async () => {
      await db.initDB()
      const dbProducts = await db.getAllProducts()
      const dbPromotions = await db.getAllPromotions()
      const dbOrders = await db.getAllOrders()
      setProducts(dbProducts)
      setPromotions(dbPromotions)
      setOrders(dbOrders)
    }
    initializeData()
  }, [])

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      if (existingItem) {
        return prevCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const updateStock = async (productId: number, newStock: number) => {
    const updatedProduct = products.find((p) => p.id === productId)
    if (updatedProduct) {
      updatedProduct.stock = newStock
      await db.updateProduct(updatedProduct)
      setProducts((prevProducts) =>
        prevProducts.map((product) => (product.id === productId ? { ...product, stock: newStock } : product)),
      )
    }
  }

  const decreaseStock = async (productId: number, amount: number) => {
    const updatedProduct = products.find((p) => p.id === productId)
    if (updatedProduct) {
      updatedProduct.stock = Math.max(0, updatedProduct.stock - amount)
      await db.updateProduct(updatedProduct)
      setProducts((prevProducts) =>
        prevProducts.map((product) => (product.id === productId ? updatedProduct : product)),
      )
    }
  }

  const addPromotion = async (promotion: Omit<Promotion, "id">) => {
    const id = await db.addPromotion(promotion)
    const newPromotion = { ...promotion, id }
    setPromotions((prevPromotions) => [...prevPromotions, newPromotion])
  }

  const editPromotion = async (updatedPromotion: Promotion) => {
    await db.updatePromotion(updatedPromotion)
    setPromotions((prevPromotions) =>
      prevPromotions.map((promotion) => (promotion.id === updatedPromotion.id ? updatedPromotion : promotion)),
    )
  }

  const deletePromotion = async (promotionId: number) => {
    await db.deletePromotion(promotionId)
    setPromotions((prevPromotions) => prevPromotions.filter((promotion) => promotion.id !== promotionId))
  }

  const addNewProduct = async (product: Omit<Product, "id">) => {
    const id = await db.addProduct(product)
    const newProduct = { ...product, id }
    setProducts((prevProducts) => [...prevProducts, newProduct])
  }

  const editProduct = async (updatedProduct: Product) => {
    await db.updateProduct(updatedProduct)
    setProducts((prevProducts) =>
      prevProducts.map((product) => (product.id === updatedProduct.id ? updatedProduct : product)),
    )
  }

  const checkout = async (paymentMethod: string, customerName: string) => {
    const total = calculateTotal(cart, promotions)
    const newOrder: Omit<Order, "id"> = {
      customerName,
      items: [...cart],
      total,
      date: new Date().toISOString(),
      paymentMethod,
    }
    const orderId = await db.addOrder(newOrder)
    setOrders((prevOrders) => [...prevOrders, { ...newOrder, id: orderId }])
    for (const item of cart) {
      await decreaseStock(item.id, item.quantity)
    }
    setCart([])
  }

  const getOrders = () => {
    return orders
  }

  const editOrder = async (updatedOrder: Order) => {
    await db.updateOrder(updatedOrder)
    setOrders((prevOrders) => prevOrders.map((order) => (order.id === updatedOrder.id ? updatedOrder : order)))
  }

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        promotions,
        orders,
        addToCart,
        removeFromCart,
        updateStock,
        decreaseStock,
        addPromotion,
        editPromotion,
        deletePromotion,
        addNewProduct,
        editProduct,
        checkout,
        getOrders,
        editOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

function calculateTotal(cart: CartItem[], promotions: Promotion[]): number {
  let total = 0
  cart.forEach((item) => {
    const promotion = promotions.find((p) => p.productId === item.id && item.quantity >= p.requiredQuantity)
    if (promotion) {
      const promotionSets = Math.floor(item.quantity / promotion.requiredQuantity)
      const remainingItems = item.quantity % promotion.requiredQuantity
      total += promotionSets * promotion.discountedPrice + remainingItems * item.price
    } else {
      total += item.quantity * item.price
    }
  })
  return total
}

