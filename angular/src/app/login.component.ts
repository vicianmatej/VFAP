// login.component.ts — Přihlašovací komponenta (Angular)

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <!-- Centrování na stránce -->
    <div style="min-height: 85vh; display: flex; align-items: center; justify-content: center; padding: 2rem 1rem;">
      <!-- Přihlašovací karta -->
      <div style="width: 100%; max-width: 420px; background: white; border-radius: 16px; box-shadow: 0 10px 40px rgba(99,102,241,0.12), 0 2px 8px rgba(0,0,0,0.06); overflow: hidden;" class="animate-in">

        <!-- Barevný pruh nahoře -->
        <div style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 2rem; text-align: center; color: white;">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">📋</div>
          <h2 style="margin: 0; font-weight: 700; font-size: 1.5rem; color: white;">Task Manager</h2>
          <p style="margin: 0.5rem 0 0; opacity: 0.85; font-size: 0.875rem;">Přihlaste se k vašemu účtu</p>
        </div>

        <!-- Formulář -->
        <div style="padding: 2rem;">
          <form (ngSubmit)="handleLogin()" #loginForm="ngForm">

            <!-- Uživatelské jméno -->
            <div class="mb-3">
              <label class="form-label">Uživatelské jméno</label>
              <input type="text" class="form-control" placeholder="Zadejte: admin" [(ngModel)]="username" name="username" />
              <small style="color: #94a3b8; font-size: 0.78rem;">Přihlašovací jméno: <strong>admin</strong></small>
            </div>

            <!-- Heslo -->
            <div class="mb-4">
              <label class="form-label">Heslo</label>
              <input type="password" class="form-control" placeholder="Zadejte: password123" [(ngModel)]="password" name="password" />
              <small style="color: #94a3b8; font-size: 0.78rem;">Heslo: <strong>password123</strong></small>
            </div>

            <!-- Tlačítko přihlásit -->
            <button type="submit" class="btn btn-primary w-100" [disabled]="loading" style="padding: 0.7rem; font-size: 0.95rem; background: linear-gradient(135deg, #6366f1, #8b5cf6); border: none; border-radius: 10px;">
              {{ loading ? '⏳ Přihlašování...' : '🔐 Přihlásit se' }}
            </button>
          </form>

          <!-- Zpráva o výsledku -->
          <div *ngIf="message" class="alert mt-3 mb-0" [ngClass]="isSuccess ? 'alert-success' : 'alert-danger'">
            {{ message }}
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  // Stav komponenty
  username = '';
  password = '';
  message = '';
  isSuccess = false;
  loading = false;

  private apiUrl = 'https://private-e05ef5-matejvician.apiary-mock.com';

  // Dependency Injection
  constructor(private router: Router, private http: HttpClient) { }

  // Přihlášení — volá se při odeslání formuláře
  handleLogin() {
    // Validace polí
    if (!this.username || !this.password) {
      this.message = 'Vyplňte všechna pole';
      this.isSuccess = false;
      return;
    }

    // Kontrola přihlašovacích údajů
    if (this.username !== 'admin' || this.password !== 'password123') {
      this.message = 'Nesprávné údaje. Použijte: admin / password123';
      this.isSuccess = false;
      return;
    }

    // POST /auth/login
    this.loading = true;
    this.message = '';

    this.http.post<{ token: string; username: string; userId: number }>(
      `${this.apiUrl}/auth/login`,
      { username: this.username, password: this.password }
    ).subscribe({
      next: (response) => {
        // Uložení tokenu do localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', response.username);
        localStorage.setItem('userId', response.userId.toString());

        this.message = 'Přihlášení úspěšné!';
        this.isSuccess = true;
        this.loading = false;
        setTimeout(() => this.router.navigate(['/tasks']), 1000);
      },
      error: () => {
        this.message = 'Chyba přihlášení. Zkuste: admin / password123';
        this.isSuccess = false;
        this.loading = false;
      }
    });
  }
}
