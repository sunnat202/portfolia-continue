import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider, useCart } from "./context/CartContext";
import LoginPage from "./pages/LoginPage";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import ProfilePage from "./pages/ProfilePage";

function Nav() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  return (
    <nav className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-white">
      <Link to="/" className="text-base font-medium tracking-widest">KITOB<span className="text-teal-600">XON</span></Link>
      <div className="flex items-center gap-2">
        {user && <span className="text-xs text-gray-400">{user.name.split(" ")[0]}</span>}
        <Link to="/cart" className="relative px-3 py-1.5 text-xs border border-gray-200 rounded-full text-gray-600 hover:bg-gray-50">
          Savatcha
          {count>0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-teal-600 text-white text-[9px] rounded-full flex items-center justify-center">{count}</span>}
        </Link>
        {user
          ? <button onClick={logout} className="px-3 py-1.5 text-xs border border-gray-200 rounded-full text-gray-500 hover:bg-gray-50">Chiqish</button>
          : <Link to="/login" className="px-3 py-1.5 text-xs bg-teal-600 text-white rounded-full hover:bg-teal-700">Kirish</Link>
        }
      </div>
    </nav>
  );
}

function BottomNav() {
  const { pathname } = useLocation();
  const items = [
    { to:"/", label:"Bosh sahifa", icon:"⊞" },
    { to:"/cart", label:"Savatcha", icon:"⊠" },
    { to:"/payment", label:"To'lov", icon:"◈" },
    { to:"/profile", label:"Profil", icon:"◉" },
  ];
  return (
    <div className="flex border-t border-gray-100 bg-white">
      {items.map(i=>(
        <Link key={i.to} to={i.to} className={`flex-1 py-2.5 text-center text-xs transition-colors ${pathname===i.to?"text-teal-600":"text-gray-400 hover:text-gray-600"}`}>
          <div className="text-base mb-0.5">{i.icon}</div>{i.label}
        </Link>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Nav/>
          <Routes>
            <Route path="/" element={<LoginPage/>}/>
            <Route path="/login" element={<LoginPage/>}/>
            <Route path="/cart" element={<CartPage/>}/>
            <Route path="/payment" element={<PaymentPage/>}/>
            <Route path="/profile" element={<ProfilePage/>}/>
          </Routes>
          <BottomNav/>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
