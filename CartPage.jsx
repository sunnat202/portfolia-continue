import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { items, removeItem, changeQty, total } = useCart();
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const navigate = useNavigate();
  const delivery = items.length ? 15000 : 0;

  const applyPromo = () => {
    if (promo.toUpperCase() === "KITOB10") setDiscount(10000);
    else if (promo.toUpperCase() === "YANGI") setDiscount(5000);
  };

  const grandTotal = Math.max(0, total + delivery - discount);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", minHeight: 380 }}>
      {/* Cart items */}
      <div style={{ padding: 20, borderRight: "0.5px solid #f3f4f6" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: 15, fontWeight: 500 }}>Savatcha</h2>
          <span style={{ fontSize: 12, color: "#9ca3af" }}>{items.reduce((a, b) => a + b.qty, 0)} ta mahsulot</span>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 0", color: "#9ca3af" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>⊠</div>
            <p style={{ fontSize: 13 }}>Savatcha bo'sh</p>
            <p style={{ fontSize: 11, marginTop: 4 }}>Kitoblarni qo'shing</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "0.5px solid #f9fafb", alignItems: "center" }}>
              <div style={{ width: 44, height: 58, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, background: item.bg, color: item.ic }}>
                {item.icon}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{item.title}</p>
                <p style={{ fontSize: 11, color: "#9ca3af", marginBottom: 8 }}>{item.author}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {[-1, 1].map((d, i) => (
                    <button key={i} onClick={() => changeQty(item.id, d)}
                      style={{ width: 22, height: 22, borderRadius: "50%", border: "0.5px solid #e5e7eb", background: "transparent", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {d < 0 ? "−" : "+"}
                    </button>
                  )).reduce((a, b, i) => [a, <span key="n" style={{ fontSize: 13, fontWeight: 500, minWidth: 16, textAlign: "center" }}>{item.qty}</span>, b])}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <button onClick={() => removeItem(item.id)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#d1d5db", fontSize: 13 }}>✕</button>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{(item.price * item.qty).toLocaleString()} so'm</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      <div style={{ padding: 20, background: "#f9fafb" }}>
        <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 16 }}>Buyurtma xulosasi</h3>
        {[["Kitoblar", total], ["Yetkazib berish", delivery], ["Promo kod", -discount]].map(([label, val]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#6b7280", marginBottom: 8 }}>
            <span>{label}</span>
            <span style={{ color: val < 0 ? "#1D9E75" : undefined }}>
              {val < 0 ? "-" : ""}{Math.abs(val).toLocaleString()} so'm
            </span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 500, borderTop: "0.5px solid #e5e7eb", paddingTop: 10, marginTop: 6, marginBottom: 16 }}>
          <span>Jami</span><span>{grandTotal.toLocaleString()} so'm</span>
        </div>

        <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo kod: KITOB10"
          style={{ width: "100%", padding: "8px 10px", fontSize: 12, border: "0.5px solid #e5e7eb", borderRadius: 8, background: "#fff", outline: "none", marginBottom: 8 }} />
        <button onClick={applyPromo}
          style={{ width: "100%", padding: 7, fontSize: 12, border: "0.5px solid #e5e7eb", borderRadius: 8, background: "transparent", color: "#6b7280", cursor: "pointer", marginBottom: 8 }}>
          Qo'llash
        </button>
        <button onClick={() => navigate("/payment")}
          style={{ width: "100%", padding: 11, background: "#1D9E75", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", marginBottom: 8 }}>
          To'lovga o'tish →
        </button>
        <p style={{ textAlign: "center", fontSize: 11, color: "#9ca3af" }}>Xavfsiz to'lov — SSL himoyasi</p>
      </div>
    </div>
  );
}
