# 📚 PRŮVODCE PRO OBHAJOBU — Task Manager (Angular + React)
> **Pro Matěje** — Všechno co potřebuješ vědět pro obhajobu, vysvětleno jednoduše.

---

## 🎯 RYCHLÉ SHRNUTÍ — Co říct na začátku prezentace

> *"Vytvořil jsem dva frontendové projekty se stejnou funkcionalitou — jeden v Angular, druhý v React. Oba přistupují k mock API přes Apiary a implementují přihlášení s JWT tokenem, CRUD operace, tabulku s vyhledáváním a řazením, a Bootstrap komponenty jako Datepicker, Toast, Tabs a Button."*

---

## 🏗️ STRUKTURA PROJEKTŮ

### React projekt (`/react/src/`)

| Soubor | Co dělá |
|--------|---------|
| `main.jsx` | Vstupní bod — říká Reactu, kde na stránce renderovat aplikaci |
| `App.jsx` | Hlavní komponenta — nastavuje routing a navbar |
| `index.css` | Globální styly celé aplikace |
| `Login.jsx` | Přihlašovací formulář |
| `Tasks.jsx` | Hlavní stránka s CRUD operacemi |
| `Home.jsx` | Úvodní stránka |

### Angular projekt (`/angular/src/app/`)

| Soubor | Co dělá |
|--------|---------|
| `app.routes.ts` | Definice URL cest (routing) |
| `navigation.component.ts` | Navigační lišta |
| `login.component.ts` | Přihlašovací formulář |
| `tasks.component.ts` | Hlavní stránka s CRUD operacemi |
| `home.component.ts` | Úvodní stránka |
| `styles.css` | Globální styly |

---

## 🔑 KONCEPTY — Co je co a proč to existuje

---

### 1. 📦 KOMPONENTA (Component)

**Jednoduchá definice:**
> Komponenta je **kousek UI** — tlačítko, formulář, celá stránka. Každá má **data** (stav) a **zobrazení** (HTML šablonu).

#### React komponenta:
```javascript
// Funkce která vrací JSX (HTML v JavaScriptu)
export default function Login() {
  const [username, setUsername] = useState('');  // data

  return <input value={username} />;             // zobrazení
}
```

#### Angular komponenta:
```typescript
@Component({
  selector: 'app-login',  // HTML tag <app-login>
  template: `<input [(ngModel)]="username" />`  // zobrazení
})
export class LoginComponent {
  username = '';  // data
}
```

**Jak to říct:**
> *"Komponenta je jako LEGO kostka — má svá data a svůj vzhled. Skládám je dohromady do celé aplikace."*

---

### 2. 🔄 STATE / STAV

**Jednoduchá definice:**
> Stav jsou **proměnné, které se mohou měnit**. Když se změní, React/Angular **automaticky překreslí UI**.

#### React — useState:
```javascript
const [tasks, setTasks] = useState([]);
//     ↑         ↑         ↑
//   hodnota   setter   počáteční hodnota

setTasks([...tasks, novýÚkol]); // změna → překreslí komponentu
```

#### Angular — proměnné třídy:
```typescript
tasks: Task[] = [];  // Angular sleduje změny automaticky
this.tasks = [...this.tasks, novýÚkol];
```

**Jak to říct:**
> *"State jsou proměnné. Ale speciální — když se změní, framework automaticky aktualizuje co vidím na obrazovce."*

---

### 3. 🎣 REACT HOOKS

| Hook | Co dělá | Příklad |
|------|---------|---------|
| `useState(x)` | Lokální stav, x = počáteční hodnota | `const [tasks, setTasks] = useState([])` |
| `useEffect(fn, [])` | Spustí fn po vykreslení ([] = jen jednou) | `useEffect(() => fetchTasks(), [])` |
| `useNavigate()` | Vrátí funkci pro přesměrování | `navigate('/tasks')` |

**Jak to říct:**
> *"Hooks jsou funkce Reactu — useState drží data, useEffect dělá věci po načtení stránky, useNavigate přesměrovává."*

---

### 4. 🔀 ROUTING (Směrování)

**Co je routing:**
> Navigace mezi stránkami **bez reloadu**. React/Angular jen vymění komponentu.

#### React Router — definice cest (App.jsx):
```javascript
<Routes>
  <Route path="/"      element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/tasks" element={<Tasks />} />
</Routes>
```

#### Angular Router — definice cest (app.routes.ts):
```typescript
export const routes = [
  { path: '',       component: HomeComponent },
  { path: 'login',  component: LoginComponent },
  { path: 'tasks',  component: TasksComponent },
];
```

**Jak to říct:**
> *"Routing je adresář aplikace. Místo reloadu stránky ze serveru, framework jen zobrazí jinou komponentu — to je SPA (Single Page Application)."*

---

### 5. 🔐 JWT TOKEN + LOCAL STORAGE

**Jak to funguje:**
1. Přihlásíš se → Apiary vrátí token
2. Token uložíš do `localStorage` (šuplík prohlížeče)
3. Každý API request pošle token v hlavičce: `Authorization: Bearer TOKEN`

```javascript
// Uložení při přihlášení
localStorage.setItem('token', data.token);
localStorage.setItem('username', data.username);

// Čtení při API volání
const token = localStorage.getItem('token');

// Smazání při odhlášení
localStorage.removeItem('token');
```

**Co ukázat v prohlížeči:**
> F12 → **Application** → **Local Storage** → uvidíš token, username, userId

**Jak to říct:**
> *"JWT token je vstupenka. Dostanu ji při přihlášení, uložím do localStorage a při každém API volání ji přiložím — server tak ví, že jsem přihlášen."*

---

### 6. 📡 CRUD — API VOLÁNÍ

| Zkratka | HTTP metoda | Endpoint | Co dělá |
|---------|-------------|----------|---------|
| **C**reate | `POST` | `/tasks` | Vytvoří nový úkol |
| **R**ead | `GET` | `/tasks` | Načte seznam úkolů |
| **U**pdate | `PUT` | `/tasks/{id}` | Aktualizuje úkol |
| **D**elete | `DELETE` | `/tasks/{id}` | Smaže úkol |

**React — fetch API:**
```javascript
// GET
const response = await fetch(`${API_URL}/tasks`, {
  headers: { 'Authorization': `Bearer ${token}` }
});
const data = await response.json();

// POST
await fetch(`${API_URL}/tasks`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...auth },
  body: JSON.stringify({ title: 'Úkol', completed: false })
});
```

**Angular — HttpClient + Observable:**
```typescript
// GET
this.http.get<Task[]>(url, { headers }).subscribe({
  next: (data) => this.tasks = data
});

// POST
this.http.post<Task>(url, body, { headers }).subscribe({
  next: (newTask) => this.tasks = [newTask, ...this.tasks]
});
```

---

### 7. 📊 TABULKA — Vyhledávání, Řazení, Stránkování

#### Vyhledávání (filter):
```javascript
const filtered = tasks.filter(task =>
  task.title.toLowerCase().includes(search.toLowerCase())
);
// filter() vrátí nové pole s prvky splňujícími podmínku
```

#### Řazení (sort):
```javascript
filtered.sort((a, b) => {
  return a.title > b.title ? 1 : -1; // 1 = A za B, -1 = A před B
});
```

#### Stránkování (slice):
```javascript
const indexOfLastItem  = currentPage * itemsPerPage; // konec
const indexOfFirstItem = indexOfLastItem - itemsPerPage; // začátek
const currentItems     = filteredTasks.slice(indexOfFirstItem, indexOfLastItem);
const totalPages       = Math.ceil(filteredTasks.length / itemsPerPage);
```

---

### 8. 🎨 ANGULAR DIREKTIVY

| Direktiva | Co dělá | Příklad |
|-----------|---------|---------|
| `*ngFor="let t of tasks"` | Smyčka — pro každý prvek pole | `<tr *ngFor="let task of tasks">` |
| `*ngIf="podmínka"` | Podmíněné zobrazení | `<div *ngIf="showForm">` |
| `[ngClass]="výraz"` | Dynamické CSS třídy | `[ngClass]="completed ? 'bg-success' : 'bg-warning'"` |
| `[(ngModel)]="prop"` | Two-way binding | `[(ngModel)]="username"` |
| `(click)="metoda()"` | Event binding | `(click)="handleDelete(id)"` |
| `routerLink="/path"` | Navigace | `routerLink="/login"` |

**Jak to říct:**
> *"`*ngFor` je smyčka v HTML — pro každý úkol v poli vytvoří řádek. `*ngIf` je podmínka — zobrazí formulář jen když je showForm true."*

---

### 9. 🔗 ANGULAR DATA BINDING

| Syntaxe | Směr | Příklad |
|---------|------|---------|
| `{{ hodnota }}` | TS → HTML | `<span>{{ username }}</span>` |
| `[property]="výraz"` | TS → HTML | `<button [disabled]="loading">` |
| `(event)="metoda()"` | HTML → TS | `<button (click)="save()">` |
| `[(ngModel)]="prop"` | TS ↔ HTML | `<input [(ngModel)]="username">` |

---

### 10. 💉 DEPENDENCY INJECTION (Angular)

**Co to je:**
> Angular sám vytvoří potřebné objekty a "vstříkne" je do konstruktoru.

```typescript
constructor(
  private router: Router,      // Angular dodá Router
  private http: HttpClient     // Angular dodá HttpClient
) {}
// Nemusíme psát: new Router() — Angular to udělá za nás
```

**Jak to říct:**
> *"DI je jako objednávka — řeknu co potřebuji v konstruktoru a Angular mi to dodá automaticky."*

---

### 11. 📡 RXJS OBSERVABLE (Angular)

**Co je Observable:**
> "Předplatné na data" — přihlásíš se k odběru a data dostaneš až budou připravena.

```typescript
// Angular používá Observable místo async/await
this.http.get<Task[]>(url).subscribe({
  next: (data) => { this.tasks = data; },  // úspěch
  error: (err) => { console.log(err); }    // chyba
});

// React ekvivalent:
const data = await fetch(url).then(r => r.json());
```

---

### 12. ⚡ LIFECYCLE HOOKS (Angular)

| Hook | Kdy | Ekvivalent v React |
|------|-----|-------------------|
| `constructor()` | Vytvoření třídy | — |
| `ngOnInit()` | Po inicializaci | `useEffect(fn, [])` |

```typescript
export class TasksComponent implements OnInit {
  ngOnInit() {
    // Načtení dat po inicializaci komponenty
    this.fetchTasks();
  }
}
```

---

## 🎨 BOOTSTRAP KOMPONENTY — Požadavky

| Požadavek | Kde v kódu |
|-----------|-----------|
| **Button** | `class="btn btn-primary"` — Login, Tasks |
| **Datepicker** | `<input type="date">` — formulář úkolu |
| **Snackbar** | Toast ve spodní části Tasks |
| **Tabs** | `nav-tabs` / `<Tabs>` — záložky v Tasks |
| Tabulka | `class="table table-hover"` — seznam úkolů |
| Badge/štítek | `class="badge bg-success"` — stav úkolu |

---

## 🎓 OTÁZKY A ODPOVĚDI

### ❓ "Proč Apiary?"
> *"Nemám backend z 7VBAP, zadání dovoluje Apiary jako mock server. Apiary simuluje REST API a umožňuje ukázat HTTP komunikaci a JWT tokeny."*

### ❓ "Jak funguje ochrana stránky /tasks?"
> *"Při načtení komponenty zkontroluju localStorage — pokud token neexistuje, přesměruju na login."*

### ❓ "Proč se data neukládají po reloadu?"
> *"Apiary je mock — vrací statická data. Nové úkoly existují jen v paměti prohlížeče. Po reloadu Apiary vrátí původní data."*

### ❓ "Co je JSX?"
> *"JSX je syntaxe — HTML v JavaScriptu. React ho převede na JS funkce. Umožňuje psát šablonu přímo v komponentě."*

### ❓ "Co je TypeScript?"
> *"JavaScript s datovými typy. `let x: number = 5` místo `let x = 5`. Pomáhá IDE napovídat a chytá chyby před spuštěním. Angular ho vyžaduje."*

### ❓ "Angular vs React — rozdíl?"

| | React | Angular |
|-|-------|---------|
| Autor | Meta | Google |
| Jazyk | JavaScript/JSX | TypeScript |
| Typ | Knihovna | Kompletní framework |
| HTTP | `fetch()` | `HttpClient` + Observable |
| Routing | `react-router-dom` | Vestavěný `@angular/router` |
| Stav | `useState` hook | Vlastnosti třídy |
| Šablony | JSX v JS souboru | HTML v template/souboru |

---

## 🖥️ CO UKÁZAT V PROHLÍŽEČI

### 1. Přihlášení + Local Storage
1. Přejdi na `/login`, zadej `admin` / `password123`
2. **F12 → Application → Local Storage** → uvidíš token, username, userId

### 2. API volání (Network tab)
1. **F12 → Network**, přejdi na `/tasks`
2. Uvidíš GET request na Apiary
3. Klikni → **Headers** → `Authorization: Bearer ...`

### 3. CRUD demo
1. ➕ Nový úkol → vyplň → **Vytvořit** → uvidíš Toast notifikaci
2. Klikni **Upravit** → uprav → **Uložit**
3. Klikni **Smazat** → potvrď

### 4. Tabulka
1. Hledej v inputu — filtruje se
2. Klikni na záhlaví sloupce → řadí ↑ ↓
3. Klikni na záložky (Tabs) — Aktivní / Dokončené

---

## 🚀 SPUŠTĚNÍ

```bash
# React → http://localhost:5173
cd react
npm run dev

# Angular → http://localhost:4200
cd angular
npm start
```

**Login:** `admin` / `password123`

---

## ✅ CHECKLIST ZADÁNÍ

- ✅ Angular projekt + React projekt
- ✅ Apiary mock API
- ✅ Přihlašovací stránka s JWT tokenem
- ✅ Menu s routerem (6 stránek)
- ✅ Local Storage (token, username, userId)
- ✅ API: CREATE / READ / UPDATE / DELETE / LIST
- ✅ Tabulka: vyhledávání, řazení, stránkování
- ✅ Datepicker (`input type="date"`)
- ✅ Button (Bootstrap tlačítka)
- ✅ Snackbar (Toast notifikace)
- ✅ Tabs (záložky Všechny/Aktivní/Dokončené)

---

*Hodně štěstí! 🍀*
