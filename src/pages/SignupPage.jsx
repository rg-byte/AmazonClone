import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function SignupPage() {
  const { signup, setCurrentPage } = useApp();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", address: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords don't match!"); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const ok = signup(form.name, form.email, form.password, form.address);
    setLoading(false);
    if (!ok) setError("An account with this email already exists.");
  };

  const inputStyle = { width: "100%", padding: "8px 12px", border: "1px solid #a6a6a6", borderRadius: 4, fontSize: 14, boxSizing: "border-box", marginBottom: 14 };

  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f0f2f2", padding: 16 }}>
      <div style={{ background: "white", borderRadius: 8, padding: 32, width: "100%", maxWidth: 420, boxShadow: "0 2px 16px rgba(0,0,0,0.1)" }}>
        <img src="/amazon_logo.jpg" alt="Amazon" style={{ height: 36, display: "block", margin: "0 auto 24px", objectFit: "contain" }} />
        <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "#111" }}>Create account</h2>

        <form onSubmit={handleSignup}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Your name</label>
          <input value={form.name} onChange={set("name")} required placeholder="First and last name" style={inputStyle} />

          <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Email</label>
          <input value={form.email} onChange={set("email")} type="email" required placeholder="you@example.com" style={inputStyle} />

          <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Delivery Address</label>
          <input value={form.address} onChange={set("address")} placeholder="123, Main St, City, State" style={inputStyle} />

          <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Password</label>
          <input value={form.password} onChange={set("password")} type="password" required placeholder="At least 6 characters" style={inputStyle} />

          <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Re-enter password</label>
          <input value={form.confirm} onChange={set("confirm")} type="password" required placeholder="Re-enter password" style={inputStyle} />

          {error && <div style={{ background: "#fce", border: "1px solid #c00", color: "#c00", padding: "8px 12px", borderRadius: 4, fontSize: 13, marginBottom: 12 }}>{error}</div>}

          <button type="submit" disabled={loading}
            style={{ width: "100%", background: loading ? "#ccc" : "#ffd814", border: "1px solid #fcd200", borderRadius: 4, padding: "10px", fontSize: 14, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", marginBottom: 12 }}>
            {loading ? "Creating account..." : "Create your Amazon account"}
          </button>
        </form>

        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: 13, color: "#555" }}>Already have an account? </span>
          <span style={{ fontSize: 13, color: "#c7511f", cursor: "pointer", fontWeight: 600 }} onClick={() => setCurrentPage("login")}>Sign in</span>
        </div>
      </div>
    </div>
  );
}
