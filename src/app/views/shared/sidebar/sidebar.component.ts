import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-sidebar',
   standalone: true,
    imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  userName: string = 'Admin';
  userRole: string = 'Admin';

  isUsersSubMenuOpen = false;
  isProjectsSubMenuOpen = false;
  isManagersSubMenuOpen = false;
  isReportsSubMenuOpen = false;
  isSettingsSubMenuOpen = false;

  constructor(private router: Router) {}

  toggleUsersSubMenu() { this.isUsersSubMenuOpen = !this.isUsersSubMenuOpen; }
  toggleProjectsSubMenu() { this.isProjectsSubMenuOpen = !this.isProjectsSubMenuOpen; }
  toggleManagersSubMenu() { this.isManagersSubMenuOpen = !this.isManagersSubMenuOpen; }
  toggleReportsSubMenu() { this.isReportsSubMenuOpen = !this.isReportsSubMenuOpen; }
  toggleSettingsSubMenu() { this.isSettingsSubMenuOpen = !this.isSettingsSubMenuOpen; }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
