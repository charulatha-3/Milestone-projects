import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" aria-label="Petal and Pocket home">
          <span className="brand-mark">✿</span>
          <span>petal <i>&</i> pocket<small>A LITTLE SHOP FOR LOVELY FINDS</small></span>
        </Link>
        <nav className="main-nav">
          <NavLink to="/" end>Shop</NavLink>
          <a href="/#our-story">Our story</a>
        </nav>
        <Link to="/cart" className="cart-link" aria-label={`Shopping bag, ${itemCount} items`}>
          <span className="bag-icon">♡</span><span>Bag</span><b>{itemCount}</b>
        </Link>
      </div>
    </header>
  );
}