// src/app/views/admin/managers/all-manager/all-manager.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { ManagerService } from '../Manager.service';
import { Manager } from '../manager.model';
import { HttpClientModule } from '@angular/common/http'; // ← nécessaire pour HttpClient

@Component({
  selector: 'app-liste-manager',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule, NavbarComponent, SidebarComponent], // ← ajoute HttpClientModule
  templateUrl: './all-manager.component.html',
  styleUrls: ['./all-manager.component.css']
})
export class ListeManagerComponent {

  isSidebarOpen = true;
  today = new Date();
  searchText = '';
  selectedDisponibilite = '';
  managers: Manager[] = [];

  constructor(private router: Router, private managerService: ManagerService) {}

  ngOnInit() {
    this.managerService.getAllManagers().subscribe({
      next: (data: Manager[]) => this.managers = data,
      error: (err: any) => console.error(err)
    });
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  get filteredManagers() {
    return this.managers.filter(m =>
      (m.nom.toLowerCase().includes(this.searchText.toLowerCase()) ||
       m.email.toLowerCase().includes(this.searchText.toLowerCase())) &&
      (this.selectedDisponibilite === '' || m.disponibilite === this.selectedDisponibilite)
    );
  }

  editManager(id: number) {
    this.router.navigate(['/manager/edit'], { queryParams: { id } });
  }
}
