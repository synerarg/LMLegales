// Datos que viajan del formulario de cliente a /payment. Van por sessionStorage
// (y no por la URL) para que no queden en el historial ni lleguen a Analytics/Ads.
export const CHECKOUT_STORAGE_KEY = "checkout"

export type CheckoutData = {
  name?: string
  email: string
  registration: string
  enterprisePhone: string
  classes: number[]
}

export function readStoredBrandClasses(): number[] | null {
  try {
    const brand = JSON.parse(localStorage.getItem("brand") || "null")
    return Array.isArray(brand?.classes) ? brand.classes : null
  } catch {
    return null
  }
}

export function saveCheckout(data: CheckoutData) {
  sessionStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(data))
}

export function readCheckout(): CheckoutData | null {
  try {
    return JSON.parse(sessionStorage.getItem(CHECKOUT_STORAGE_KEY) || "null")
  } catch {
    return null
  }
}
