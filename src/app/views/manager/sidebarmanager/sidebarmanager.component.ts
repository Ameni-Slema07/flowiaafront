// sidebarmanager.component.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ChatMenuComponent } from '../discussions/chat-menu/chat-menu.component';

@Component({
  selector: 'app-sidebar-manager',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule,ChatMenuComponent],
  templateUrl: './sidebarmanager.component.html',
  styleUrls: ['./sidebarmanager.component.css']
})
export class SidebarManagerComponent {
currentMenu: string = '';
showDiscussions() { this.currentMenu = 'discussions'; }

  @Output() clickAttention = new EventEmitter<void>();

  isProjectSubMenuOpen = false;
  isTachesSubMenuOpen = false;
  isMemberSubMenuOpen = false;
  isRapportSubMenuOpen = false;
    isSettingsSubMenuOpen = false;


  toggleProjectSubMenu() { this.isProjectSubMenuOpen = !this.isProjectSubMenuOpen; }
  toggleTachesSubMenu() { this.isTachesSubMenuOpen = !this.isTachesSubMenuOpen; }
  toggleMemberSubMenu() { this.isMemberSubMenuOpen = !this.isMemberSubMenuOpen; }
  toggleRapportSubMenu() { this.isRapportSubMenuOpen = !this.isRapportSubMenuOpen; }
  toggleSettingsSubMenu() { this.isSettingsSubMenuOpen = !this.isSettingsSubMenuOpen; }

  openProjetAttention() { this.clickAttention.emit(); }
      


  currentUser = { id: 1, name: 'Ameni' }; // Exemple, tu peux le récupérer du service d'authentification
isChatOpen = true;

closeChat() {
  this.isChatOpen = false;
}

}