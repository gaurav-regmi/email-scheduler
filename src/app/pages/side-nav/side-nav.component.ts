import {Component, inject} from '@angular/core';
import {TokenService} from '../auth/service/token-service';

@Component({
  selector: 'app-side-nav',
  standalone: false,
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.scss',
})
export class SideNavComponent {

  isSidebarOpen = true;
  tokenService = inject(TokenService);

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
    console.log(this.isSidebarOpen);
  }
}
