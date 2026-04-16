import { useApp } from "../context/AppContext";

const BADGE_COLORS = {
  "Best Seller": "#cc6600",
  "Deal of the Day": "#cc0c39",
  "50% Off": "#cc0c39",
  "Gaming": "#8b5cf6",
  "Trending": "#059669",
  "New": "#2563eb",
  "Women's Pick": "#db2777",
  "Classic": "#92400e",
  "Self Help #1": "#065f46",
  "Bestseller": "#cc6600",
};

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ color: "#f0a500", fontSize: 13 }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
      <span style={{ color: "#007185", marginLeft: 4 }}>{rating}</span>
    </span>
  );
}

export default function ProductCard({ product }) {
  const { addToCart, setSelectedProduct, toggleWishlist, wishlist } = useApp();
  const isWishlisted = wishlist?.find(w => w.id === product.id);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div style={{ background: "white", border: "1px solid #e7e7e7", borderRadius: 8, overflow: "hidden", transition: "all 0.2s", cursor: "pointer", position: "relative" }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>

      {/* Wishlist */}
      <button onClick={e => { e.stopPropagation(); toggleWishlist(product); }}
        style={{ position: "absolute", top: 8, right: 8, background: "white", border: "none", borderRadius: "50%", width: 32, height: 32, fontSize: 16, cursor: "pointer", zIndex: 2, boxShadow: "0 1px 4px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      {/* Badge */}
      {product.badge && (
        <div style={{ position: "absolute", top: 8, left: 8, background: BADGE_COLORS[product.badge] || "#cc6600", color: "white", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 3, zIndex: 2 }}>
          {product.badge}
        </div>
      )}

      {/* Image */}
      <div style={{ height: 180, display: "flex", alignItems: "center", justifyContent: "center", padding: 12, background: "#f9f9f9" }}
        onClick={() => setSelectedProduct(product)}>
        <img src={product.img} alt={product.name} style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} />
      </div>

      {/* Info */}
      <div style={{ padding: "12px" }}>
        <div style={{ fontSize: 13, color: "#111", marginBottom: 4, fontWeight: 500, lineHeight: 1.3, height: 36, overflow: "hidden" }}
          onClick={() => setSelectedProduct(product)}>
          {product.name}
        </div>

        <Stars rating={product.rating} />
        <div style={{ fontSize: 11, color: "#666", marginBottom: 6 }}>({product.reviews.toLocaleString()})</div>

        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 8 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#0f1111" }}>₹{product.price.toLocaleString()}</span>
          <span style={{ fontSize: 12, color: "#666", textDecoration: "line-through" }}>₹{product.originalPrice.toLocaleString()}</span>
          <span style={{ fontSize: 12, color: "#cc0c39", fontWeight: 600 }}>-{discount}%</span>
        </div>

        <button onClick={e => { e.stopPropagation(); addToCart(product); }}
          style={{ width: "100%", background: "#ffd814", border: "1px solid #fcd200", borderRadius: 20, padding: "8px", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "background 0.15s" }}
          onMouseEnter={e => e.target.style.background = "#f7ca00"}
          onMouseLeave={e => e.target.style.background = "#ffd814"}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
