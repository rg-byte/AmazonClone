import { useApp } from "../context/AppContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, setCurrentPage, user } = useApp();

  if (!user) return (
    <div style={{ textAlign: "center", padding: 80 }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>🔒</div>
      <h2>Please sign in to view your cart</h2>
      <button onClick={() => setCurrentPage("login")} style={{ background: "#ffd814", border: "none", padding: "12px 32px", borderRadius: 4, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>Sign In</button>
    </div>
  );

  if (cart.length === 0) return (
    <div style={{ textAlign: "center", padding: 80 }}>
      <div style={{ fontSize: 80, marginBottom: 16 }}>🛒</div>
      <h2 style={{ color: "#111" }}>Your Amazon Cart is empty</h2>
      <p style={{ color: "#555" }}>Your shopping cart is waiting. Give it purpose – fill it with groceries, clothing, household supplies, electronics, and more.</p>
      <button onClick={() => setCurrentPage("home")} style={{ background: "#ffd814", border: "1px solid #fcd200", padding: "12px 32px", borderRadius: 4, fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 16 }}>Continue Shopping</button>
    </div>
  );

  const savings = cart.reduce((s, i) => s + (i.originalPrice - i.price) * i.qty, 0);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "20px 16px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Shopping Cart</h1>

      <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
        {/* Cart Items */}
        <div style={{ flex: 1, background: "white", borderRadius: 8, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          {cart.map((item, i) => (
            <div key={item.id} style={{ display: "flex", gap: 16, padding: "16px 0", borderBottom: i < cart.length - 1 ? "1px solid #e7e7e7" : "none" }}>
              <img src={item.img} alt={item.name} style={{ width: 100, height: 100, objectFit: "contain", background: "#f9f9f9", borderRadius: 6, padding: 4 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500, color: "#111", marginBottom: 4 }}>{item.name}</div>
                <div style={{ color: "#c40000", fontSize: 13, marginBottom: 8 }}>In Stock</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid #ccc", borderRadius: 4, overflow: "hidden" }}>
                    <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ padding: "4px 12px", background: "#f0f0f0", border: "none", cursor: "pointer", fontSize: 16 }}>−</button>
                    <span style={{ padding: "4px 16px", fontWeight: 700 }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ padding: "4px 12px", background: "#f0f0f0", border: "none", cursor: "pointer", fontSize: 16 }}>+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ color: "#c7511f", background: "none", border: "none", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>Delete</button>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 18, fontWeight: 700 }}>₹{(item.price * item.qty).toLocaleString()}</div>
                <div style={{ fontSize: 12, color: "#555", textDecoration: "line-through" }}>₹{(item.originalPrice * item.qty).toLocaleString()}</div>
                <div style={{ fontSize: 12, color: "#c40000", fontWeight: 600 }}>Save ₹{((item.originalPrice - item.price) * item.qty).toLocaleString()}</div>
              </div>
            </div>
          ))}

          <div style={{ textAlign: "right", marginTop: 16, padding: "12px 0", borderTop: "1px solid #e7e7e7", fontSize: 16 }}>
            Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items):
            <strong style={{ fontSize: 18, marginLeft: 8 }}>₹{cartTotal.toLocaleString()}</strong>
          </div>
        </div>

        {/* Order Summary */}
        <div style={{ width: 280, background: "white", borderRadius: 8, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", position: "sticky", top: 80 }}>
          <div style={{ color: "#c40000", fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
            ✓ Your order is eligible for FREE Delivery
          </div>
          <div style={{ fontSize: 16, marginBottom: 4 }}>
            Subtotal: <strong>₹{cartTotal.toLocaleString()}</strong>
          </div>
          <div style={{ fontSize: 13, color: "#555", marginBottom: 16 }}>
            You save: <span style={{ color: "#c40000", fontWeight: 600 }}>₹{savings.toLocaleString()}</span>
          </div>
          <button onClick={() => setCurrentPage("checkout")}
            style={{ width: "100%", background: "#ffd814", border: "1px solid #fcd200", borderRadius: 20, padding: "10px", fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 8 }}>
            Proceed to Buy
          </button>
          <button onClick={() => setCurrentPage("home")}
            style={{ width: "100%", background: "white", border: "1px solid #ccc", borderRadius: 20, padding: "10px", fontSize: 13, cursor: "pointer" }}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
