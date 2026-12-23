import type { Translation } from 'src/core/i18n/ka'
import type { ItemId } from './menu'

type IngredientsId = keyof Translation['ingredients']

export const INGREDIENTS: Partial<Record<ItemId, IngredientsId>> = {
  khachapuri4: 'imeruliKhachapuri', khachapuri6: 'imeruliKhachapuri', khachapuri8: 'imeruliKhachapuri',
  khachapuri25: 'layeredKhachapuri', khachapuri33: 'layeredKhachapuri', layeredKhachapuri: 'layeredKhachapuri',
  lobiani4: 'imeruliLobiani', lobiani6: 'imeruliLobiani', lobiani8: 'imeruliLobiani', lobiani25: 'imeruliLobiani', lobiani33: 'imeruliLobiani',
  layeredLobiani: 'layeredLobiani', hamLobiani: 'ham', jalapenoLobiani: 'jalapeno',
  chicken33: 'chicken', combo: 'combo', kubdari: 'kubdari', khabizgina: 'khabizgina', hotDog: 'hotDog'
}
