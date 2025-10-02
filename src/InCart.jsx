import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext()

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'Add':
      const existingItem = state.items.find(item => item.id === action.payload.id)
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id 
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        }
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      }
      
    case 'Remove':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      }
      
    case 'Drop':
      return { items: [] }

    case 'DeleteOne':
      return {
        ...state,
        items: state.items
          .map(item =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter(item => item.quantity > 0)
      }

  case 'LoadFromStorage':
      return { items: action.payload }
      
    default:
      return state
  }
}

  const useCart = () => useContext(CartContext)

  const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        dispatch({ type: 'LoadFromStorage', payload: parsedCart })
      } catch (e) {
        console.error('Ошибка при загрузке корзины из localStorage:', e)
        localStorage.removeItem('cart')
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items))
  }, [state.items])

  const add = (product) => {
    dispatch({ type: 'Add', payload: product })
  }

  const remove = (productId) => {
    dispatch({ type: 'Remove', payload: productId })
  }

  const drop = () => {
    dispatch({ type: 'Drop' })
  }
  
  const decreaseQuantity = (productId) => {
    dispatch({ type: 'DeleteOne', payload: productId })
  }

  const getAll = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0)
  }

  const priceAll = () => {
    return state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  return (
    <CartContext.Provider value={{
      items: state.items,
      add,
      remove,
      drop,
      decreaseQuantity,
      getAll,
      priceAll
    }}>
      {children}
    </CartContext.Provider>
  )
}

export { CartProvider, useCart }