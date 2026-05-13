// navigation.component.ts — Navigační lišta (Angular)

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg fixed-top">
      <div class="container d-flex align-items-center">

        <!-- Logo -->
        <a class="navbar-brand" routerLink="/">📋 Task Manager</a>

        <!-- Hamburger tlačítko (mobilní zařízení) -->
        <button class="navbar-toggler" type="button"
                data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarNav" aria-expanded="false">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Navigační položky -->
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto" style="gap: 4px;">

            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                Domů
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/login" routerLinkActive="active">Přihlášení</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/tasks" routerLinkActive="active">Úkoly</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/about" routerLinkActive="active">O nás</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/references" routerLinkActive="active">Reference</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/contact" routerLinkActive="active">Kontakt</a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  `
})
export class NavigationComponent { }
