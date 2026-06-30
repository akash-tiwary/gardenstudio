import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'greenthumb.cart.v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

// State shape: { [productId]: qty }
function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const qty = (state[action.id] || 0) + 1
      return { ...state, [action.id]: qty }
    }
    case 'decrement': {
      const qty = (state[action.id] || 0) - 1
      if (qty <= 0) {
        const next = { ...state }
        delete next[action.id]
        return next
      }
      return { ...state, [action.id]: qty }
    }
    case 'remove': {
      const next = { ...state }
      delete next[action.id]
      return next
    }
    case 'clear':
      return {}
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(
    () => ({
      items,
      add: (id) => dispatch({ type: 'add', id }),
      decrement: (id) => dispatch({ type: 'decrement', id }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      count: Object.values(items).reduce((a, b) => a + b, 0),
    }),
    [items]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
