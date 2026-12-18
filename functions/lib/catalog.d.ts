export interface CommerceProduct {
  id: string
  name: string
  category: string
  unitPricePesewas: number
  colors: string[]
}

export const COMMERCE_PRODUCTS: CommerceProduct[]
export function isInStock(productId: string, colourName: string): boolean
