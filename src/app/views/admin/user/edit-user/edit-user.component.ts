// edit-user.component.ts
import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,RouterModule, NavbarComponent, SidebarComponent],
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  today = new Date();
  @Input() userData: any; // données de l’utilisateur à modifier

  editUserForm!: FormGroup;

  roles = ['Admin', 'User', 'Manager'];
  statuses = ['Active', 'Inactive'];
  departments = ['IT', 'HR', 'Marketing'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.editUserForm = this.fb.group({
      name: [this.userData?.name || '', [Validators.required, Validators.minLength(3)]],
      username: [this.userData?.username || '', [Validators.required, Validators.minLength(3)]],
      email: [this.userData?.email || '', [Validators.required, Validators.email]],
      role: [this.userData?.role || '', Validators.required],
      department: [this.userData?.department || '', Validators.required],
      status: [this.userData?.status || '', Validators.required],
    });
  }

  submitForm() {
    if (this.editUserForm.valid) {
      console.log('User modifié:', this.editUserForm.value);
      // ici tu peux appeler ton service pour mettre à jour l'utilisateur
    } else {
      this.editUserForm.markAllAsTouched();
    }
  }
}
