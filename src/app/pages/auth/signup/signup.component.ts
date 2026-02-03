import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthService} from '../service/auth-service';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss',
})
export class SignupComponent {

  signupForm: FormGroup;
  authServ = inject(AuthService);

  constructor(private fb: FormBuilder, private router: Router) {
    this.signupForm = this.fb.group({
      email: [''],
      fullName: [''],
      password: ['']
    })
  }

  signup() {
    const {email, password, fullName, username} = this.signupForm.value;
    const loginObj = {email, password, fullName, username};
    loginObj.username = loginObj.email;

    this.authServ.register(loginObj).subscribe((res: any) => {
      if (res.success) {
        this.router.navigate(['auth/login']);
      } else {
        console.log("Error" + res.msg);
      }
    })
  }

  login() {
    this.router.navigate(['auth/login']);
  }
}
