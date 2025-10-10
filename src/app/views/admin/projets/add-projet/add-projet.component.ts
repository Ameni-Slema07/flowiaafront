import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService } from '../../admin.service';
import { Project } from '../../admin.model';

@Component({
  selector: 'app-add-projet',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, SidebarComponent, RouterModule],
  providers: [AdminService], // 🔹 Ajouté pour résoudre l’injection
  templateUrl: './add-projet.component.html',
  styleUrls: ['./add-projet.component.css']
})
export class AddProjectComponent {
  // Sidebar
  isSidebarOpen = true;
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  today = new Date();

  // Nouveau projet
  project: Project = {
    nom: '',
    description: '',
    statut: '',
    client: '',
    chefProjet: '',
    dateDebut: '',
    dateFin: ''
  };

  constructor(private adminService: AdminService, private router: Router) {}

  saveProject() {
    if (!this.project.nom || !this.project.statut || !this.project.client) {
      alert('Veuillez remplir au moins le nom, le statut et le client du projet.');
      return;
    }

    this.adminService.addProject(this.project).subscribe({
      next: (savedProject) => {
        alert(`Projet "${savedProject.nom}" ajouté avec succès !`);
        this.router.navigate(['/admin/projects']);
      },
      error: (err) => {
        console.error('Erreur lors de l’ajout du projet', err);
        alert('Erreur : impossible d’ajouter le projet.');
      }
    });
  }
}
