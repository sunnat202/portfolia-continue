import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function SuccessPage() {
  const navigate = useNavigate();
  const orderNum = Math.floor(Math.random() * 9000 + 1000);
  return (
    <div style={{ padding: "48px 20px", textAlign: "center" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#E1F5EE", color: "#1D9E75", fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
        ✓
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>To'lov muvaffaqiyatli!</h2>
      <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 24 }}>Buyurtmangiz qabul qilindi. 24 soat ichida yetkazib beriladi.</p>
      <div style={{ background: "#f9fafb", borderRadius: 12, padding: 16, maxWidth: 280, margin: "0 auto 24px", textAlign: "left" }}>
        <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 4 }}>Buyurtma raqami</div>
        <div style={{ fontSize: 15, fontWeight: 500, color: "#1D9E75", marginBottom: 10 }}>#KB-2025-{orderNum}</div>
        <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 4 }}>Holat</div>
        <div style={{ fontSize: 12, color: "#0F6E56" }}>Jarayonda — Yetkazib berish</div>
      </div>
      <button onClick={() => navigate("/profile")}
        style={{ padding: "10px 28px", background: "#1D9E75", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
        Profilga o'tish
      </button>
    </div>
  );
}

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const initials = (user?.name || "AK").split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();

  const orders = [
    { title: "Alximist, 1984", date: "15 Apr 2025", status: "Yetkazildi", done: true },
    { title: "Kichkina shahzoda", date: "02 Mar 2025", status: "Yetkazildi", done: true },
  ];

  const menuItems = ["Shaxsiy ma'lumotlar", "Yetkazib berish manzillari", "To'lov kartalari", "Bildirishnomalar"];

  return (
    <div style={{ padding: 20 }}>
      {/* Header */}
      <div style={{ display: "flex", gap: 16, alignItems: "center", paddingBottom: 20, borderBottom: "0.5px solid #f3f4f6", marginBottom: 20 }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#E1F5EE", color: "#0F6E56", fontSize: 20, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {initials}
        </div>
        <div>
          <p style={{ fontWeight: 500, fontSize: 15, marginBottom: 2 }}>{user?.name || "Akbar Karimov"}</p>
          <p style={{ fontSize: 12, color: "#9ca3af", marginBottom: 6 }}>{user?.email || "akbar@example.com"}</p>
          <span style={{ fontSize: 10, background: "#E1F5EE", color: "#0F6E56", padding: "2px 8px", borderRadius: 20, fontWeight: 500 }}>
            Premium a'zo
          </span>
        </div>
        <button onClick={() => navigate("/login")}
          style={{ marginLeft: "auto", fontSize: 12, padding: "6px 12px", border: "0.5px solid #e5e7eb", borderRadius: 8, background: "transparent", color: "#6b7280", cursor: "pointer" }}>
          Tahrirlash
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 20 }}>
        {[["8", "Buyurtmalar"], ["24", "Kitoblar"], ["4.9", "Reyting"]].map(([n, l]) => (
          <div key={l} style={{ background: "#f9fafb", borderRadius: 8, padding: 12, textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 2 }}>{n}</div>
            <div style={{ fontSize: 11, color: "#9ca3af" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Orders */}
      <h3 style={{ fontSize: 13, fontWeight: 500, marginBottom: 10 }}>So'nggi buyurtmalar</h3>
      <div style={{ marginBottom: 20 }}>
        {orders.map((o) => (
          <div key={o.title} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "0.5px solid #f9fafb" }}>
            <div>
              <p style={{ fontSize: 13 }}>{o.title}</p>
              <p style={{ fontSize: 11, color: "#9ca3af" }}>{o.date}</p>
            </div>
            <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: "#E1F5EE", color: "#0F6E56" }}>
              {o.status}
            </span>
          </div>
        ))}
      </div>

      {/* Menu */}
      <h3 style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Sozlamalar</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {menuItems.map((m) => (
          <button key={m}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderRadius: 8, fontSize: 13, color: "#6b7280", border: "none", background: "transparent", cursor: "pointer", textAlign: "left", width: "100%" }}>
            {m}<span style={{ color: "#d1d5db" }}>›</span>
          </button>
        ))}
        <button onClick={() => { logout(); navigate("/login"); }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderRadius: 8, fontSize: 13, color: "#ef4444", border: "none", background: "transparent", cursor: "pointer", textAlign: "left", width: "100%" }}>
          Chiqish<span>›</span>
        </button>
      </div>
    </div>
  );
}
