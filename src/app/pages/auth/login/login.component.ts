import {Component, inject, Inject} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Route, Router} from '@angular/router';
import {AuthService} from '../service/auth-service';
import {TokenService} from '../service/token-service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {

  loginForm: FormGroup;
  authServ = inject(AuthService);
  tokenServ = inject(TokenService);

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      username: [''],
      password: ['']
    })
  }

  login() {
    this.authServ.login(this.loginForm.value).subscribe((res: any) => {
      if (res.success) {
        this.tokenServ.setToken(res.data.token);
        this.router.navigate(['dashboard']);
      }
    })
  }

  forgotPassword() {

  }

  register() {
    this.router.navigate(['/auth/signup'])
  }
}
