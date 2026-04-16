import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import { useState } from "react";

export default function SearchPage() {
  const { products, searchQuery, searchCategory, doSearch } = useApp();
  const [sort, setSort] = useState("relevance");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  let filtered = products.filter(p => {
    const matchCat = searchCategory === "all" || p.category === searchCategory;
    const matchQuery = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchMin = !priceMin || p.price >= +priceMin;
    const matchMax = !priceMax || p.price <= +priceMax;
    return matchCat && matchQuery && matchMin && matchMax;
  });

  if (sort === "price-low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-high") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sort === "discount") filtered = [...filtered].sort((a, b) => (b.originalPrice - b.price) / b.originalPrice - (a.originalPrice - a.price) / a.originalPrice);

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", padding: "20px 16px", display: "flex", gap: 20 }}>
      {/* Filters */}
      <div style={{ width: 220, flexShrink: 0 }}>
        <div style={{ background: "white", borderRadius: 8, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Department</div>
          {["all", "electronics", "fashion", "books"].map(cat => (
            <div key={cat} onClick={() => doSearch(searchQuery, cat)}
              style={{ padding: "6px 0", fontSize: 13, cursor: "pointer", color: searchCategory === cat ? "#c7511f" : "#007185", fontWeight: searchCategory === cat ? 700 : 400 }}>
              {cat === "all" ? "All Departments" : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </div>
          ))}
        </div>

        <div style={{ background: "white", borderRadius: 8, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Price (₹)</div>
          <input value={priceMin} onChange={e => setPriceMin(e.target.value)} placeholder="Min" type="number"
            style={{ width: "45%", padding: "6px 8px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13, boxSizing: "border-box" }} />
          <span style={{ margin: "0 6px", color: "#555" }}>–</span>
          <input value={priceMax} onChange={e => setPriceMax(e.target.value)} placeholder="Max" type="number"
            style={{ width: "45%", padding: "6px 8px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13, boxSizing: "border-box" }} />
          <button onClick={() => { setPriceMin(""); setPriceMax(""); }} style={{ marginTop: 8, width: "100%", background: "#ffd814", border: "1px solid #fcd200", padding: "5px", borderRadius: 4, cursor: "pointer", fontSize: 12 }}>
            Clear
          </button>
        </div>
      </div>

      {/* Results */}
      <div style={{ flex: 1 }}>
        <div style={{ background: "white", borderRadius: 8, padding: "12px 16px", marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 14, color: "#555" }}>
            {filtered.length} results {searchQuery && `for "${searchQuery}"`} {searchCategory !== "all" && `in ${searchCategory}`}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13 }}>Sort by:</span>
            <select value={sort} onChange={e => setSort(e.target.value)}
              style={{ padding: "5px 8px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13 }}>
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
              <option value="discount">Discount</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ background: "white", borderRadius: 8, padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <h3>No results found</h3>
            <p style={{ color: "#555" }}>Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 16 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
