import { useCart } from './InCart'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const { items, remove, drop, priceAll,  decreaseQuantity} = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    alert('Заказ оформлен!')
    drop()
    navigate('/catalog')
  }

  return (
    <div className="page-container cart-page">
      <h2>Корзина</h2>
      
      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Корзина пуста</p>
          <button onClick={() => navigate('/catalog')} className="back-to-catalog-btn">
            Перейти в каталог
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Цена: {item.price} ₽</p>
                  <p>Количество: {item.quantity}</p>
                  <p>Итого: {item.price * item.quantity} ₽</p>
                </div>
                <button 
                  onClick={() => remove(item.id)}
                  className="remove-btn"
                >
                  Удалить
                </button>
                <button 
                    onClick={() => decreaseQuantity(item.id)}
                    className="quantity-btn"
                  >
                    -
                  </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h3>Итого: {priceAll()} ₽</h3>
            <div className="cart-actions">
              <button onClick={drop} className="clear-cart-btn">
                Очистить корзину
              </button>
              <button onClick={handleCheckout} className="checkout-btn">
                Оформить заказ
              </button>
            </div>
          </div>

          
        </>
      )}
    </div>
  )
}