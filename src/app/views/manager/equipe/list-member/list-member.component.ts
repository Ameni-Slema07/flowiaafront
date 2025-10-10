import { Component, OnInit } from '@angular/core';
import { ManagerService, Member } from '../../manager.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarManagerComponent } from '../../navbarmanager/navbarmanager.component';
import { SidebarManagerComponent } from '../../sidebarmanager/sidebarmanager.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-list-member',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HttpClientModule,
    NavbarManagerComponent,
    SidebarManagerComponent
  ],
  templateUrl: './list-member.component.html',
  styleUrls: ['./list-member.component.css']
})
export class ListMembresComponent implements OnInit {

  isSidebarOpen = true;
  members: Member[] = [];
  filterRole = '';
  filterStatus = '';
  showEditModal = false;
  showDeleteModal = false;
  selectedMember: Member | null = null;
  memberToDeleteId: number | null = null;

  constructor(private managerService: ManagerService) {}

  ngOnInit(): void {
    this.loadMembers();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  loadMembers() {
    this.managerService.getAllMembers().subscribe({
      next: (data: Member[]) => {
        this.members = data;
        this.applyFilters();
      },
      error: (err) => console.error('Erreur chargement membres :', err)
    });
  }

  applyFilters() {
    this.members = this.members.filter(m =>
      (!this.filterRole || m.role === this.filterRole) &&
      (!this.filterStatus || m.status === this.filterStatus)
    );
  }

  openEditModal(member: Member) {
    this.selectedMember = member ? { ...member } : { id: 0, name: '', email: '', role: 'Membre', team: '', status: 'Actif' };
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
    this.selectedMember = null;
  }

  addMember() {
    if (!this.selectedMember) return;
    this.managerService.addMember(this.selectedMember).subscribe({
      next: () => this.loadMembers(),
      error: (err) => console.error(err)
    });
    this.closeEditModal();
  }

  updateMember() {
    if (!this.selectedMember || !this.selectedMember.id) return;
    this.managerService.updateMember(this.selectedMember.id, this.selectedMember).subscribe({
      next: () => this.loadMembers(),
      error: (err) => console.error(err)
    });
    this.closeEditModal();
  }

  confirmDelete(id: number) {
    this.memberToDeleteId = id;
    this.showDeleteModal = true;
  }

  deleteConfirmed() {
    if (this.memberToDeleteId !== null) {
      this.managerService.deleteMember(this.memberToDeleteId).subscribe({
        next: () => this.loadMembers(),
        error: (err) => console.error(err)
      });
      this.closeDeleteModal();
    }
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.memberToDeleteId = null;
  }
}
