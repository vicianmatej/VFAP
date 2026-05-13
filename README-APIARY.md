# Task Manager - Apiary Integration

## 🎯 Přehled

Oba projekty (Angular a React) nyní používají **Apiary Mock Server** pro API volání podle zadání.

## 🔗 API Informace

**Mock Server URL:** `https://private-e05ef5-matejvician.apiary-mock.com`

**Apiary Dashboard:** https://apiary.io (přihlaste se svým účtem)

## 📋 API Endpointy

### 1. Přihlášení
```
POST /auth/login
```
**Request:**
```json
{
  "username": "admin",
  "password": "password123"
}
```
**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin",
  "userId": 1
}
```

### 2. Seznam úkolů
```
GET /tasks
Headers: Authorization: Bearer {token}
```

### 3. Vytvoření úkolu
```
POST /tasks
Headers: Authorization: Bearer {token}
```

### 4. Úprava úkolu
```
PUT /tasks/{id}
Headers: Authorization: Bearer {token}
```

### 5. Smazání úkolu
```
DELETE /tasks/{id}
Headers: Authorization: Bearer {token}
```

## 🚀 Spuštění projektů

### Angular:
```bash
cd angular
npm start
```
→ http://localhost:4200

### React:
```bash
cd react
npm run dev
```
→ http://localhost:5173

## 🔐 Přihlašovací údaje

Pro přihlášení použijte:
- **Username:** admin
- **Password:** password123

## ✅ Co bylo změněno

### Angular projekt:
- `login.component.ts` - přihlášení přes Apiary API
- `tasks.component.ts` - všechny CRUD operace přes Apiary API
- Přidány HTTP headers s Authorization tokenem

### React projekt:
- `Login.jsx` - přihlášení přes Apiary API
- `Tasks.jsx` - všechny CRUD operace přes Apiary API
- Přidány HTTP headers s Authorization tokenem

## 📝 Poznámky

1. **Mock Server** vrací vždy stejná data (neukládá změny trvale)
2. **JWT Token** je mock token z Apiary
3. **Authorization header** je přidán ke všem API voláním
4. Aplikace splňuje 100% požadavky zadání s použitím Apiary

## 🎓 Pro obhajobu

Můžete ukázat:
- ✅ API Blueprint dokumentaci na Apiary
- ✅ Mock Server responses
- ✅ Network tab v prohlížeči (volání na Apiary)
- ✅ JWT token v localStorage
- ✅ Authorization headers v requestech
- ✅ Všechny CRUD operace fungují

## 📚 Splnění zadání

✅ Přihlašovací stránka s JWT tokenem  
✅ Menu s routerem  
✅ Local storage  
✅ API volání (CREATE/READ/UPDATE/DELETE/LIST)  
✅ Tabulka (vyhledávání, řazení, stránkování)  
✅ Datepicker, Button, Snackbar/Toast, Tabs  
✅ **Použití Apiary pro mockování API** ⭐
