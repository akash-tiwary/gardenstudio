import { CATEGORIES } from '../data/products.js'

export default function CategoryBar({ active, setActive }) {
  return (
    <div className="category-bar">
      <div className="category-inner">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={'category-chip' + (active === c.id ? ' active' : '')}
            onClick={() => setActive(c.id)}
          >
            <span className="category-icon">{c.icon}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
