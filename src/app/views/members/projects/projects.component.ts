import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarMemberComponent } from '../navbar-member/navbar-member.component';
import { SidebarMemberComponent } from '../sidebar-member/sidebar-member.component';

interface Project {
  id: number;
  name: string;
  description: string;
  dueDate: string;
  status: string;
  progress: number; // en %
}

@Component({
  selector: 'app-projects-member',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarMemberComponent, SidebarMemberComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsMemberComponent {
  isSidebarOpen = true;
  memberName = 'Ameni';

  searchQuery = '';
  selectedStatus = '';

  statuses = ['En attente', 'En cours', 'Terminé'];

  projects: Project[] = [
    { id: 1, name: 'Projet Flowia', description: 'Créer la plateforme de gestion', dueDate: '2025-11-15', status: 'En cours', progress: 45 },
    { id: 2, name: 'Migration Base', description: 'Migrer la base de données', dueDate: '2025-10-20', status: 'En attente', progress: 0 },
    { id: 3, name: 'Audit Sécurité', description: 'Vérification complète des systèmes', dueDate: '2025-10-30', status: 'Terminé', progress: 100 },
  ];

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
 


  filteredProjects(): Project[] {
    return this.projects
      .filter(p => !this.searchQuery || p.name.toLowerCase().includes(this.searchQuery.toLowerCase()))
      .filter(p => !this.selectedStatus || p.status === this.selectedStatus);
  }

  getCssClass(value: string): string {
    return value.toLowerCase().replace(' ', '-');
  }
}
