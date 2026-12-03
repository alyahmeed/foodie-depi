import mongoose from 'mongoose'
import { MemoryStore } from './store-memory.js'
import { MongoStore } from './store-mongo.js'
import type { Store, StoreKind } from './store-types.js'

let activeStore: Store | null = null
let activeKind: StoreKind = 'memory'

export async function initStore(): Promise<Store> {
  if (mongoose.connection.readyState === 1) {
    const mongo = new MongoStore()
    await mongo.seedIfEmpty()
    activeStore = mongo
    activeKind = 'mongodb'
    console.log('📦 التخزين: MongoDB')
  } else {
    activeStore = new MemoryStore()
    activeKind = 'memory'
    console.log('📦 التخزين: ذاكرة مؤقتة (MongoDB غير متاح)')
  }
  return activeStore
}

export function getStore(): Store {
  if (!activeStore) throw new Error('Store not initialized')
  return activeStore
}

export function getStoreKind(): StoreKind {
  return activeKind
}
