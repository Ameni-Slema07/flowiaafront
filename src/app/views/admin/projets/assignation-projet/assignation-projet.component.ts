import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AdminService, Manager } from '../../admin.service';
import { Project } from '../../admin.model';

@Component({
  selector: 'app-assign-projet',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, FormsModule, NavbarComponent, SidebarComponent],
  templateUrl: './assignation-projet.component.html',
  styleUrls: ['./assignation-projet.component.css'],
})
export class AssignationProjetComponent implements OnInit {
  isSidebarOpen = true;
  assignForm: FormGroup;
  today = new Date();

  // Listes dynamiques depuis le backend
  projects: Project[] = [];
  availableManagers: Manager[] = [];

  constructor(private fb: FormBuilder, private adminService: AdminService) {
    this.assignForm = this.fb.group({
      project: ['', Validators.required],
      manager: ['', Validators.required],
      deadline: ['', Validators.required],
    });
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  ngOnInit(): void {
    this.loadProjects();
    this.loadManagers();
  }

  // Charger projets
  loadProjects(): void {
    this.adminService.getAllProjects().subscribe({
      next: (data: Project[]) => {
        this.projects = data;
      },
      error: (err: any) => {
        console.error('Erreur lors du chargement des projets', err);
        alert('Impossible de charger les projets.');
      }
    });
  }

  // Charger uniquement les managers disponibles
loadManagers(): void {
  this.adminService.getAvailableManagers().subscribe({
    next: (managers: Manager[]) => {
      console.log('Managers disponibles :', managers); // debug
      this.availableManagers = managers;
    },
    error: (err: any) => {
      console.error('Erreur lors du chargement des managers', err);
      alert('Impossible de charger les managers.');
    }
  });
}

  // Soumettre l'assignation
  submitAssignment(): void {
    if (this.assignForm.valid) {
      const assignment = this.assignForm.value;
      console.log('Assignation envoyée :', assignment);
      alert('Projet assigné avec succès !');

      // TODO : appeler un endpoint backend pour enregistrer l'assignation
      // this.adminService.assignManager(assignment.manager, assignment.project).subscribe(...);

      this.assignForm.reset();
    } else {
      alert('Veuillez remplir tous les champs.');
    }
  }
}
