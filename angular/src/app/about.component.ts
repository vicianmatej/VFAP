import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="container py-5">
      <div class="card shadow">
        <div class="card-body">
          <h1 class="mb-4">O nás</h1>
          <p class="lead">
            Jsme tým vývojářů zaměřený na vytváření moderních webových aplikací
            s využitím nejnovějších technologií jako Angular, React a další.
          </p>
          <p class="mt-3">
            Naše mise je poskytovat kvalitní řešení, která pomáhají firmám
            digitalizovat jejich procesy a zlepšovat produktivitu.
          </p>
        </div>
      </div>
    </div>
  `
})
export class AboutComponent {}
