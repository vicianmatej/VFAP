// tasks.component.ts — Správa úkolů (Angular)
// CREATE → POST /tasks | READ → GET /tasks | UPDATE → PUT /tasks/{id} | DELETE → DELETE /tasks/{id}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

// Definice datového modelu úkolu
interface Task {
  id: number;
  title: string;
  completed: boolean;
  dueDate: string;
  userId?: number;
}

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule,  // *ngFor, *ngIf, [ngClass]
    FormsModule    // [(ngModel)]
  ],
  template: `
    <div class="container">

      <!-- Záhlaví stránky -->
      <div class="row mb-4">
        <div class="col">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h1 style="color: #1e293b; margin-bottom: 0.25rem;">📋 Správa úkolů</h1>
              <p style="color: #64748b; margin: 0; font-size: 0.9rem;">
                Přihlášen jako: <strong>{{ username }}</strong>
              </p>
            </div>
            <button
              class="btn btn-danger"
              (click)="handleLogout()"
              style="border-radius: 10px; font-weight: 600;"
            >
              Odhlásit se
            </button>
          </div>
        </div>
      </div>

      <!-- Tabs / Záložky -->
      <ul class="nav nav-tabs mb-3">
        <li class="nav-item">
          <a class="nav-link"
             [class.active]="activeTab === 'all'"
             (click)="setTab('all')"
             style="cursor: pointer;">
            🗂️ Všechny
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link"
             [class.active]="activeTab === 'active'"
             (click)="setTab('active')"
             style="cursor: pointer;">
            ⏳ Aktivní
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link"
             [class.active]="activeTab === 'completed'"
             (click)="setTab('completed')"
             style="cursor: pointer;">
            ✅ Dokončené
          </a>
        </li>
      </ul>

      <!-- Vyhledávání + Nový úkol -->
      <div class="row mb-3">
        <div class="col-md-9">
          <div class="input-group">
            <span class="input-group-text">🔍</span>
            <input
              type="text"
              class="form-control"
              placeholder="Vyhledat úkol..."
              [(ngModel)]="search"
              (ngModelChange)="filterAndSortTasks()"
            />
          </div>
        </div>
        <div class="col-md-3">
          <button
            class="btn btn-success w-100"
            (click)="openForm()"
            style="border-radius: 10px; font-weight: 600;"
          >
            ➕ Nový úkol
          </button>
        </div>
      </div>

      <!-- Formulář (podmíněně zobrazen) -->
      <div *ngIf="showForm" class="mb-4 animate-in" style="
        background: white;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        overflow: hidden;
      ">
        <!-- Záhlaví formuláře -->
        <div style="
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          padding: 1rem 1.5rem;
          color: white;
          font-weight: 600;
          font-size: 1rem;
        ">
          {{ editingTask ? '✏️ Upravit úkol' : '➕ Nový úkol' }}
        </div>

        <div style="padding: 1.5rem;">
          <!-- Název úkolu -->
          <div class="mb-3">
            <label class="form-label">Název úkolu</label>
            <input
              type="text"
              class="form-control"
              placeholder="Zadejte název úkolu"
              [(ngModel)]="formData.title"
              name="title"
            />
          </div>

          <!-- Datepicker -->
          <div class="mb-3">
            <label class="form-label">📅 Datum splnění</label>
            <input
              type="date"
              class="form-control"
              [(ngModel)]="formData.dueDate"
              name="dueDate"
            />
          </div>

          <!-- Checkbox dokončení -->
          <div class="mb-4 form-check">
            <input
              type="checkbox"
              class="form-check-input"
              id="completed"
              [(ngModel)]="formData.completed"
              name="completed"
            />
            <label class="form-check-label" for="completed">
              Označit jako dokončené
            </label>
          </div>

          <div class="d-flex gap-2">
            <button
              type="button"
              class="btn btn-primary"
              (click)="editingTask ? handleUpdate() : handleCreate()"
              style="border-radius: 10px;"
            >
              {{ editingTask ? '💾 Uložit změny' : '✅ Vytvořit úkol' }}
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              (click)="closeForm()"
              style="border-radius: 10px;"
            >
              Zrušit
            </button>
          </div>
        </div>
      </div>

      <!-- Tabulka -->
      <div style="
        background: white;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        box-shadow: 0 2px 4px rgba(0,0,0,0.04);
        overflow: hidden;
      ">
        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead>
              <tr>
                <!-- Kliknutí na záhlaví → řazení -->
                <th style="cursor: pointer; user-select: none;" (click)="sortBy('title')">
                  Název {{ sortField === 'title' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}
                </th>
                <th style="cursor: pointer; user-select: none;" (click)="sortBy('dueDate')">
                  Datum {{ sortField === 'dueDate' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}
                </th>
                <th>Stav</th>
                <th>Akce</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let task of currentItems">
                <td style="font-weight: 500;">{{ task.title }}</td>
                <td style="color: #64748b;">{{ task.dueDate }}</td>
                <td>
                  <span
                    class="badge"
                    [ngClass]="task.completed ? 'bg-success' : 'bg-warning'"
                  >
                    {{ task.completed ? '✓ Dokončeno' : '⏳ Aktivní' }}
                  </span>
                </td>
                <td>
                  <button
                    class="btn btn-warning btn-sm me-2"
                    (click)="handleEdit(task)"
                    style="border-radius: 8px; color: white;"
                  >
                    Upravit
                  </button>
                  <button
                    class="btn btn-danger btn-sm"
                    (click)="handleDelete(task.id)"
                    style="border-radius: 8px;"
                  >
                    Smazat
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Prázdný stav -->
        <div *ngIf="filteredTasks.length === 0" style="
          text-align: center;
          padding: 3rem;
          color: #94a3b8;
        ">
          <div style="font-size: 3rem; margin-bottom: 1rem;">📭</div>
          <p style="margin: 0; font-weight: 500;">Žádné úkoly nenalezeny</p>
        </div>

        <!-- Stránkování -->
        <nav *ngIf="totalPages > 1" style="
          display: flex;
          justify-content: center;
          padding: 1rem;
          border-top: 1px solid #e2e8f0;
        ">
          <ul class="pagination">
            <li class="page-item" [class.disabled]="currentPage === 1">
              <a class="page-link" (click)="previousPage()" style="cursor: pointer;">Předchozí</a>
            </li>
            <li class="page-item active">
              <span class="page-link">{{ currentPage }}</span>
            </li>
            <li class="page-item disabled">
              <span class="page-link">z {{ totalPages }}</span>
            </li>
            <li class="page-item" [class.disabled]="currentPage === totalPages">
              <a class="page-link" (click)="nextPage()" style="cursor: pointer;">Další</a>
            </li>
          </ul>
        </nav>
      </div>

      <!-- Snackbar / Toast -->
      <div *ngIf="snackbar.show"
           class="position-fixed bottom-0 start-50 translate-middle-x p-3"
           style="z-index: 9999;">
        <div class="toast show" role="alert" style="
          background: #1e293b;
          border-radius: 12px;
          border: none;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          min-width: 250px;
        ">
          <div class="toast-body text-white" style="font-weight: 500;">
            {{ snackbar.message }}
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .gap-2 { gap: 0.5rem; }
  `]
})

export class TasksComponent implements OnInit {

  // Stav komponenty
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  currentItems: Task[] = [];
  search = '';
  sortField = 'title';
  sortOrder: 'asc' | 'desc' = 'asc';
  currentPage = 1;
  itemsPerPage = 5;
  totalPages = 1;
  showForm = false;
  editingTask: Task | null = null;
  formData = { title: '', dueDate: '', completed: false };
  snackbar = { show: false, message: '' };
  activeTab = 'all';
  username = '';

  private apiUrl = 'https://private-e05ef5-matejvician.apiary-mock.com';

  // Dependency Injection
  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  // Lifecycle hook — spustí se po inicializaci komponenty
  ngOnInit() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }
    this.username = localStorage.getItem('username') || '';
    this.fetchTasks();
  }

  // Sestavení JWT hlaviček
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // READ — načtení úkolů
  fetchTasks() {
    this.http.get<Task[]>(`${this.apiUrl}/tasks`, { headers: this.getHeaders() })
      .subscribe({
        next: (data) => {
          this.tasks = data;
          this.filterAndSortTasks();
        },
        error: () => this.showSnackbar('Chyba při načítání úkolů')
      });
  }

  // Filtrování, řazení a stránkování
  filterAndSortTasks() {
    let filtered = this.tasks.filter(task =>
      task.title.toLowerCase().includes(this.search.toLowerCase())
    );

    if (this.activeTab === 'completed') {
      filtered = filtered.filter(task => task.completed);
    } else if (this.activeTab === 'active') {
      filtered = filtered.filter(task => !task.completed);
    }

    filtered.sort((a, b) => {
      const aVal = a[this.sortField as keyof Task];
      const bVal = b[this.sortField as keyof Task];
      if (aVal === undefined || bVal === undefined) return 0;
      if (this.sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    this.filteredTasks = filtered;
    this.totalPages = Math.ceil(this.filteredTasks.length / this.itemsPerPage);
    if (this.currentPage > this.totalPages) this.currentPage = 1;
    this.updateCurrentItems();
  }

  // Aktualizace zobrazených položek pro aktuální stránku
  updateCurrentItems() {
    const indexOfLastItem = this.currentPage * this.itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - this.itemsPerPage;
    this.currentItems = this.filteredTasks.slice(indexOfFirstItem, indexOfLastItem);
  }

  // Přepnutí záložky
  setTab(tab: string) {
    this.activeTab = tab;
    this.currentPage = 1;
    this.filterAndSortTasks();
  }

  // Přepnutí řazení sloupce
  sortBy(field: string) {
    if (this.sortField === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortOrder = 'asc';
    }
    this.filterAndSortTasks();
  }

  // Snackbar — zobrazení notifikace na 3 sekundy
  showSnackbar(message: string) {
    this.snackbar = { show: true, message };
    setTimeout(() => this.snackbar = { show: false, message: '' }, 3000);
  }

  // Formulář — otevřít pro nový úkol
  openForm() {
    this.showForm = true;
    this.editingTask = null;
    this.formData = { title: '', dueDate: '', completed: false };
  }

  // Formulář — zavřít
  closeForm() {
    this.showForm = false;
    this.editingTask = null;
  }

  // CREATE — nový úkol
  handleCreate() {
    const userId = localStorage.getItem('userId') || '1';
    this.http.post<Task>(
      `${this.apiUrl}/tasks`,
      { ...this.formData, userId: parseInt(userId) },
      { headers: this.getHeaders() }
    ).subscribe({
      next: (newTask) => {
        this.tasks = [newTask, ...this.tasks];
        this.filterAndSortTasks();
        this.closeForm();
        this.showSnackbar('✅ Úkol vytvořen');
      },
      error: () => this.showSnackbar('❌ Chyba při vytváření')
    });
  }

  // UPDATE — úprava úkolu
  handleUpdate() {
    if (!this.editingTask) return;
    const userId = localStorage.getItem('userId') || '1';
    this.http.put<Task>(
      `${this.apiUrl}/tasks/${this.editingTask.id}`,
      { ...this.formData, userId: parseInt(userId), id: this.editingTask.id },
      { headers: this.getHeaders() }
    ).subscribe({
      next: (updatedTask) => {
        this.tasks = this.tasks.map(t =>
          t.id === this.editingTask!.id ? updatedTask : t
        );
        this.filterAndSortTasks();
        this.closeForm();
        this.showSnackbar('✅ Úkol aktualizován');
      },
      error: () => this.showSnackbar('❌ Chyba při aktualizaci')
    });
  }

  // DELETE — smazání úkolu
  handleDelete(id: number) {
    if (!confirm('Opravdu chcete smazat tento úkol?')) return;
    this.http.delete(`${this.apiUrl}/tasks/${id}`, { headers: this.getHeaders() })
      .subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== id);
          this.filterAndSortTasks();
          this.showSnackbar('🗑️ Úkol smazán');
        },
        error: () => this.showSnackbar('❌ Chyba při mazání')
      });
  }

  // Otevření formuláře pro editaci
  handleEdit(task: Task) {
    this.editingTask = task;
    this.formData = { title: task.title, dueDate: task.dueDate, completed: task.completed };
    this.showForm = true;
  }

  // Odhlášení — smazání localStorage
  handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    this.router.navigate(['/login']);
  }

  // Stránkování — předchozí stránka
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updateCurrentItems();
    }
  }

  // Stránkování — další stránka
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updateCurrentItems();
    }
  }
}
