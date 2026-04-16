import { useState } from "react";
import { useApp } from "../context/AppContext";

const STEPS = ["Address", "Payment", "Review & Place Order"];

export default function CheckoutPage() {
  const { user, cart, cartTotal, placeOrder, setCurrentPage } = useApp();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState(user?.address || "");
  const [payment, setPayment] = useState("cod");
  const [cardNum, setCardNum] = useState("");
  const [upi, setUpi] = useState("");
  const [placing, setPlacing] = useState(false);

  if (!user) { setCurrentPage("login"); return null; }
  if (cart.length === 0) { setCurrentPage("cart"); return null; }

  const handlePlace = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1200));
    placeOrder(payment, address);
    setPlacing(false);
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}>
      {/* Steps */}
      <div style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 28, background: "white", borderRadius: 8, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ textAlign: "center", cursor: i < step ? "pointer" : "default" }} onClick={() => i < step && setStep(i)}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: i <= step ? "#f08804" : "#e7e7e7", color: i <= step ? "white" : "#555", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, margin: "0 auto 4px", fontSize: 14 }}>
                {i < step ? "✓" : i + 1}
              </div>
              <div style={{ fontSize: 12, fontWeight: i === step ? 700 : 400, color: i <= step ? "#f08804" : "#555", maxWidth: 100 }}>{s}</div>
            </div>
            {i < STEPS.length - 1 && <div style={{ width: 80, height: 2, background: i < step ? "#f08804" : "#e7e7e7", margin: "0 8px 20px" }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
        <div style={{ flex: 1, background: "white", borderRadius: 8, padding: 24, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          {/* Step 0: Address */}
          {step === 0 && (
            <>
              <h2 style={{ margin: "0 0 16px", fontSize: 20 }}>📍 Delivery Address</h2>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{user.name}</div>
                <textarea value={address} onChange={e => setAddress(e.target.value)} rows={3}
                  placeholder="Enter your full delivery address"
                  style={{ width: "100%", padding: "8px 12px", border: "1px solid #ccc", borderRadius: 4, fontSize: 14, resize: "vertical", boxSizing: "border-box" }} />
              </div>
              <button onClick={() => setStep(1)} disabled={!address.trim()}
                style={{ background: "#ffd814", border: "1px solid #fcd200", padding: "10px 32px", borderRadius: 20, fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
                Deliver to this address →
              </button>
            </>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <>
              <h2 style={{ margin: "0 0 16px", fontSize: 20 }}>💳 Select Payment Method</h2>
              {[
                { id: "cod", label: "Cash on Delivery", icon: "💵", desc: "Pay when your order arrives" },
                { id: "upi", label: "UPI / Google Pay", icon: "📱", desc: "Enter your UPI ID" },
                { id: "card", label: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, Rupay" },
                { id: "netbanking", label: "Net Banking", icon: "🏦", desc: "All major banks" },
              ].map(pm => (
                <div key={pm.id} onClick={() => setPayment(pm.id)}
                  style={{ border: `2px solid ${payment === pm.id ? "#f08804" : "#e7e7e7"}`, borderRadius: 8, padding: 14, marginBottom: 10, cursor: "pointer", background: payment === pm.id ? "#fff8f0" : "white", transition: "all 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 24 }}>{pm.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{pm.label}</div>
                      <div style={{ fontSize: 12, color: "#555" }}>{pm.desc}</div>
                    </div>
                    <div style={{ marginLeft: "auto", width: 18, height: 18, borderRadius: "50%", border: `2px solid ${payment === pm.id ? "#f08804" : "#ccc"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {payment === pm.id && <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f08804" }} />}
                    </div>
                  </div>
                  {payment === "upi" && pm.id === "upi" && (
                    <input value={upi} onChange={e => setUpi(e.target.value)} placeholder="yourname@upi" style={{ width: "100%", marginTop: 10, padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13, boxSizing: "border-box" }} />
                  )}
                  {payment === "card" && pm.id === "card" && (
                    <input value={cardNum} onChange={e => setCardNum(e.target.value)} placeholder="Card number (demo: 4242 4242 4242 4242)" style={{ width: "100%", marginTop: 10, padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, fontSize: 13, boxSizing: "border-box" }} maxLength={19} />
                  )}
                </div>
              ))}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setStep(0)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "white", cursor: "pointer" }}>← Back</button>
                <button onClick={() => setStep(2)} style={{ background: "#ffd814", border: "1px solid #fcd200", padding: "10px 32px", borderRadius: 20, fontWeight: 700, cursor: "pointer" }}>
                  Review Order →
                </button>
              </div>
            </>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <>
              <h2 style={{ margin: "0 0 16px", fontSize: 20 }}>📋 Review Your Order</h2>
              <div style={{ background: "#f9f9f9", borderRadius: 6, padding: 14, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Delivery Address</div>
                <div style={{ fontSize: 14, color: "#333" }}>{user.name}, {address}</div>
              </div>
              <div style={{ background: "#f9f9f9", borderRadius: 6, padding: 14, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Payment Method</div>
                <div style={{ fontSize: 14, color: "#333", textTransform: "capitalize" }}>{payment === "cod" ? "Cash on Delivery" : payment === "upi" ? `UPI: ${upi}` : payment === "card" ? "Credit/Debit Card" : "Net Banking"}</div>
              </div>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid #e7e7e7" }}>
                  <img src={item.img} style={{ width: 60, height: 60, objectFit: "contain", background: "#f9f9f9", borderRadius: 4 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: "#555" }}>Qty: {item.qty}</div>
                  </div>
                  <div style={{ fontWeight: 700 }}>₹{(item.price * item.qty).toLocaleString()}</div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <button onClick={() => setStep(1)} style={{ padding: "10px 20px", borderRadius: 20, border: "1px solid #ccc", background: "white", cursor: "pointer" }}>← Back</button>
                <button onClick={handlePlace} disabled={placing}
                  style={{ flex: 1, background: placing ? "#ccc" : "#f08804", color: "white", border: "none", padding: "12px", borderRadius: 20, fontWeight: 700, cursor: placing ? "not-allowed" : "pointer", fontSize: 15 }}>
                  {placing ? "⏳ Placing Order..." : "🛒 Place Order"}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Summary */}
        <div style={{ width: 260, background: "white", borderRadius: 8, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <h3 style={{ margin: "0 0 12px" }}>Order Summary</h3>
          <div style={{ fontSize: 14, color: "#333", marginBottom: 6 }}>Items: <strong>₹{cartTotal.toLocaleString()}</strong></div>
          <div style={{ fontSize: 14, color: "#333", marginBottom: 6 }}>Delivery: <strong style={{ color: "#c40000" }}>FREE</strong></div>
          <div style={{ borderTop: "1px solid #e7e7e7", paddingTop: 10, fontSize: 16, fontWeight: 700 }}>Order Total: ₹{cartTotal.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}
