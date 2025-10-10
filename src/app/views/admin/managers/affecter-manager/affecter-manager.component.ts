import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService, Manager } from '../../admin.service';
import { Project } from '../../admin.model';
@Component({
  selector: 'app-affecter-manager',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './affecter-manager.component.html',
  styleUrls: ['./affecter-manager.component.css']
})
export class AffecterManagerComponent implements OnInit {

  isSidebarOpen = true;
  affectForm: FormGroup;
  today = new Date();

  projects: Project[] = [];
  availableManagers: Manager[] = [];

  constructor(private fb: FormBuilder, private adminService: AdminService) {
    this.affectForm = this.fb.group({
      project: ['', Validators.required],
      manager: ['', Validators.required],
      date: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProjects();
    this.loadAvailableManagers();
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  loadProjects(): void {
    this.adminService.getAllProjects().subscribe({
      next: (res) => this.projects = res,
      error: (err) => console.error('Erreur lors du chargement des projets :', err)
    });
  }

  loadAvailableManagers(): void {
    this.adminService.getAvailableManagers().subscribe({
      next: (res) => this.availableManagers = res,
      error: (err) => console.error('Erreur lors du chargement des managers :', err)
    });
  }




  submitAffectation(): void {
    if (!this.affectForm.valid) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    const { manager, project, date } = this.affectForm.value;
    this.adminService.assignManager(manager, project, date).subscribe({
      next: () => {
        alert('Manager affecté avec succès !');
        this.affectForm.reset();
      },
      error: (err) => {
        console.error('Erreur lors de l’affectation :', err);
        alert('Erreur lors de l’affectation.');
      }
    });
  }
}
