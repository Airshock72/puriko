import { createContext, use } from 'react'
import type { ItemId } from 'src/data/menu'

export interface OrderLine { id: ItemId; quantity: number }

interface Order {
  lines: ReadonlyArray<OrderLine>
  count: number
  total: number
  getQuantity: (id: ItemId) => number
  change: (id: ItemId, by: number) => void
}

export const OrderContext = createContext<Order | null>(null)

export const useOrder = () => {
  const order = use(OrderContext)
  if (!order) throw new Error('useOrder needs an OrderProvider above it')
  return order
}
