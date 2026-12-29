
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

class BusinessDatabase extends Dexie {
  products!: Table<Product, number>

  constructor() {
    super('SmallBusinessManagerDB')

    this.version(1).stores({
      products: '++id, &clientId, name',
    })
  }
}

export const db = new BusinessDatabase()
