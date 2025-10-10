import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService } from '../../admin.service';
import { User } from '../../admin.model';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    SidebarComponent,
    NavbarComponent
  ],
  providers: [AdminService], // 🔹 Ajouter ici pour résoudre l’erreur d’injection
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css']
})
export class AddUserComponent implements OnInit {

  // Sidebar
  isSidebarOpen = true;
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  today = new Date();

  addUserForm!: FormGroup;

  roles = ['Admin', 'Member', 'Manager'];
  statuses = ['Active', 'Inactive'];
  departments = ['IT', 'HR', 'Finance', 'Marketing', 'Sales'];

  constructor(private adminService: AdminService, private router: Router) {}

  ngOnInit(): void {
    this.addUserForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      username: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      role: new FormControl('', Validators.required),
      department: new FormControl('', Validators.required),
      status: new FormControl(this.statuses[0], Validators.required)
    });
  }

  submitForm(): void {
    if (this.addUserForm.valid) {
      const newUser: User = this.addUserForm.value;

      // Appel du backend via AdminService
      this.adminService.addUser(newUser).subscribe({
        next: (user) => {
          alert(`Utilisateur "${user.name}" ajouté avec succès !`);
          // Redirection vers la liste des utilisateurs
          this.router.navigate(['/admin/users']);
        },
        error: (err) => {
          console.error('Erreur lors de l’ajout de l’utilisateur', err);
          alert('Erreur : impossible d’ajouter l’utilisateur.');
        }
      });
    } else {
      this.addUserForm.markAllAsTouched();
    }
  }
}
