import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-projets-assignes',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent,RouterModule, SidebarComponent],
  templateUrl: './projet-assign.component.html',
  styleUrls: ['./projet-assign.component.css']
})
export class ProjetsAssignesComponent {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  today = new Date();
  searchText = '';
  selectedStatus = '';

  assignments = [
    { projet: 'E-commerce Platform', manager: 'Alice Dupont', status: 'En cours', progress: 60, deadline: new Date(2025, 9, 30) },
    { projet: 'CRM System', manager: 'Bob Martin', status: 'Terminé', progress: 100, deadline: new Date(2025, 6, 15) },
    { projet: 'Data Analytics', manager: 'Charlie Ben', status: 'En attente', progress: 0, deadline: new Date(2025, 11, 20) }
  ];

  // Déclaration de la variable manquante
  selectedProject: any = null;

  get filteredAssignments() {
    return this.assignments.filter(a =>
      (a.projet.toLowerCase().includes(this.searchText.toLowerCase()) ||
       a.manager.toLowerCase().includes(this.searchText.toLowerCase())) &&
      (this.selectedStatus === '' || a.status === this.selectedStatus)
    );
  }

  viewDetails(item: any) {
    this.selectedProject = item;
    const modal = document.getElementById('projectModal');
    if (modal) {
      const bootstrapModal = new (window as any).bootstrap.Modal(modal);
      bootstrapModal.show();
    }
  }
}
