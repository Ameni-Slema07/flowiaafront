import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SidebarManagerComponent } from '../../sidebarmanager/sidebarmanager.component';
import { NavbarManagerComponent } from '../../navbarmanager/navbarmanager.component';
import { AjouterProjetComponent } from '../ajouterprojet/ajouterprojet.component';
import { ModifierProjetComponent } from '../modifier-projet/modifier-projet.component';

export interface Project {
  id: number;
  name: string;
   description: string;
  status: 'Actif' | 'Terminé' | 'En retard';
  deadline: string;
  teamMembers: number;
  client: string;
}

@Component({
  selector: 'app-list-projets',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SidebarManagerComponent,
    NavbarManagerComponent,
    RouterModule,
    AjouterProjetComponent,
    ModifierProjetComponent
  ],
  templateUrl: './list-projets.component.html',
  styleUrls: ['./list-projets.component.css']
})
export class ListProjetsComponent {
  // Sidebar
  isSidebarOpen = true;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

// Exemple de projets avec description
projects: Project[] = [
  { id: 1, name: 'Projet A', description: 'Description du projet A', status: 'Actif', deadline: '2025-10-30', teamMembers: 5, client: 'Client X' },
  { id: 2, name: 'Projet B', description: 'Description du projet B', status: 'Terminé', deadline: '2025-09-20', teamMembers: 3, client: 'Client Y' },
  { id: 3, name: 'Projet C', description: 'Description du projet C', status: 'En retard', deadline: '2025-09-25', teamMembers: 4, client: 'Client Z' },
  { id: 4, name: 'Projet D', description: 'Description du projet D', status: 'Actif', deadline: '2025-11-05', teamMembers: 2, client: 'Client W' },
];
  // Filtres
  filterStatus: string = '';
  filterTeam: number | null = null;

  get filteredProjects() {
    return this.projects.filter(p =>
      (!this.filterStatus || p.status === this.filterStatus) &&
      (!this.filterTeam || p.teamMembers === this.filterTeam)
    );
  }

  // Couleurs statuts
  pastelColors = {
    'Actif': '#A3CEF1',
    'Terminé': '#C7EFCF',
    'En retard': '#FBC4AB'
  };

  getStatusColor(status: string) {
    return this.pastelColors[status as keyof typeof this.pastelColors] || '#ddd';
  }

  // Ajouter Projet
  showAddProjectModal = false;

  // Suppression projet
  showModal = false;
  projectIdToDelete: number | null = null;

  confirmDelete(projectId: number) {
    this.projectIdToDelete = projectId;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.projectIdToDelete = null;
  }

  deleteConfirmed() {
    if (this.projectIdToDelete !== null) {
      this.projects = this.projects.filter(p => p.id !== this.projectIdToDelete);
      this.closeModal();
    }
  }

  // Modifier Projet
  showEditModal = false;
  selectedProject: Project | null = null;

openEditModal(project: Project) {
  this.selectedProject = { ...project }; 
  this.showEditModal = true;
}

  closeEditModal() {
    this.showEditModal = false;
    this.selectedProject = null;
  }

  refreshProjects() {
    // ici tu peux recharger la liste depuis ton backend
    this.closeEditModal();
  }

  // Sauvegarder les changements d'édition
  onUpdateProject() {
    if (!this.selectedProject) return;
    const index = this.projects.findIndex(p => p.id === this.selectedProject!.id);
    if (index !== -1) {
      this.projects[index] = { ...this.selectedProject };
    }
    this.closeEditModal();
  }
}
