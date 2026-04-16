import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const CATEGORIES = [
  { id: "electronics", label: "Electronics", emoji: "💻", color: "#1a73e8" },
  { id: "fashion", label: "Fashion", emoji: "👗", color: "#e91e63" },
  { id: "books", label: "Books", emoji: "📚", color: "#ff9800" },
];

export default function HomePage() {
  const { products, doSearch } = useApp();
  const [heroIdx, setHeroIdx] = useState(0);

  const heroSlides = [
    { bg: "linear-gradient(135deg, #131921 60%, #febd68 100%)", title: "Prime Day Deals", sub: "50-80% off on Electronics & Fashion", cta: "Shop Now", cat: "electronics" },
    { bg: "linear-gradient(135deg, #232f3e 60%, #e91e63 100%)", title: "Fashion Sale", sub: "Trending styles, unbeatable prices", cta: "Explore Fashion", cat: "fashion" },
    { bg: "linear-gradient(135deg, #0f2027 60%, #2c5364 100%)", title: "Books Sale", sub: "Feed your mind for less", cta: "Browse Books", cat: "books" },
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % heroSlides.length), 4000);
    return () => clearInterval(t);
  }, []);

  const slide = heroSlides[heroIdx];

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 16px 40px" }}>

      {/* Hero */}
      <div style={{ background: slide.bg, borderRadius: 12, margin: "16px 0", padding: "60px 48px", position: "relative", overflow: "hidden", minHeight: 320, display: "flex", flexDirection: "column", justifyContent: "center", transition: "background 0.8s ease" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "url('/hero_image.jpg') center/cover", opacity: 0.15 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ color: "#febd68", fontSize: 14, fontWeight: 600, marginBottom: 8, letterSpacing: 2 }}>PRIME DEALS</div>
          <h1 style={{ color: "white", fontSize: 42, fontWeight: 800, margin: "0 0 12px", lineHeight: 1.2 }}>{slide.title}</h1>
          <p style={{ color: "#ccc", fontSize: 18, margin: "0 0 24px" }}>{slide.sub}</p>
          <button onClick={() => doSearch("", slide.cat)} style={{ background: "#febd68", color: "#111", border: "none", padding: "12px 32px", borderRadius: 6, fontSize: 16, fontWeight: 700, cursor: "pointer", transition: "transform 0.15s" }}
            onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}>
            {slide.cta} →
          </button>
        </div>

        {/* Slide indicators */}
        <div style={{ position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
          {heroSlides.map((_, i) => (
            <div key={i} onClick={() => setHeroIdx(i)} style={{ width: i === heroIdx ? 24 : 8, height: 8, borderRadius: 4, background: i === heroIdx ? "#febd68" : "rgba(255,255,255,0.4)", cursor: "pointer", transition: "all 0.3s" }} />
          ))}
        </div>
      </div>

      {/* Category Shortcuts */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, margin: "16px 0" }}>
        {CATEGORIES.map(cat => (
          <div key={cat.id} onClick={() => doSearch("", cat.id)}
            style={{ background: "white", borderRadius: 10, padding: "24px", textAlign: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", transition: "all 0.2s", border: "2px solid transparent" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = cat.color; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>{cat.emoji}</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#111" }}>{cat.label}</div>
            <div style={{ color: cat.color, fontSize: 13, marginTop: 4, fontWeight: 600 }}>Shop Now →</div>
          </div>
        ))}
      </div>

      {/* Deal of the Day */}
      <div style={{ background: "white", borderRadius: 10, padding: 24, margin: "16px 0", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>🔥 Deal of the Day</h2>
          <span style={{ color: "#007185", fontSize: 14, fontWeight: 600, cursor: "pointer" }} onClick={() => doSearch("", "all")}>See all deals →</span>
        </div>
        <ProductGrid products={products.filter(p => p.badge === "Deal of the Day" || p.badge === "50% Off")} />
      </div>

      {/* Electronics */}
      <div style={{ background: "white", borderRadius: 10, padding: 24, margin: "16px 0", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>💻 Electronics</h2>
          <span style={{ color: "#007185", fontSize: 14, fontWeight: 600, cursor: "pointer" }} onClick={() => doSearch("", "electronics")}>See all →</span>
        </div>
        <ProductGrid products={products.filter(p => p.category === "electronics")} />
      </div>

      {/* Fashion */}
      <div style={{ background: "white", borderRadius: 10, padding: 24, margin: "16px 0", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>👗 Fashion</h2>
          <span style={{ color: "#007185", fontSize: 14, fontWeight: 600, cursor: "pointer" }} onClick={() => doSearch("", "fashion")}>See all →</span>
        </div>
        <ProductGrid products={products.filter(p => p.category === "fashion")} />
      </div>

      {/* Books */}
      <div style={{ background: "white", borderRadius: 10, padding: 24, margin: "16px 0", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111" }}>📚 Books</h2>
          <span style={{ color: "#007185", fontSize: 14, fontWeight: 600, cursor: "pointer" }} onClick={() => doSearch("", "books")}>See all →</span>
        </div>
        <ProductGrid products={products.filter(p => p.category === "books")} />
      </div>
    </div>
  );
}

function ProductGrid({ products }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
