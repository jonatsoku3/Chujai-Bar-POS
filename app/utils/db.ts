import { openDB, type DBSchema, type IDBPDatabase } from "idb"
import type { Product, Promotion, Order } from "../../types"

interface MyDB extends DBSchema {
  products: {
    key: number
    value: Product
  }
  promotions: {
    key: number
    value: Promotion
  }
  orders: {
    key: number
    value: Order
  }
}

let db: IDBPDatabase<MyDB>

export async function initDB() {
  db = await openDB<MyDB>("chujaiBarDB", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("products")) {
        db.createObjectStore("products", { keyPath: "id", autoIncrement: true })
      }
      if (!db.objectStoreNames.contains("promotions")) {
        db.createObjectStore("promotions", { keyPath: "id", autoIncrement: true })
      }
      if (!db.objectStoreNames.contains("orders")) {
        db.createObjectStore("orders", { keyPath: "id", autoIncrement: true })
      }
    },
  })
}

export async function getAllProducts(): Promise<Product[]> {
  await initDB()
  return db.getAll("products")
}

export async function addProduct(product: Omit<Product, "id">): Promise<number> {
  await initDB()
  return db.add("products", product)
}

export async function updateProduct(product: Product): Promise<number> {
  await initDB()
  return db.put("products", product)
}

export async function deleteProduct(id: number): Promise<void> {
  await initDB()
  return db.delete("products", id)
}

export async function getAllPromotions(): Promise<Promotion[]> {
  await initDB()
  return db.getAll("promotions")
}

export async function addPromotion(promotion: Omit<Promotion, "id">): Promise<number> {
  await initDB()
  return db.add("promotions", promotion)
}

export async function updatePromotion(promotion: Promotion): Promise<number> {
  await initDB()
  return db.put("promotions", promotion)
}

export async function deletePromotion(id: number): Promise<void> {
  await initDB()
  return db.delete("promotions", id)
}

export async function getAllOrders(): Promise<Order[]> {
  await initDB()
  return db.getAll("orders")
}

export async function addOrder(order: Omit<Order, "id">): Promise<number> {
  await initDB()
  return db.add("orders", order)
}

export async function updateOrder(order: Order): Promise<void> {
  await initDB()
  return db.put("orders", order)
}

