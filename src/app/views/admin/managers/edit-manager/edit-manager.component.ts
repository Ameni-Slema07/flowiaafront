import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService, Manager } from '../../admin.service';

@Component({
  selector: 'app-modifier-manager',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './edit-manager.component.html',
  styleUrls: ['./edit-manager.component.css']
})
export class ModifierManagerComponent implements OnInit {

  isSidebarOpen = true;
  editForm: FormGroup;
  today = new Date();
  managerId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService // ← Utilisation d'AdminService
  ) {
    this.editForm = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', Validators.required],
      disponibilite: ['', Validators.required],
      available: [true, Validators.required] // ajout du champ disponible
    });
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.managerId = +params['id'];
      this.loadManagerData(this.managerId);
    });
  }

  loadManagerData(id: number) {
    this.adminService.getAllManagers().subscribe({
      next: (managers: Manager[]) => {
        const managerData = managers.find(m => m.id === id);
        if (managerData) {
          this.editForm.patchValue(managerData);
        } else {
          alert('Manager non trouvé.');
          this.router.navigate(['/managers/liste']);
        }
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors du chargement des données.');
      }
    });
  }

  updateManager() {
    if (this.editForm.valid) {
      const updated: Manager = this.editForm.value;
      this.adminService.updateManager(this.managerId, updated).subscribe({
        next: () => {
          alert('Manager mis à jour avec succès !');
          this.router.navigate(['/managers/liste']);
        },
        error: (err: any) => alert('Erreur: ' + (err.error?.message || err.message))
      });
    } else {
      alert('Veuillez remplir tous les champs correctement.');
    }
  }
}
