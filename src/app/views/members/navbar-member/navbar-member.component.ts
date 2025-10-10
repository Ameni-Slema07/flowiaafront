import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-navbar-member',
  standalone: true,           // ✅ Déclaré standalone
  imports: [CommonModule, RouterModule],    // Modules nécessaires pour le template
  templateUrl: './navbar-member.component.html',
  styleUrls: ['./navbar-member.component.css']
})
export class NavbarMemberComponent {
   @Input() isSidebarOpen: boolean = true; 
  @Input() memberName: string = 'Membre';
  @Output() toggleSidebarEvent = new EventEmitter<void>();

  toggleSidebar() {
    this.toggleSidebarEvent.emit();
  }
}
