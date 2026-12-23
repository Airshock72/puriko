export type Filling = 'khachapuri' | 'lobiani'
export type SizeId = '4' | '6' | '8' | '25' | '33'
export type PhotoName =
  | 'kubdari' | 'khachapuri-imeruli' | 'lobiani-33' | 'lobiani-imeruli' | 'khabizgina' | 'khachapuri-layered'
  | 'lobiani-25' | 'khachapuri-25' | 'lobiani-jalapeno' | 'lobiani-ham' | 'hot-dog' | 'lobiani-layered' | 'chicken-pie'

interface MenuEntry {
  /** The price now, in lari. */
  price: number
  /** The price before the discount, when there is one. */
  regular?: number
  photo?: PhotoName
}

/** Prices from Puriko's Wolt menu, December 2026. */
export const MENU = {
  khachapuri4: { price: 10.99, photo: 'khachapuri-imeruli' },
  khachapuri6: { price: 23.2, photo: 'khachapuri-imeruli' },
  khachapuri8: { price: 33.9, photo: 'khachapuri-imeruli' },
  lobiani4: { price: 6.65, photo: 'lobiani-imeruli' },
  lobiani6: { price: 13.61, regular: 15.75, photo: 'lobiani-imeruli' },
  lobiani8: { price: 18.99, regular: 21.99, photo: 'lobiani-imeruli' },
  khachapuri25: { price: 29.9, photo: 'khachapuri-25' },
  khachapuri33: { price: 45.99, photo: 'lobiani-33' },
  lobiani25: { price: 20.9, photo: 'lobiani-25' },
  lobiani33: { price: 28.99, regular: 31.99, photo: 'lobiani-33' },
  chicken33: { price: 46.99, regular: 51.99, photo: 'chicken-pie' },
  combo: { price: 59.99, regular: 73.98, photo: 'lobiani-33' },
  kubdari: { price: 11.8, regular: 13, photo: 'kubdari' },
  khabizgina: { price: 7.4, regular: 9, photo: 'khabizgina' },
  layeredKhachapuri: { price: 7.99, photo: 'khachapuri-layered' },
  layeredLobiani: { price: 5.22, regular: 5.8, photo: 'lobiani-layered' },
  hamLobiani: { price: 6.21, regular: 6.9, photo: 'lobiani-ham' },
  jalapenoLobiani: { price: 6.16, regular: 7.25, photo: 'lobiani-jalapeno' },
  hotDog: { price: 5, photo: 'hot-dog' },
  cola: { price: 3 },
  colaZero: { price: 3 },
  colaCan: { price: 3 },
  colaZeroCan: { price: 3 },
  fanta: { price: 3 },
  sprite: { price: 3 },
  cappyOrange: { price: 3.99 },
  cappyBerry: { price: 3.99 },
  teaPeach: { price: 3.69 },
  teaMangoPineapple: { price: 3.69 },
  teaMangoChamomile: { price: 3.69 },
  teaDragonfruit: { price: 3.69 },
  water: { price: 2.5 },
  burn: { price: 4 }
} as const satisfies Record<string, MenuEntry>

export type ItemId = keyof typeof MENU

export const getItem = (id: ItemId): MenuEntry => MENU[id]

export const SIZES: ReadonlyArray<SizeId> = ['4', '6', '8', '25', '33']
export const getPieId = (filling: Filling, size: SizeId): ItemId => `${filling}${size}`

export const GROUPS = {
  khachapuri: ['khachapuri4', 'khachapuri6', 'khachapuri8', 'khachapuri25', 'khachapuri33'],
  lobiani: ['lobiani4', 'lobiani6', 'lobiani8', 'lobiani25', 'lobiani33'],
  handPies: ['layeredKhachapuri', 'layeredLobiani', 'hamLobiani', 'jalapenoLobiani', 'hotDog'],
  whole: ['kubdari', 'khabizgina', 'chicken33', 'combo'],
  drinks: [
    'cola', 'colaZero', 'colaCan', 'colaZeroCan', 'fanta', 'sprite', 'cappyOrange', 'cappyBerry',
    'teaPeach', 'teaMangoPineapple', 'teaMangoChamomile', 'teaDragonfruit', 'water', 'burn'
  ]
} as const satisfies Record<string, ReadonlyArray<ItemId>>

export type GroupId = keyof typeof GROUPS
export const GROUP_IDS = Object.keys(GROUPS) as Array<GroupId>

export const HIGHLIGHTS: ReadonlyArray<ItemId> = [...GROUPS.whole, ...GROUPS.handPies]
