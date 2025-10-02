import { useCart } from './InCart'

export function ProductCard({ id, name, price, image }) {
    const { add } = useCart()

    const handleAddToCart = () => {
      add({ id, name, price, image })
    }

    return (
      <div className="product-card">
        <img 
          src={image} 
          alt={name} 
          className="product-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'
          }}
        />
        <h3 className="product-title">{name}</h3>
        <p className="product-price">{price} ₽</p>
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          В корзину
        </button>
      </div>
    )
  }