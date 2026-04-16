import { useApp } from "../context/AppContext";

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const bg = toast.type === "error" ? "#c40000" : toast.type === "warning" ? "#f08804" : "#007600";

  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 9999,
      background: bg, color: "white", padding: "12px 20px",
      borderRadius: 8, fontSize: 14, fontWeight: 600,
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      animation: "slideIn 0.3s ease",
      maxWidth: 340,
    }}>
      {toast.message}
      <style>{`@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
    </div>
  );
}
