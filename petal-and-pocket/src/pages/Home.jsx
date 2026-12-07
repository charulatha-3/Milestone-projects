import { useMemo, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import { LoadingState, ErrorState } from "../components/Status";

export default function Home() {
  const { products, categories, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (category !== "all") result = result.filter((product) => product.category === category);
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">A LITTLE JOY, DELIVERED</span>
          <h1>Find your next<br /><em>little lovely.</em></h1>
          <p>Thoughtful finds for everyday moments. Take a peek around — your next favourite might be waiting.</p>
          <a href="#shop" className="hero-button">Explore the collection <span>↗</span></a>
          <div className="hero-note"><span>✳</span> Curated with a little extra love</div>
        </div>
        <div className="hero-art">
          <div className="hero-blob"><span className="sun-doodle">✳</span><div className="hero-sticker">good<br />things<br /><i>inside</i> ♡</div></div>
          <div className="hero-caption">THE EVERYDAY EDIT · VOL. 01</div>
        </div>
      </section>

      <section className="promise-strip">
        <span>✿ LITTLE FINDS, BIG SMILES</span><span>♡ MADE FOR YOUR EVERYDAY</span><span>✳ A FRESH LITTLE DISCOVERY</span>
      </section>

      <main id="shop" className="shop-section">
        <div className="section-heading">
          <div><span className="eyebrow">THE GOOD STUFF</span><h2>Shop the collection<span>.</span></h2><p>A few things we think you'll love.</p></div>
          <span className="item-count">{products.length ? `${products.length} lovely finds` : "A little browsing"}</span>
        </div>

        <div className="filters">
          <label className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Find something lovely…" aria-label="Search products by title" /></label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option>
          </select>
        </div>

        {loading ? <LoadingState /> : error ? <ErrorState message={error} /> : visibleProducts.length ? (
          <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        ) : (
          <div className="empty-results"><span>⌕</span><h3>No little finds just yet</h3><p>Try another search or choose a different category.</p><button className="text-button" onClick={() => { setSearch(""); setCategory("all"); }}>Clear filters ↗</button></div>
        )}
      </main>

      <section className="story-section" id="our-story">
        <div className="story-flower">✿</div><div><span className="eyebrow">A NOTE FROM OUR LITTLE CORNER</span><h2>Everyday things,<br /><em>extraordinary joy.</em></h2><p>We believe the little things make a day. Petal & Pocket is a cosy corner to discover something useful, beautiful, or simply fun.</p></div>
      </section>
    </>
  );
}