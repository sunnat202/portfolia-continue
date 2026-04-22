# Kitobxon — Onlayn Kitob Do'koni

React + Tailwind CSS bilan yozilgan to'liq kitob do'koni ilovasi.

## Sahifalar

| Sahifa | Fayl | Yo'l |
|--------|------|------|
| Login / Ro'yxat | `pages/LoginPage.jsx` | `/login` |
| Savatcha | `pages/CartPage.jsx` | `/cart` |
| To'lov | `pages/PaymentPage.jsx` | `/payment` |
| Muvaffaqiyat | `pages/ProfilePage.jsx` | `/success` |
| Profil | `pages/ProfilePage.jsx` | `/profile` |

## Context (Global State)

- `AuthContext.jsx` — foydalanuvchi: `login()`, `logout()`, `user`
- `CartContext.jsx` — savatcha: `addItem()`, `removeItem()`, `changeQty()`, `clearCart()`, `total`, `count`

## O'rnatish

```bash
npm create vite@latest kitobxon -- --template react
cd kitobxon
npm install react-router-dom axios
npm run dev
```

## Fayl strukturasi

```
src/
  context/
    AuthContext.jsx     ← JWT token + user state
    CartContext.jsx     ← savatcha state
  pages/
    LoginPage.jsx       ← kirish & ro'yxatdan o'tish
    CartPage.jsx        ← savatcha + promo kod
    PaymentPage.jsx     ← karta / Payme / Click
    ProfilePage.jsx     ← profil + buyurtmalar tarixi
  App.jsx               ← routing + nav
```

## Backend ulash

```js
// CartPage.jsx ichida:
import axios from 'axios';
const res = await axios.get('http://localhost:8000/api/books/');

// LoginPage.jsx ichida:
const res = await axios.post('http://localhost:8000/api/auth/login/', { email, password });
localStorage.setItem('token', res.data.access);
```

## Promo kodlar (demo)
- `KITOB10` → 10 000 so'm chegirma
- `YANGI` → 5 000 so'm chegirma
