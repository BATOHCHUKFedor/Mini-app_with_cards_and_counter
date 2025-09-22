import { useState } from 'react'
import './App.css'

function ProductCard({name, price, image}) {
  const [count, setCount] = useState(0)
  
  const AddToCart = () => {
    setCount(count + 1)
  }
  return (
    <div className="product-card">
      <img src={image} alt="Заглушка" className="product-image"
        loading="lazy"
        decoding="async"/>
      <h3 className="product-title">{name}</h3>
      <p className="product-price">{price}</p>
      <button className="add-to-cart-btn" onClick={AddToCart}> Добавить в корзину {count > 0 && `(${count})`}</button>
    </div>
  )
}

function App() {
  return (
    <section className="products-row">
      <div>
        <ProductCard name={"Жареные гвозди"} price={"25 рублей за 10 штук"} image={"https://avatars.mds.yandex.net/get-mpic/10815509/2a0000018b38faa93dc88526a2cc41fde5ff/orig"}/>
      </div>
      <div>
        <ProductCard name={"Сливы зелёные"} price={"50 рублей за 2 штук"} image={"https://avatars.mds.yandex.net/i?id=599e6bb4abd3beeffdd4300eaf5a1d7d_l-5340812-images-thumbs&n=13"}/>
      </div>
      <div>
        <ProductCard name={"Селёдка под крэком"} price={"250 рублей"} image={"https://gotovimop.com/wp-content/uploads/2021/12/seledka-pod-shuboj-20-1200x675.jpg"}/>
      </div>
    </section>
  )
}

export default App;
