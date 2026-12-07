import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export function formatPrice(price) {
  // Fake Store API prices are USD. This demo uses an illustrative conversion,
  // not a live exchange rate. Change this constant if your instructor prefers USD.
  const DEMO_USD_TO_INR = 90;
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(price * DEMO_USD_TO_INR);
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image"><img src={product.image} alt={product.title} loading="lazy" /></div>
      </Link>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-meta">
          <strong>{formatPrice(product.price)}</strong>
          <span className="rating">★ {product.rating?.rate ?? "—"}</span>
        </div>
        <button className="add-button" onClick={() => addToCart(product)}>Add to bag <span>＋</span></button>
      </div>
    </article>
  );
}