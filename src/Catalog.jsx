import { ProductCard } from './ProductCard'

const products = [
  { id: 1, name: "Жареные гвозди", price: 5, image: "https://avatars.mds.yandex.net/get-mpic/10815509/2a0000018b38faa93dc88526a2cc41fde5ff/orig" },
  { id: 2, name: "Сливы зелёные", price: 50, image: "https://avatars.mds.yandex.net/i?id=599e6bb4abd3beeffdd4300eaf5a1d7d_l-5340812-images-thumbs&n=13" },
  { id: 3, name: "Селёдка под крэком", price: 250, image: "https://gotovimop.com/wp-content/uploads/2021/12/seledka-pod-shuboj-20-1200x675.jpg" },
  { id: 4, name: "Ананас", price: 339, image: "./src/assets/7146866351.jpg" },
  { id: 5, name: "Польский деликатес", price: 559, image: "./src/assets/e30c5faaa7202f4dc2f4e30d804f4502d5a1a248de389b5e827ad5c04981051c_1.jpg" },
  { id: 6, name: "Польские креветки", price: 50, image: "./src/assets/i.jpg" }
]

export default function Catalog() {
  return (
    <section className="catalog-page">
      <div className="products-container">
        {products.map(product => (
          <ProductCard 
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </section>
  )
}