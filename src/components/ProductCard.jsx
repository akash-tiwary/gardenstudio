import { useCart } from '../context/CartContext.jsx'
import { discountPct } from '../data/products.js'

export default function ProductCard({ product }) {
  const { items, add, decrement } = useCart()
  const qty = items[product.id] || 0
  const off = discountPct(product)

  return (
    <div className="card">
      {off > 0 && <span className="card-badge">{off}% OFF</span>}
      <div className="card-img">{product.img}</div>
      <h3 className="card-name">{product.name}</h3>
      <div className="card-unit">{product.unit}</div>
      <div className="card-rating">
        <span className="rating-pill">{product.rating.toFixed(1)} ★</span>
        <span className="rating-count">({product.reviews.toLocaleString('en-IN')})</span>
      </div>
      <div className="card-price">
        <span className="price">₹{product.price}</span>
        {product.mrp > product.price && <span className="mrp">₹{product.mrp}</span>}
      </div>

      {qty === 0 ? (
        <button className="add-btn" onClick={() => add(product.id)}>
          ADD
        </button>
      ) : (
        <div className="qty-stepper">
          <button onClick={() => decrement(product.id)} aria-label="Decrease quantity">−</button>
          <span>{qty}</span>
          <button onClick={() => add(product.id)} aria-label="Increase quantity">+</button>
        </div>
      )}
    </div>
  )
}
