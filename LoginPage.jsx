import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email) { setError("Email kiriting"); return; }
    login(email, "Akbar Karimov");
    navigate("/cart");
  };

  const handleRegister = () => {
    if (!name || !email || !password) { setError("Barcha maydonlarni to'ldiring"); return; }
    login(email, name);
    navigate("/cart");
  };

  const features = [
    "10 000+ kitob katalogi",
    "24 soat yetkazib berish",
    "Payme va Click to'lov",
    "Shaxsiy kutubxona",
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 420 }}>
      {/* Left panel */}
      <div style={{ background: "#E1F5EE", padding: "32px 28px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <h2 style={{ fontSize: 22, fontWeight: 500, color: "#085041", marginBottom: 10, lineHeight: 1.3 }}>
          Kitoblar olamiga<br />xush kelibsiz
        </h2>
        <p style={{ fontSize: 13, color: "#0F6E56", lineHeight: 1.6, marginBottom: 20 }}>
          O'zbek va jahon adabiyotining eng yaxshi asarlari bir joyda.
        </p>
        {features.map((f) => (
          <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#0F6E56", marginBottom: 8 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1D9E75", flexShrink: 0 }} />
            {f}
          </div>
        ))}
      </div>

      {/* Right panel */}
      <div style={{ padding: "28px 24px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ display: "flex", border: "0.5px solid #e5e7eb", borderRadius: 8, overflow: "hidden", marginBottom: 24 }}>
          {["login", "register"].map((t) => (
            <button key={t} onClick={() => { setTab(t); setError(""); }}
              style={{ flex: 1, padding: "8px", fontSize: 13, border: "none", cursor: "pointer", transition: "all .15s",
                background: tab === t ? "#1D9E75" : "transparent", color: tab === t ? "#fff" : "#6b7280" }}>
              {t === "login" ? "Kirish" : "Ro'yxatdan o'tish"}
            </button>
          ))}
        </div>

        {tab === "login" ? (
          <>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 5 }}>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com"
                style={{ width: "100%", padding: "9px 12px", fontSize: 13, border: "0.5px solid #e5e7eb", borderRadius: 8, background: "#f9fafb", outline: "none" }} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 5 }}>Parol</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
                style={{ width: "100%", padding: "9px 12px", fontSize: 13, border: "0.5px solid #e5e7eb", borderRadius: 8, background: "#f9fafb", outline: "none" }} />
            </div>
            <div style={{ fontSize: 11, color: "#1D9E75", textAlign: "right", marginBottom: 10, cursor: "pointer" }}>Parolni unutdingizmi?</div>
            <button onClick={handleLogin}
              style={{ width: "100%", padding: 10, background: "#1D9E75", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", marginBottom: 12 }}>
              Kirish
            </button>
            <div style={{ textAlign: "center", fontSize: 12, color: "#9ca3af", marginBottom: 12 }}>yoki</div>
            <button onClick={handleLogin}
              style={{ width: "100%", padding: 9, border: "0.5px solid #e5e7eb", background: "transparent", borderRadius: 8, fontSize: 13, color: "#6b7280", cursor: "pointer" }}>
              Google bilan kirish
            </button>
          </>
        ) : (
          <>
            {[["To'liq ism", "text", name, setName, "Ism Familiya"],
              ["Email", "email", email, setEmail, "email@example.com"],
              ["Parol", "password", password, setPassword, "Kamida 8 ta belgi"]
            ].map(([label, type, val, setter, ph]) => (
              <div key={label} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 5 }}>{label}</label>
                <input type={type} value={val} onChange={(e) => setter(e.target.value)} placeholder={ph}
                  style={{ width: "100%", padding: "9px 12px", fontSize: 13, border: "0.5px solid #e5e7eb", borderRadius: 8, background: "#f9fafb", outline: "none" }} />
              </div>
            ))}
            <button onClick={handleRegister}
              style={{ width: "100%", padding: 10, background: "#1D9E75", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
              Ro'yxatdan o'tish
            </button>
          </>
        )}

        {error && <p style={{ fontSize: 12, color: "#ef4444", marginTop: 10 }}>{error}</p>}
      </div>
    </div>
  );
}
