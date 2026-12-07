import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="app-shell">
      <div className="announcement">A LITTLE NOTE: GOOD THINGS ARE JUST A CLICK AWAY <span>✿</span></div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer"><div className="footer-brand">petal <i>&</i> pocket <span>✿</span></div><p>A little shop for lovely finds.</p><small>Product catalogue powered by Fake Store API · Demo storefront</small><small>© {new Date().getFullYear()} Petal & Pocket</small></footer>
    </div>
  );
}