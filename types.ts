export interface Product {
  id: number
  name: string
  price: number
  image: string
  stock: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface Promotion {
  id: number
  name: string
  productId: number
  requiredQuantity: number
  discountedPrice: number
}

export interface Order {
  id: number
  customerName: string
  items: CartItem[]
  total: number
  date: string
  paymentMethod: string
}

