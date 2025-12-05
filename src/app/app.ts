import { Component } from '@angular/core';
import { GasolineraListComponent } from './components/gasolinera-list/gasolinera-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GasolineraListComponent],
  template: `
    <div class="app-container">
      <nav class="navbar navbar-dark bg-dark mb-4">
        <div class="container">
          <span class="navbar-brand"> GasApp - Consulta de Precios de Combustible</span>
        </div>
      </nav>
      <main>
        <app-gasolinera-list></app-gasolinera-list>
      </main>
      <footer class="footer mt-5 py-3 bg-light">
        <div class="container text-center">
          <span class="text-muted">
            Datos proporcionados por el Ministerio de Energía, Turismo y Agenda Digital de España
          </span>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    main {
      flex: 1;
    }
  `]
})
export class AppComponent { }