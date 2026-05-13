import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-references',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container py-5">
      <h1 class="mb-4">Reference</h1>
      <div class="row">
        <div class="col-md-12 mb-3" *ngFor="let ref of references">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">{{ ref.company }}</h5>
              <p class="card-text text-muted">"{{ ref.text }}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReferencesComponent {
  references = [
    {
      company: 'Firma ABC s.r.o.',
      text: 'Výborná spolupráce, profesionální přístup a kvalitní výsledky. Doporučujeme!'
    },
    {
      company: 'XYZ Corporation',
      text: 'Díky jejich řešení jsme zvýšili produktivitu o 40%. Skvělá práce!'
    },
    {
      company: 'Tech Solutions',
      text: 'Moderní technologie a rychlá implementace. Jsme velmi spokojeni.'
    }
  ];
}
