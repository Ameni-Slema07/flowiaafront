import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService, Manager } from '../../admin.service';

@Component({
  selector: 'app-add-manager',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, NavbarComponent, SidebarComponent],
  templateUrl: './add-manager.component.html',
  styleUrls: ['./add-manager.component.css']
})
export class AddManagerComponent {
  isSidebarOpen = true;
  today = new Date();
  managerForm: FormGroup;

  constructor(private fb: FormBuilder, private adminService: AdminService) { // corrigé
    this.managerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{8,15}$/)]],
      available: [true, Validators.required]
    });
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  submitManager() {
    if (this.managerForm.valid) {
      const formValue = this.managerForm.value;

      const manager: Manager = {
        nom: formValue.name,
        email: formValue.email,
        telephone: formValue.phone,
        disponibilite: formValue.available ? 'Disponible' : 'Indisponible',
        available: formValue.available
      };

      this.adminService.addManager(manager).subscribe({
        next: (res) => {
          console.log('Manager ajouté :', res);
          alert('Manager ajouté avec succès !');
          // reset du formulaire et remettre available à true
          this.managerForm.reset({ available: true });
        },
        error: (err) => {
          console.error('Erreur:', err);
          alert('Erreur: ' + (err.error?.message || err.message || 'Erreur serveur'));
        }
      });
    } else {
      alert('Veuillez remplir tous les champs correctement.');
    }
  }
}
