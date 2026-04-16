import { useState } from "react";
import { useApp } from "../context/AppContext";

const STATUS_COLOR = {
  "Confirmed": "#007600",
  "Cancelled": "#c40000",
  "Refund Requested": "#f08804",
};

export default function OrdersPage() {
  const { orders, user, setCurrentPage, requestRefund, cancelOrder } = useApp();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [refundModal, setRefundModal] = useState(null);
  const [refundReason, setRefundReason] = useState("");

  if (!user) return (
    <div style={{ textAlign: "center", padding: 80 }}>
      <h2>Please sign in to view orders</h2>
      <button onClick={() => setCurrentPage("login")} style={{ background: "#ffd814", border: "none", padding: "12px 32px", borderRadius: 4, fontWeight: 700, cursor: "pointer" }}>Sign In</button>
    </div>
  );

  const myOrders = orders.filter(o => o.userId === user.id);

  if (myOrders.length === 0) return (
    <div style={{ textAlign: "center", padding: 80 }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>📦</div>
      <h2>No orders yet!</h2>
      <button onClick={() => setCurrentPage("home")} style={{ background: "#ffd814", border: "1px solid #fcd200", padding: "12px 32px", borderRadius: 4, fontWeight: 700, cursor: "pointer" }}>Start Shopping</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 16px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Your Orders</h1>

      {myOrders.map(order => (
        <div key={order.id} style={{ background: "white", borderRadius: 8, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", overflow: "hidden" }}>
          {/* Order Header */}
          <div style={{ background: "#f7f7f7", padding: "12px 20px", display: "flex", gap: 32, alignItems: "center", borderBottom: "1px solid #e7e7e7", flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase" }}>Order Placed</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{order.date}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase" }}>Total</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>₹{order.total.toLocaleString()}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase" }}>Payment</div>
              <div style={{ fontWeight: 600, fontSize: 13, textTransform: "capitalize" }}>{order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod.toUpperCase()}</div>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <div style={{ fontSize: 11, color: "#555" }}>ORDER # {order.id}</div>
              <div style={{ color: STATUS_COLOR[order.status] || "#555", fontWeight: 700, fontSize: 14 }}>{order.status}</div>
            </div>
          </div>

          {/* Order Items */}
          <div style={{ padding: "16px 20px" }}>
            {order.items.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 16, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #f0f0f0" }}>
                <img src={item.img} alt={item.name} style={{ width: 80, height: 80, objectFit: "contain", background: "#f9f9f9", borderRadius: 6, padding: 4 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 14, color: "#111" }}>{item.name}</div>
                  <div style={{ fontSize: 13, color: "#555", margin: "4px 0" }}>Qty: {item.qty} × ₹{item.price.toLocaleString()}</div>
                  {order.status === "Confirmed" && (
                    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                      <button onClick={() => setRefundModal(order)}
                        style={{ padding: "5px 14px", border: "1px solid #007185", borderRadius: 3, background: "white", color: "#007185", fontSize: 12, cursor: "pointer", fontWeight: 600 }}>
                        🔄 Return / Refund
                      </button>
                      <button onClick={() => cancelOrder(order.id)}
                        style={{ padding: "5px 14px", border: "1px solid #c40000", borderRadius: 3, background: "white", color: "#c40000", fontSize: 12, cursor: "pointer", fontWeight: 600 }}>
                        ✕ Cancel Order
                      </button>
                    </div>
                  )}
                </div>
                <div style={{ fontWeight: 700 }}>₹{(item.price * item.qty).toLocaleString()}</div>
              </div>
            ))}

            {/* Delivery Address */}
            <div style={{ background: "#f9f9f9", borderRadius: 6, padding: "10px 14px", marginTop: 8, fontSize: 13, color: "#333" }}>
              📍 <strong>Delivery address:</strong> {order.address}
            </div>

            {/* Refund Status */}
            {order.refundStatus && (
              <div style={{ background: "#fff8f0", border: "1px solid #f08804", borderRadius: 6, padding: "10px 14px", marginTop: 10, fontSize: 13 }}>
                <div style={{ fontWeight: 700, color: "#f08804", marginBottom: 4 }}>🔄 Refund Status</div>
                <div>Reason: {order.refundStatus.reason}</div>
                <div>Requested on: {order.refundStatus.requestedOn}</div>
                <div>Status: <strong style={{ color: order.refundStatus.status === "Approved" ? "#007600" : "#f08804" }}>{order.refundStatus.status}</strong></div>
                {order.refundStatus.status === "Approved" && (
                  <div style={{ color: "#007600", marginTop: 4, fontWeight: 600 }}>✓ Refund of ₹{order.total.toLocaleString()} will be credited in 5-7 business days</div>
                )}
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Refund Modal */}
      {refundModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={e => { if (e.target === e.currentTarget) setRefundModal(null); }}>
          <div style={{ background: "white", borderRadius: 12, padding: 28, maxWidth: 480, width: "100%", margin: 16 }}>
            <h2 style={{ margin: "0 0 16px" }}>🔄 Request Return / Refund</h2>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 12 }}>Order: <strong>{refundModal.id}</strong> | ₹{refundModal.total.toLocaleString()}</div>

            <label style={{ display: "block", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Select reason for return:</label>
            <select value={refundReason} onChange={e => setRefundReason(e.target.value)}
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #ccc", borderRadius: 4, fontSize: 14, marginBottom: 16, boxSizing: "border-box" }}>
              <option value="">-- Select reason --</option>
              <option value="Defective / Damaged product">Defective / Damaged product</option>
              <option value="Wrong item delivered">Wrong item delivered</option>
              <option value="Item not as described">Item not as described</option>
              <option value="No longer needed">No longer needed</option>
              <option value="Better price available">Better price available</option>
              <option value="Missing parts or accessories">Missing parts or accessories</option>
            </select>

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setRefundModal(null)} style={{ flex: 1, padding: "10px", border: "1px solid #ccc", borderRadius: 4, background: "white", cursor: "pointer" }}>Cancel</button>
              <button disabled={!refundReason}
                onClick={() => { requestRefund(refundModal.id, refundReason); setRefundModal(null); setRefundReason(""); }}
                style={{ flex: 1, background: refundReason ? "#ffd814" : "#e0e0e0", border: "1px solid #fcd200", padding: "10px", borderRadius: 4, fontWeight: 700, cursor: refundReason ? "pointer" : "not-allowed", fontSize: 14 }}>
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
