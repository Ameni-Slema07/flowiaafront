import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarMemberComponent } from '../sidebar-member/sidebar-member.component';
import { NavbarMemberComponent } from '../navbar-member/navbar-member.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-member-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarMemberComponent, NavbarMemberComponent, FormsModule],
  templateUrl: './profile-member.component.html',
  styleUrls: ['./profile-member.component.css']
})
export class MemberProfileComponent {

  member = {
    name: 'Ameni Slema',
    role: 'Développeuse Web',
    email: 'ameni.slema@example.com',
    phone: '+216 99 123 456',
    location: 'Tunis, Tunisie',
    bio: 'Étudiante en mastère développement web intelligent. Passionnée par Angular, Spring Boot et l’IA.',
    avatar: 'assets/img/member-avatar.png',
    skills: ['Angular', 'Spring Boot', 'Python', 'Power BI']
  };

  isSidebarOpen = true;
  memberName = 'Ameni';

  // ===== Modals =====
  isEditModalOpen = false;
  isChangePasswordOpen = false;

  passwordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  // ===== Sidebar =====
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  // ===== Modal Profil =====
  openEditProfile() {
    this.isEditModalOpen = true;
  }

  closeEditProfile() {
    this.isEditModalOpen = false;
  }

  saveProfile() {
    // ici tu peux envoyer les données au backend
    this.closeEditProfile();
  }

  // ===== Modal Mot de Passe =====
  openChangePassword() {
    this.isChangePasswordOpen = true;
  }

  closeChangePassword() {
    this.isChangePasswordOpen = false;
    this.passwordData = { currentPassword: '', newPassword: '', confirmPassword: '' };
  }

  savePassword() {
    if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }
    alert("Mot de passe changé avec succès !");
    this.closeChangePassword();
  }
}
