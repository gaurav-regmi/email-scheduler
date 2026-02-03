import {Component, inject} from '@angular/core';
import {TokenService} from '../auth/service/token-service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {

  tokenServ = inject(TokenService);

}
