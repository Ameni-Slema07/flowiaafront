import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';
import { NavbarManagerComponent } from '../navbarmanager/navbarmanager.component';
import { SidebarManagerComponent } from '../sidebarmanager/sidebarmanager.component';
;

@Component({
  selector: 'app-account-settings',
  standalone: true,
  imports: [CommonModule, SidebarManagerComponent,NavbarManagerComponent,RouterModule,FormsModule],
  templateUrl: './settings-s.component.html',
  styleUrls: ['./settings-s.component.css']
})
export class SettingsSComponent {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  today: Date = new Date();
  user = {
    fullName: 'Ameni Slema',
    email: 'ameni@example.com',
    phone: '+216 12345678',
    avatar: ''
  };

  password = {
    current: '',
    new: '',
    confirm: ''
  };

  sessions = [
    { device: 'Chrome - Windows', lastActive: '2025-09-21 08:00' },
    { device: 'Firefox - MacOS', lastActive: '2025-09-20 21:00' }
  ];

  updateProfile() {
    alert('Informations personnelles mises à jour !');
  }

  changePassword() {
    if (this.password.new !== this.password.confirm) {
      alert('Les mots de passe ne correspondent pas !');
      return;
    }
    alert('Mot de passe changé avec succès !');
  }

  onAvatarChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => this.user.avatar = e.target.result;
      reader.readAsDataURL(file);
    }
  }

  logoutSession(session: any) {
    this.sessions = this.sessions.filter(s => s !== session);
    alert(`Session ${session.device} déconnectée.`);
  }
}
