  import { Routes, Route, Navigate, NavLink  } from 'react-router-dom'
  import { useState, createContext, useContext, useEffect } from 'react'
  import { CartProvider, useCart } from './InCart'
  import Catalog from './Catalog'
  import Cart from './Cart'
  import Profile from './Profile'
  import './App.css'

  const ThemeContext = createContext()

    const useTheme = () => useContext(ThemeContext) 

    const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light')

    const toggleTheme = () => {
      setTheme(prev => prev === 'light' ? 'dark' : 'light')
    }

    return (
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    )
  }


  function Nav() {
    const { getAll } = useCart()
    const { toggleTheme, theme } = useTheme()
    
    return (
      <nav className="navigation">
        <div className="nav-container">
          <NavLink 
            to="/catalog" 
            className={({ isActive }) => 
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            Каталог
          </NavLink>
          
          <NavLink 
            to="/cart" 
            className={({ isActive }) => 
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            Корзина
            {getAll() > 0 && (
              <span className="cart-badge">{getAll()}</span>
            )}
          </NavLink>
          
          <NavLink 
            to="/profile" 
            className={({ isActive }) => 
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            Личный кабинет
          </NavLink>
          
          <button 
            onClick={toggleTheme}
            className="theme-toggle-btn"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </nav>
    )
  }

  function AppContent() {
    const { theme } = useTheme()

     useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme')
      document.body.classList.remove('light-theme')
    } else {
      document.body.classList.add('light-theme')
      document.body.classList.remove('dark-theme')
    }
  }, [theme])
    
    return (
      <div className={`app ${theme}`}>
        <Nav/>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/catalog" replace />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    )
  }

  function App() {
    return (
      <ThemeProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ThemeProvider>
    )
  }

    export default App;