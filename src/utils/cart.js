const CART_KEY = 'craftmarket_cart_v1'

export function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export function formatMoney(num) {
  return '$' + Number(num).toLocaleString('es-CO')
}
