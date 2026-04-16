import { useState } from "react";
import { useApp } from "../context/AppContext";

const S = {
  nav: { background: "#131921", color: "white", padding: "0 16px", position: "sticky", top: 0, zIndex: 1000 },
  top: { display: "flex", alignItems: "center", gap: 8, height: 60, maxWidth: 1400, margin: "0 auto" },
  logo: { height: 50, width: 90, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "2px solid transparent", borderRadius: 3, padding: "2px 4px" },
  logoImg: { width: 85, objectFit: "contain", filter: "brightness(0) invert(1)" },
  deliver: { fontSize: 13, cursor: "pointer", padding: "4px 8px", border: "2px solid transparent", borderRadius: 3, minWidth: 100 },
  searchWrap: { flex: 1, display: "flex", height: 40, borderRadius: 4, overflow: "hidden", maxWidth: 700 },
  select: { background: "#f3f3f3", color: "#333", border: "none", padding: "0 8px", fontSize: 12, cursor: "pointer", minWidth: 60 },
  input: { flex: 1, border: "none", padding: "0 12px", fontSize: 14, outline: "none" },
  searchBtn: { background: "#febd68", border: "none", width: 45, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" },
  navItem: { padding: "4px 8px", border: "2px solid transparent", borderRadius: 3, cursor: "pointer", fontSize: 13, minWidth: 80 },
  cartWrap: { display: "flex", alignItems: "center", gap: 4, padding: "4px 8px", border: "2px solid transparent", borderRadius: 3, cursor: "pointer", fontSize: 13, fontWeight: 700, position: "relative" },
  cartBadge: { position: "absolute", top: -4, right: 2, background: "#f08804", color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 },
  panel: { background: "#232f3e", height: 38, display: "flex", alignItems: "center", gap: 4, padding: "0 16px", overflowX: "auto" },
  panelItem: { color: "white", fontSize: 13, padding: "4px 10px", cursor: "pointer", whiteSpace: "nowrap", border: "2px solid transparent", borderRadius: 3 },
};

export default function Navbar() {
  const { user, logout, setCurrentPage, cartCount, doSearch } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [hovered, setHovered] = useState(null);

  const hoverStyle = (key) => ({ ...(hovered === key ? { border: "2px solid white" } : {}) });

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) doSearch(query, category);
  };

  return (
    <nav style={S.nav}>
      <div style={S.top}>
        {/* Logo */}
        <div style={{ ...S.logo, ...hoverStyle("logo") }} onClick={() => setCurrentPage("home")}
          onMouseEnter={() => setHovered("logo")} onMouseLeave={() => setHovered(null)}>
          <img src="/amazon_1.webp" alt="Amazon" style={S.logoImg} />
        </div>

        {/* Deliver */}
        <div style={{ ...S.deliver, ...hoverStyle("deliver"), color: "white" }}
          onMouseEnter={() => setHovered("deliver")} onMouseLeave={() => setHovered(null)}>
          <div style={{ fontSize: 11, color: "#ccc" }}>📍 Deliver to</div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>India</div>
        </div>

        {/* Search */}
        <form style={S.searchWrap} onSubmit={handleSearch}>
          <select style={S.select} value={category} onChange={e => setCategory(e.target.value)}>
            <option value="all">All</option>
            <option value="books">Books</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
          </select>
          <input style={S.input} placeholder="Search Amazon.in" value={query} onChange={e => setQuery(e.target.value)} />
          <button type="submit" style={S.searchBtn}>🔍</button>
        </form>

        {/* Sign In */}
        {user ? (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ ...S.navItem, ...hoverStyle("orders"), color: "white" }}
              onClick={() => setCurrentPage("orders")}
              onMouseEnter={() => setHovered("orders")} onMouseLeave={() => setHovered(null)}>
              <div style={{ fontSize: 11, color: "#ccc" }}>Returns &</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>& Orders</div>
            </div>
            <div style={{ ...S.navItem, ...hoverStyle("logout"), color: "white", textAlign: "center" }}
              onMouseEnter={() => setHovered("logout")} onMouseLeave={() => setHovered(null)}>
              <div style={{ fontSize: 11, color: "#febd68" }}>Hi, {user.name.split(" ")[0]}</div>
              <div style={{ fontWeight: 700, fontSize: 12, cursor: "pointer" }} onClick={logout}>Sign Out</div>
            </div>
          </div>
        ) : (
          <div style={{ ...S.navItem, ...hoverStyle("signin"), color: "white" }}
            onClick={() => setCurrentPage("login")}
            onMouseEnter={() => setHovered("signin")} onMouseLeave={() => setHovered(null)}>
            <div style={{ fontSize: 11, color: "#ccc" }}>Hello, sign in</div>
            <div style={{ fontWeight: 700, fontSize: 13 }}>Account & Lists</div>
          </div>
        )}

        {/* Cart */}
        <div style={{ ...S.cartWrap, ...hoverStyle("cart"), color: "white" }}
          onClick={() => setCurrentPage("cart")}
          onMouseEnter={() => setHovered("cart")} onMouseLeave={() => setHovered(null)}>
          {cartCount > 0 && <span style={S.cartBadge}>{cartCount}</span>}
          <span style={{ fontSize: 28 }}>🛒</span>
          <span style={{ fontWeight: 700 }}>Cart</span>
        </div>
      </div>

      {/* Panel */}
      <div style={S.panel}>
        {["☰ All", "Today's Deals", "Customer Service", "Registry", "Gift Cards", "Sell", "Prime", "Electronics", "Fashion", "Books", "Home & Kitchen"].map(item => (
          <div key={item} style={{ ...S.panelItem }}
            onMouseEnter={e => e.target.style.border = "2px solid white"}
            onMouseLeave={e => e.target.style.border = "2px solid transparent"}>
            {item}
          </div>
        ))}
        <div style={{ marginLeft: "auto", ...S.panelItem, color: "#febd68", fontWeight: 700, whiteSpace: "nowrap" }}>
          Shop deals in Electronics
        </div>
      </div>
    </nav>
  );
}
