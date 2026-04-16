import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function LoginPage() {
  const { login, setCurrentPage, showToast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const ok = login(email, password);
    setLoading(false);
    if (!ok) setError("Incorrect email or password. Try demo@example.com / demo123");
  };

  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f0f2f2", padding: 16 }}>
      <div style={{ background: "white", borderRadius: 8, padding: 32, width: "100%", maxWidth: 400, boxShadow: "0 2px 16px rgba(0,0,0,0.1)" }}>
        <img src="/amazon_logo.jpg" alt="Amazon" style={{ height: 36, display: "block", margin: "0 auto 24px", objectFit: "contain" }} />
        <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "#111" }}>Sign in</h2>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Email or mobile number</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" required
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #a6a6a6", borderRadius: 4, fontSize: 14, boxSizing: "border-box" }}
              placeholder="demo@example.com" />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" required
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #a6a6a6", borderRadius: 4, fontSize: 14, boxSizing: "border-box" }}
              placeholder="demo123" />
          </div>

          {error && <div style={{ background: "#fce", border: "1px solid #c00", color: "#c00", padding: "8px 12px", borderRadius: 4, fontSize: 13, marginBottom: 12 }}>{error}</div>}

          <button type="submit" disabled={loading}
            style={{ width: "100%", background: loading ? "#ccc" : "#ffd814", border: "1px solid #fcd200", borderRadius: 4, padding: "10px", fontSize: 14, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", marginBottom: 12 }}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div style={{ fontSize: 12, color: "#555", marginBottom: 16 }}>
          By signing in, you agree to Amazon's Conditions of Use and Privacy Notice.
        </div>

        <div style={{ borderTop: "1px solid #e7e7e7", paddingTop: 16, textAlign: "center" }}>
          <span style={{ fontSize: 13, color: "#555" }}>New to Amazon? </span>
          <span style={{ fontSize: 13, color: "#c7511f", cursor: "pointer", fontWeight: 600 }} onClick={() => setCurrentPage("signup")}>
            Create your Amazon account
          </span>
        </div>

        <div style={{ background: "#f4f4f4", borderRadius: 4, padding: 10, marginTop: 16, fontSize: 12, color: "#555" }}>
          💡 <strong>Demo credentials:</strong> demo@example.com / demo123
        </div>
      </div>
    </div>
  );
}
