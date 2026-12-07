import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../components/ProductCard";

export default function Cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, cartTotal } = useCart();
  return (
    <main className="cart-page">
      <div className="section-heading"><div><span className="eyebrow">YOUR LITTLE COLLECTION</span><h1>Your bag<span>.</span></h1><p>All your lovely finds, in one place.</p></div></div>
      {!cartItems.length ? (
        <div className="empty-cart"><div className="empty-bag">♡</div><h2>Your bag is feeling a little light.</h2><p>Let's find something lovely to bring home.</p><Link to="/" className="primary-button">Continue shopping ↗</Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.image} alt={item.title} /></Link>
                <div className="cart-item-info"><span className="product-category">{item.category}</span><Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link><strong>{formatPrice(item.price)}</strong>
                  <div className="quantity-control"><button onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity">＋</button></div>
                </div>
                <div className="cart-item-end"><strong>{formatPrice(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
              </article>
            ))}
          </div>
          <aside className="order-summary"><span className="eyebrow">THE LITTLE DETAILS</span><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div><div className="summary-line"><span>Shipping</span><strong>Free</strong></div><div className="summary-total"><span>Total</span><strong>{formatPrice(cartTotal)}</strong></div><p>Shipping and checkout are demo-only for this milestone.</p><button className="primary-button wide-button" onClick={() => window.alert("Thanks for trying the demo! Online checkout is not connected.")}>Continue to checkout ↗</button><Link to="/" className="continue-link">← Keep browsing</Link></aside>
        </div>
      )}
    </main>
  );
}