import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { getItem } from 'src/data/menu'
import type { ItemId } from 'src/data/menu'
import { OrderContext } from './context'
import type { OrderLine } from './context'

const MAX_QUANTITY = 50

/** Kept in memory only: nothing about the order is stored on the device. */
export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [lines, setLines] = useState<ReadonlyArray<OrderLine>>([])

  const order = useMemo(() => ({
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + line.quantity * getItem(line.id).price, 0),
    getQuantity: (id: ItemId) => lines.find(line => line.id === id)?.quantity ?? 0,
    change: (id: ItemId, by: number) => setLines(current => {
      if (!current.some(line => line.id === id)) return by > 0 ? [...current, { id, quantity: by }] : current
      return current
        .map(line => line.id === id ? { id, quantity: Math.min(MAX_QUANTITY, line.quantity + by) } : line)
        .filter(line => line.quantity > 0)
    })
  }), [lines])

  return <OrderContext value={order}>{children}</OrderContext>
}
