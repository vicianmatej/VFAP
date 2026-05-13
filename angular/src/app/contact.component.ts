import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container py-5">
      <div class="row">
        <div class="col-md-6">
          <div class="card shadow mb-4">
            <div class="card-body">
              <h1 class="mb-4">Kontakt</h1>
              <div class="mb-3">
                <strong>Email:</strong> info@example.com
              </div>
              <div class="mb-3">
                <strong>Telefon:</strong> +420 123 456 789
              </div>
              <div class="mb-3">
                <strong>Adresa:</strong> Praha 1, Václavské náměstí 1
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="card shadow">
            <div class="card-body">
              <h3 class="mb-4">Napište nám</h3>
              <form (ngSubmit)="handleSubmit()">
                <div class="mb-3">
                  <label class="form-label">Jméno</label>
                  <input type="text" class="form-control" placeholder="Vaše jméno" required />
                </div>
                <div class="mb-3">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" placeholder="vas@email.cz" required />
                </div>
                <div class="mb-3">
                  <label class="form-label">Zpráva</label>
                  <textarea class="form-control" rows="5" placeholder="Vaše zpráva..." required></textarea>
                </div>
                <button type="submit" class="btn btn-primary w-100">
                  Odeslat zprávu
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContactComponent {
  handleSubmit() {
    alert('Zpráva odeslána!');
  }
}
