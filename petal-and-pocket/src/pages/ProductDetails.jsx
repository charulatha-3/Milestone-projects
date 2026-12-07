import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProductById } from "../hooks/useProducts";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../components/ProductCard";
import { LoadingState, ErrorState } from "../components/Status";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError(""); setProduct(null);
    fetchProductById(id, controller.signal)
      .then(setProduct)
      .catch((err) => { if (err.name !== "AbortError") setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);

  if (loading) return <LoadingState />;
  if (error || !product) return <ErrorState message={error || "Product not found."} />;
  return (
    <main className="detail-page">
      <Link to="/" className="back-link">← Back to the collection</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /></div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div>
          <div className="detail-price">{formatPrice(product.price)}</div>
          <p className="detail-description">{product.description}</p>
          <button className="primary-button wide-button" onClick={() => addToCart(product)}>Add to bag <span>＋</span></button>
          <p className="detail-footnote">♡ A little something to brighten your day.</p>
        </div>
      </div>
    </main>
  );
}