import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  form = {
    email: '',
    password: ''
  };

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  login() {

    this.api.login(this.form).subscribe((res: any) => {

      localStorage.setItem('token', res.accessToken);

      console.log('Login correcto');

      this.router.navigate(['/dashboard']);
    });
  }
}