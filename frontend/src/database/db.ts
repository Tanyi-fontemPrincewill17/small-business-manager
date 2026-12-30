
import Dexie, { type Table } from 'dexie'

export interface Product {
  id?: number
  clientId: string
  name: string
  unit: string
  costPrice: number
  sellingPrice: number
  quantity: number
  lowStockThreshold: number
  createdAt: string
  updatedAt: string
}

export interface Sale {
  id?: number
  clientId: string
  productId: number
  productName: string
  quantity: number
  unitPrice: number
  costPrice: number
  totalAmount: number
  amountPaid: number
  balance: number
  paymentStatus: 'paid' | 'partial' | 'unpaid'
  createdAt: string
}

class BusinessDatabase extends Dexie {
  products!: Table<Product, number>
  sales!: Table<Sale, number>

  constructor() {
    super('SmallBusinessManagerDB')

    this.version(1).stores({
      products: '++id, &clientId, name',
    })

    this.version(2).stores({
      products: '++id, &clientId, name',
      sales: '++id, &clientId, productId, paymentStatus, createdAt',
    })
  }
}

export const db = new BusinessDatabase()
