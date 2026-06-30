import { useMemo, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { PRODUCTS } from '../data/products.js'

const DELIVERY_FEE = 25
const FREE_DELIVERY_OVER = 499

export default function CartDrawer({ open, onClose }) {
  const { items, add, decrement, remove, clear, count } = useCart()
  const [stage, setStage] = useState('cart') // 'cart' | 'address' | 'done'
  const [address, setAddress] = useState({ name: '', phone: '', line: '', pincode: '' })

  const lines = useMemo(
    () =>
      Object.entries(items)
        .map(([id, qty]) => {
          const product = PRODUCTS.find((p) => p.id === id)
          return product ? { product, qty } : null
        })
        .filter(Boolean),
    [items]
  )

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
  const savings = lines.reduce((sum, l) => sum + (l.product.mrp - l.product.price) * l.qty, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE
  const total = subtotal + delivery

  function placeOrder(e) {
    e.preventDefault()
    setStage('done')
    clear()
  }

  function close() {
    onClose()
    // reset after the drawer animates away
    setTimeout(() => setStage('cart'), 250)
  }

  return (
    <>
      <div className={'overlay' + (open ? ' show' : '')} onClick={close} />
      <aside className={'drawer' + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="drawer-head">
          <h2>
            {stage === 'cart' && `My Cart (${count})`}
            {stage === 'address' && 'Delivery Address'}
            {stage === 'done' && 'Order Placed'}
          </h2>
          <button className="drawer-close" onClick={close} aria-label="Close cart">✕</button>
        </div>

        {stage === 'cart' && (
          <>
            <div className="drawer-body">
              {lines.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-emoji">🛒</div>
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                lines.map(({ product, qty }) => (
                  <div className="cart-line" key={product.id}>
                    <div className="cart-line-img">{product.img}</div>
                    <div className="cart-line-info">
                      <div className="cart-line-name">{product.name}</div>
                      <div className="cart-line-unit">{product.unit}</div>
                      <button className="cart-line-remove" onClick={() => remove(product.id)}>
                        Remove
                      </button>
                    </div>
                    <div className="cart-line-right">
                      <div className="qty-stepper small">
                        <button onClick={() => decrement(product.id)}>−</button>
                        <span>{qty}</span>
                        <button onClick={() => add(product.id)}>+</button>
                      </div>
                      <div className="cart-line-price">₹{product.price * qty}</div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {lines.length > 0 && (
              <div className="drawer-foot">
                <Bill subtotal={subtotal} delivery={delivery} savings={savings} total={total} />
                <button className="primary-btn" onClick={() => setStage('address')}>
                  Place Order · ₹{total}
                </button>
              </div>
            )}
          </>
        )}

        {stage === 'address' && (
          <form className="drawer-body" onSubmit={placeOrder}>
            <label className="field">
              <span>Full name</span>
              <input required value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} />
            </label>
            <label className="field">
              <span>Phone</span>
              <input
                required
                type="tel"
                pattern="[0-9]{10}"
                title="10-digit phone number"
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Address</span>
              <textarea
                required
                rows={3}
                value={address.line}
                onChange={(e) => setAddress({ ...address, line: e.target.value })}
              />
            </label>
            <label className="field">
              <span>Pincode</span>
              <input
                required
                pattern="[0-9]{6}"
                title="6-digit pincode"
                value={address.pincode}
                onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
              />
            </label>

            <div className="pay-note">💵 Cash on Delivery · 💳 UPI / Card (demo)</div>

            <div className="drawer-foot inline">
              <Bill subtotal={subtotal} delivery={delivery} savings={savings} total={total} />
              <button className="primary-btn" type="submit">
                Confirm Order · ₹{total}
              </button>
              <button type="button" className="link-btn" onClick={() => setStage('cart')}>
                ← Back to cart
              </button>
            </div>
          </form>
        )}

        {stage === 'done' && (
          <div className="drawer-body order-done">
            <div className="done-check">✅</div>
            <h3>Thank you{address.name ? `, ${address.name.split(' ')[0]}` : ''}!</h3>
            <p>Your order has been placed. Your plants &amp; garden supplies will be packed with care and delivered soon. 🌱</p>
            <p className="eta">Estimated delivery: <strong>Within 2–3 days</strong></p>
            <button className="primary-btn" onClick={close}>
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

function Bill({ subtotal, delivery, savings, total }) {
  return (
    <div className="bill">
      <div className="bill-row">
        <span>Subtotal</span>
        <span>₹{subtotal}</span>
      </div>
      <div className="bill-row">
        <span>Delivery</span>
        <span>{delivery === 0 ? <em className="free">FREE</em> : `₹${delivery}`}</span>
      </div>
      {savings > 0 && (
        <div className="bill-row save">
          <span>You save</span>
          <span>₹{savings}</span>
        </div>
      )}
      <div className="bill-row total">
        <span>Total</span>
        <span>₹{total}</span>
      </div>
    </div>
  )
}
