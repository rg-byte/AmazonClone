import { useApp } from "../context/AppContext";
import { useState } from "react";

export default function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart, toggleWishlist, wishlist } = useApp();
  const [qty, setQty] = useState(1);

  if (!selectedProduct) return null;
  const p = selectedProduct;
  const discount = Math.round((1 - p.price / p.originalPrice) * 100);
  const isWishlisted = wishlist?.find(w => w.id === p.id);

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={e => { if (e.target === e.currentTarget) setSelectedProduct(null); }}>
      <div style={{ background: "white", borderRadius: 12, maxWidth: 700, width: "100%", maxHeight: "90vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", gap: 24, padding: 28 }}>
          {/* Image */}
          <div style={{ flex: "0 0 280px", background: "#f9f9f9", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 280, padding: 16 }}>
            <img src={p.img} alt={p.name} style={{ maxHeight: 260, maxWidth: 260, objectFit: "contain" }} />
          </div>

          {/* Details */}
          <div style={{ flex: 1 }}>
            <button onClick={() => setSelectedProduct(null)} style={{ float: "right", background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#666" }}>✕</button>
            {p.badge && <span style={{ background: "#cc0c39", color: "white", fontSize: 11, padding: "2px 8px", borderRadius: 3, fontWeight: 700 }}>{p.badge}</span>}
            <h2 style={{ margin: "12px 0 8px", fontSize: 20, lineHeight: 1.3, color: "#111" }}>{p.name}</h2>

            <div style={{ color: "#f0a500", marginBottom: 4 }}>
              {"★".repeat(Math.floor(p.rating))} <span style={{ color: "#007185", fontSize: 13 }}>{p.rating} ({p.reviews.toLocaleString()} reviews)</span>
            </div>

            <div style={{ borderTop: "1px solid #e7e7e7", margin: "12px 0", paddingTop: 12 }}>
              <span style={{ fontSize: 26, fontWeight: 700, color: "#0f1111" }}>₹{p.price.toLocaleString()}</span>
              <span style={{ fontSize: 14, color: "#666", textDecoration: "line-through", marginLeft: 8 }}>₹{p.originalPrice.toLocaleString()}</span>
              <span style={{ color: "#cc0c39", fontWeight: 700, marginLeft: 8 }}>-{discount}%</span>
              <div style={{ color: "#cc0c39", fontSize: 13, marginTop: 4 }}>Inclusive of all taxes</div>
            </div>

            <p style={{ color: "#333", fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>{p.description}</p>

            {p.specs && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>Key Features:</div>
                {p.specs.map((s, i) => <div key={i} style={{ fontSize: 13, color: "#555", padding: "2px 0" }}>✓ {s}</div>)}
              </div>
            )}

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <label style={{ fontSize: 13, fontWeight: 600 }}>Qty:</label>
              <select value={qty} onChange={e => setQty(+e.target.value)} style={{ padding: "4px 8px", borderRadius: 4, border: "1px solid #ccc" }}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>

            <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
              <button onClick={() => { addToCart(p, qty); setSelectedProduct(null); }}
                style={{ background: "#ffd814", border: "1px solid #fcd200", borderRadius: 20, padding: "10px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                🛒 Add to Cart
              </button>
              <button onClick={() => { addToCart(p, qty); setSelectedProduct(null); }}
                style={{ background: "#ff9900", border: "1px solid #e47911", color: "white", borderRadius: 20, padding: "10px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                ⚡ Buy Now
              </button>
              <button onClick={() => toggleWishlist(p)}
                style={{ background: "white", border: "1px solid #ccc", borderRadius: 20, padding: "8px", fontSize: 13, cursor: "pointer", color: "#007185" }}>
                {isWishlisted ? "❤️ Remove from Wishlist" : "🤍 Add to Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
