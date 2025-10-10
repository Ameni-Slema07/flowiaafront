import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { AdminService } from '../../admin.service';
import { User } from '../../admin.model';

@Component({
  selector: 'app-liste-user',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent, SidebarComponent],
  providers: [AdminService], // 🔹 Ajouter ici
  templateUrl: './liste-user.component.html',
  styleUrls: ['./liste-user.component.css']
})
export class ListeUserComponent implements OnInit {
  isSidebarOpen = true;
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  today = new Date();
  searchTerm: string = '';

  activeEditId: number | undefined;
  activeDeleteId: number | undefined;

  userList: User[] = [];

  showDeleteModal = false;
  userToDelete: User | undefined;

  constructor(private adminService: AdminService) {} // injection maintenant OK

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.adminService.getAllUsers().subscribe({
      next: (users: User[]) => this.userList = users,
      error: (err: any) => console.error('Erreur lors du chargement des utilisateurs', err)
    });
  }

  editUser(id?: number): void {
    this.activeEditId = id;
    this.activeDeleteId = undefined;
    console.log('Éditer utilisateur', id);
  }

  openDeleteModal(user: User) {
    this.userToDelete = user;
    this.showDeleteModal = true;
    this.activeDeleteId = user.id;
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.userToDelete = undefined;
    this.activeDeleteId = undefined;
  }

  removeFromProject() {
    if (this.userToDelete) {
      console.log('Removed from project:', this.userToDelete);
      alert(`${this.userToDelete.name} removed from project.`);
      this.closeDeleteModal();
    }
  }

  deleteFromPlatform() {
    if (this.userToDelete && this.userToDelete.id !== undefined) {
      this.adminService.deleteUser(this.userToDelete.id).subscribe({
        next: () => {
          this.userList = this.userList.filter(u => u.id !== this.userToDelete?.id);
          alert(`${this.userToDelete?.name} deleted permanently from platform.`);
          this.closeDeleteModal();
        },
        error: (err: any) => console.error('Erreur suppression utilisateur', err)
      });
    }
  }

  get filteredUsers(): User[] {
    if (!this.searchTerm) return this.userList;
    return this.userList.filter(user =>
      (user.name?.toLowerCase().includes(this.searchTerm.toLowerCase()) ?? false) ||
      (user.username?.toLowerCase().includes(this.searchTerm.toLowerCase()) ?? false) ||
      (user.email?.toLowerCase().includes(this.searchTerm.toLowerCase()) ?? false) ||
      (user.role?.toLowerCase().includes(this.searchTerm.toLowerCase()) ?? false) ||
      (user.status?.toLowerCase().includes(this.searchTerm.toLowerCase()) ?? false)
    );
  }
}
