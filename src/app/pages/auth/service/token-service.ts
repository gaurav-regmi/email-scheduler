import {Injectable} from '@angular/core';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  private tokenKey = "user_token";

  constructor(private router: Router) {
  }

  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  removeToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  logout(): void {
    this.removeToken();
    this.router.navigate(['auth/login']);
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
}
