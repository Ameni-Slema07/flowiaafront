import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar-manager',
  standalone: true,
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './navbarmanager.component.html',
  styleUrls: ['./navbarmanager.component.css']
})
export class NavbarManagerComponent {
  @Input() title: string = ''; // Pour recevoir un titre depuis le parent
  @Output() menuToggle = new EventEmitter<void>(); // Pour envoyer l’événement
  @Input() isSidebarOpen: boolean = true;

  isProfileMenuOpen: boolean = false;
  openModal: boolean = false;

  constructor(private router: Router) {}

  // ---------- Sidebar ----------
  toggleSidebar() {
    this.menuToggle.emit(); // Le parent gère la sidebar
  }

  // ---------- Profile Menu ----------
  toggleProfileMenu() {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
  }

  goToProfile() {
    this.router.navigate(['/profile']); // Navigue vers la page profil
    this.isProfileMenuOpen = false;
  }

  goToSettings() {
    this.router.navigate(['/settings']); // Navigue vers la page paramètres
    this.isProfileMenuOpen = false;
  }

  logout() {
    console.log('Déconnexion');
    this.isProfileMenuOpen = false;
    // Appel à ton service Auth pour déconnexion
  }

  // ---------- Modals ----------
  openAttentionModal() {
    this.openModal = true;
  }

  closeAttentionModal() {
    this.openModal = false;
  }
}
