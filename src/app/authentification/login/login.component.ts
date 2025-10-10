import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../AuthService';
import { LoginRequest } from '../LoginRequest';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    const request: LoginRequest = { email: this.email, password: this.password };

   this.authService.login(request).subscribe({
  next: (res) => {
    localStorage.setItem('access_token', res.access_token);  // token JWT
    localStorage.setItem('role', res.role);                  // rôle ADMIN ou MEMBER
    this.router.navigate(['/dashboard']);             // navigation vers le dashboard
  },
  error: () => this.errorMessage = 'Email ou mot de passe incorrect'
});
  }
}
