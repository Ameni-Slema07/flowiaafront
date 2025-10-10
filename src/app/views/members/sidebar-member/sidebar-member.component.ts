import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar-member',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar-member.component.html',
  styleUrls: ['./sidebar-member.component.css']
})
export class SidebarMemberComponent {
  @Input() isOpen: boolean = true;

  // Ajouter la route à chaque menu
  menuItems = [
    { name: 'Dashboard', icon: '🏠', route: '/dashboard-member' },
    { name: 'Mes tâches', icon: '📋', route: '/mes-taches' },
    { name: 'Projets', icon: '📁', route: '/projets' },
    { name: 'Calendrier', icon: '📅', route: '/calendrier' },
    { name: 'Discussions', icon: '💬', route: '/discussions' },
     { name: 'objectives', icon: '🎯', route: '/objectives-member' },
    { name: 'Documents', icon: '📄', route: '/documents' },
    { name: 'Profil', icon: '👤', route: '/member-profile' },
  ];
}
