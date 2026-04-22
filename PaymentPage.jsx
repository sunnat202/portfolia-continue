import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function PaymentPage() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");
  const [cardNum, setCardNum] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");

  const fmtCard = (v) => v.replace(/\D/g, "").substring(0, 16).match(/.{1,4}/g)?.join(" ") || "";
  const fmtExp = (v) => { const d = v.replace(/\D/g, ""); return d.length >= 2 ? d.substring(0, 2) + "/" + d.substring(2, 4) : d; };

  const handlePay = () => { clearCart(); navigate("/success"); };

  const steps = ["Savatcha", "To'lov", "Tasdiqlash"];
  const methods = [["card", "Karta"], ["payme", "Payme"], ["click", "Click"], ["cash", "Naqd pul"]];

  const s = { input: { width: "100%", padding: "9px 12px", fontSize: 13, border: "0.5px solid #e5e7eb", borderRadius: 8, background: "#f9fafb", outline: "none" } };

  return (
    <div style={{ padding: 20 }}>
      {/* Steps */}
      <div style={{ display: "flex", marginBottom: 24, position: "relative" }}>
        <div style={{ position: "absolute", top: 14, left: 40, right: 40, height: 0.5, background: "#e5e7eb" }} />
        {steps.map((step, i) => (
          <div key={step} style={{ flex: 1, textAlign: "center", position: "relative", zIndex: 1 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", margin: "0 auto 4px",
              background: i === 0 ? "#1D9E75" : i === 1 ? "#E1F5EE" : "#fff",
              color: i === 0 ? "#fff" : i === 1 ? "#0F6E56" : "#9ca3af",
              border: i === 1 ? "0.5px solid #1D9E75" : "0.5px solid #e5e7eb",
              fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {i === 0 ? "✓" : i + 1}
            </div>
            <div style={{ fontSize: 11, color: i === 1 ? "#0F6E56" : "#9ca3af" }}>{step}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 200px", gap: 16 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>To'lov usuli</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            {methods.map(([m, label]) => (
              <button key={m} onClick={() => setMethod(m)}
                style={{ flex: 1, minWidth: 70, padding: "8px 4px", fontSize: 12, borderRadius: 8, cursor: "pointer", transition: "all .15s",
                  border: method === m ? "0.5px solid #1D9E75" : "0.5px solid #e5e7eb",
                  background: method === m ? "#E1F5EE" : "transparent",
                  color: method === m ? "#0F6E56" : "#6b7280" }}>
                {label}
              </button>
            ))}
          </div>

          {method === "card" && (
            <>
              <div style={{ borderRadius: 10, padding: 16, marginBottom: 16, color: "#fff", background: "#0F6E56" }}>
                <div style={{ fontFamily: "monospace", letterSpacing: "0.12em", fontSize: 14, marginBottom: 12 }}>
                  {cardNum || "•••• •••• •••• ••••"}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.8 }}>
                  <span>{cardName.toUpperCase() || "KARTA EGASI"}</span>
                  <span>{cardExp || "MM/YY"}</span>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 5 }}>Karta raqami</label>
                  <input value={cardNum} onChange={(e) => setCardNum(fmtCard(e.target.value))} placeholder="0000 0000 0000 0000" style={s.input} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 5 }}>Ism</label>
                  <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="IQBOL TOSHMATOV" style={{ ...s.input, textTransform: "uppercase" }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 5 }}>Muddati</label>
                  <input value={cardExp} onChange={(e) => setCardExp(fmtExp(e.target.value))} placeholder="MM/YY" maxLength={5} style={s.input} />
                </div>
              </div>
            </>
          )}

          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 5 }}>Yetkazib berish manzili</label>
            <input placeholder="Toshkent, Chilonzor, 14-uy" style={s.input} />
          </div>
          <button onClick={handlePay}
            style={{ width: "100%", padding: 10, background: "#1D9E75", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            To'lovni tasdiqlash
          </button>
        </div>

        {/* Order mini summary */}
        <div style={{ background: "#f9fafb", borderRadius: 12, padding: 16, height: "fit-content" }}>
          <p style={{ fontSize: 13, fontWeight: 500, marginBottom: 12 }}>Buyurtma</p>
          {items.map((i) => (
            <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b7280", marginBottom: 8 }}>
              <span>{i.title} x{i.qty}</span>
              <span>{(i.price * i.qty).toLocaleString()} so'm</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b7280", marginBottom: 8 }}>
            <span>Yetkazib berish</span><span>15 000 so'm</span>
          </div>
          <div style={{ borderTop: "0.5px solid #e5e7eb", paddingTop: 8, marginTop: 4, display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 500 }}>
            <span>Jami</span><span>{(total + 15000).toLocaleString()} so'm</span>
          </div>
        </div>
      </div>
    </div>
  );
}
