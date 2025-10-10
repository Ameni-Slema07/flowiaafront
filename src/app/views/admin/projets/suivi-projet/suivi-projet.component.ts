import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService } from '../../admin.service';
import { Project } from '../../admin.model'; // 🔹 importer Project correctement

@Component({
  selector: 'app-suivi-projets',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    NavbarComponent,
    SidebarComponent,
    DatePipe
  ],
  providers: [AdminService],
  templateUrl: './suivi-projet.component.html',
  styleUrls: ['./suivi-projet.component.css']
})
export class SuiviProjetsComponent implements OnInit {
  searchText: string = '';
  isSidebarOpen = true;
  selectedStatus: string = '';

  projects: Project[] = []; // 🔹 utiliser Project ici

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  loadProjects() {
    this.adminService.getAllProjects().subscribe({
      next: (res: Project[]) => { // 🔹 typer correctement
        this.projects = res;
      },
      error: (err: any) => {
        console.error('Erreur lors du chargement des projets :', err);
      }
    });
  }

  get filteredProjects() {
    return this.projects.filter(p =>
      p.nom.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedStatus === '' || p.statut === this.selectedStatus)
    );
  }
}
