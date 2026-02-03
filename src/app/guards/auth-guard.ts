import {CanActivate, Router} from '@angular/router';
import {inject, Injectable} from '@angular/core';
import {TokenService} from '../pages/auth/service/token-service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  tokenServ = inject(TokenService);

  constructor(private router: Router) {
  }

  canActivate(): boolean {
    if (this.tokenServ.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(['auth/login']);
      return false;
    }
  }
};
