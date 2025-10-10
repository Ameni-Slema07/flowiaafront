import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule],  // nécessaire pour routerLink
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  constructor(private router: Router) {}   // injection du Router

  login() {
    // Exemple: authentification réussie
    const user = { name: 'Ameni Slema', role: 'Admin' };
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userRole', user.role);

    this.router.navigate(['/dashboard']);
  }
}
