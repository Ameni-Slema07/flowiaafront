import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  ReactiveFormsModule } from '@angular/forms';

import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-modifier-projet',
    standalone: true,
    imports: [CommonModule,RouterModule, ReactiveFormsModule,FormsModule, NavbarComponent, SidebarComponent],
  templateUrl: './edit-projet.component.html',
  styleUrls: ['./edit-projet.component.css']
})
export class EditProjetComponent implements OnInit {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  today = new Date();
  editProjectForm!: FormGroup;
  projectId!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.projectId = this.route.snapshot.paramMap.get('id')!;

    // Simuler la récupération des données du projet via service
    const projectData = {
      nom: 'Projet Test',
      description: 'Description du projet',
      statut: 'En cours',
      client: 'Client A',
      chefProjet: 'John Doe',
      dateDebut: '2025-09-01',
      dateFin: '2025-12-31'
    };

    this.editProjectForm = this.fb.group({
      nom: [projectData.nom, Validators.required],
      description: [projectData.description],
      statut: [projectData.statut],
      client: [projectData.client],
      chefProjet: [projectData.chefProjet],
      dateDebut: [projectData.dateDebut],
      dateFin: [projectData.dateFin]
    });
  }

  updateProject() {
    if (this.editProjectForm.valid) {
      console.log('Projet mis à jour:', this.editProjectForm.value);
      // Ici tu peux appeler ton service pour mettre à jour le projet
      this.router.navigate(['/projets']);
    }
  }
}
