import {Component, inject, signal} from '@angular/core';
import {TokenService} from './pages/auth/service/token-service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {

  tokenService = inject(TokenService);

  protected readonly title = signal('email-scheduler');
}
