import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService } from '../../admin.service';
import { Project } from '../../admin.model';

@Component({
  selector: 'app-projet-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent, SidebarComponent],
  providers: [AdminService], // 🔹 Ajouté pour résoudre l’injection
  templateUrl: './projet-list.component.html',
  styleUrls: ['./projet-list.component.css']
})
export class ProjetListComponent implements OnInit {
  isSidebarOpen = true;
  today: Date = new Date();
  projects: Project[] = [];

  constructor(private adminService: AdminService) {}

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.adminService.getAllProjects().subscribe({
      next: (data: Project[]) => {
        this.projects = data || [];
      },
      error: (err) => {
        console.error('Erreur lors du chargement des projets', err);
        this.projects = [];
      }
    });
  }

  deleteProject(id?: number): void {
    if (id == null) return;

    this.adminService.deleteProject(id).subscribe({
      next: () => {
        this.projects = this.projects.filter(p => p.id !== id);
      },
      error: (err) => console.error('Erreur lors de la suppression du projet', err)
    });
  }
}
