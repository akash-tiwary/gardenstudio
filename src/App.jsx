import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import CategoryBar from './components/CategoryBar.jsx'
import Hero from './components/Hero.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Footer from './components/Footer.jsx'
import { PRODUCTS } from './data/products.js'

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('popular')
  const [cartOpen, setCartOpen] = useState(false)

  const products = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.category === category
      const matchQuery = !q || p.name.toLowerCase().includes(q)
      return matchCat && matchQuery
    })

    list = [...list]
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price)
    else if (sort === 'price-high') list.sort((a, b) => b.price - a.price)
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [query, category, sort])

  return (
    <div className="app">
      <Header query={query} setQuery={setQuery} onCartClick={() => setCartOpen(true)} />
      <CategoryBar active={category} setActive={setCategory} />

      <main className="main">
        {category === 'all' && !query && <Hero />}

        <div className="list-head">
          <h2>
            {query
              ? `Results for "${query}"`
              : category === 'all'
              ? 'Top Picks for Your Garden'
              : 'Browse'}
            <span className="result-count"> · {products.length} items</span>
          </h2>
          <label className="sort">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </label>
        </div>

        <ProductGrid products={products} />
      </main>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
