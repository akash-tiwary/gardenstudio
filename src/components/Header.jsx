import { useCart } from '../context/CartContext.jsx'

export default function Header({ query, setQuery, onCartClick }) {
  const { count } = useCart()
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="/" onClick={(e) => e.preventDefault()}>
          <span className="brand-logo">🪴</span>
          <span className="brand-name">
            Garden<span className="brand-accent">Studio</span>
            <small className="brand-tag">Grow Happy 🌱</small>
          </span>
        </a>

        <div className="search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for pots, plants, seeds and more"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <nav className="header-nav">
          <button className="nav-link" onClick={() => alert('Login coming soon!')}>
            👤 Login
          </button>
          <button className="nav-link cart-btn" onClick={onCartClick}>
            🛒 Cart
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
        </nav>
      </div>
    </header>
  )
}
