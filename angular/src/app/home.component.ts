// home.component.ts — Domovská stránka (Angular)

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="container py-5">
      <div style="text-align: center; max-width: 700px; margin: 0 auto;">

        <!-- Ikona aplikace -->
        <div style="font-size: 4rem; margin-bottom: 1rem;">📋</div>

        <!-- Hlavní nadpis -->
        <h1 style="font-size: 2.25rem; font-weight: 800; color: #1e293b; letter-spacing: -0.5px; margin-bottom: 1rem;">
          Task Manager
        </h1>

        <p style="font-size: 1.05rem; color: #64748b; margin-bottom: 2.5rem; line-height: 1.7;">
          Moderní aplikace pro správu úkolů vytvořená v <strong>Angular</strong>
          s využitím Apiary mock API.
        </p>

        <!-- Mřížka funkcí -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2.5rem; text-align: left;">
          <div *ngFor="let feature of features" style="background: white; border-radius: 12px; padding: 1.25rem; border: 1px solid #e2e8f0; box-shadow: 0 2px 4px rgba(0,0,0,0.04);">
            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">{{ feature.icon }}</div>
            <div style="font-weight: 700; font-size: 0.9rem; color: #1e293b;">{{ feature.title }}</div>
            <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.25rem;">{{ feature.desc }}</div>
          </div>
        </div>

        <!-- Tlačítko přejít na přihlášení -->
        <a
          routerLink="/login"
          class="btn btn-primary btn-lg"
          style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border: none; border-radius: 12px; padding: 0.85rem 2.5rem; font-weight: 700; font-size: 1rem; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4); text-decoration: none;"
        >
          🚀 Přejít na přihlášení
        </a>

      </div>
    </div>
  `
})
export class HomeComponent {
  // Data pro karty funkcí
  features = [
    { icon: '🔐', title: 'JWT autentizace', desc: 'Přihlášení a localStorage' },
    { icon: '🔀', title: 'Routing', desc: '6 stránek bez reloadu' },
    { icon: '📡', title: 'CRUD API', desc: 'Create, Read, Update, Delete' },
    { icon: '📊', title: 'Tabulka', desc: 'Hledání, řazení, stránkování' },
    { icon: '📅', title: 'Datepicker', desc: 'Výběr data splnění' },
    { icon: '🔔', title: 'Snackbar', desc: 'Toast notifikace' },
  ];
}
