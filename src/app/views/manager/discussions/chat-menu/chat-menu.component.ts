import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatWindowComponent } from '../chat-window/chat-window.component';

@Component({
  selector: 'app-chat-menu',
  standalone: true,
  imports: [CommonModule, ChatWindowComponent],
  templateUrl: './chat-menu.component.html',
  styleUrls: ['./chat-menu.component.css']
})
export class ChatMenuComponent {
  isOpenMenu = false;

  // Nombre de messages non lus (pour le badge)
  unreadCount = 0;

  conversations = [
    { name: 'Projet Alpha', color: '#FF6B6B', members: [1, 2, 3] },
    { name: 'Projet Beta', color: '#1E90FF', members: [2, 3] },
    { name: 'Projet Gamma', color: '#FFD93D', members: [1, 3] }
  ];

  selectedConversation: any = null;

  currentUser = { id: 1, name: 'Ameni' };

  // Toggle menu
  toggleMenu() {
    this.isOpenMenu = !this.isOpenMenu;
    if (this.isOpenMenu) {
      this.unreadCount = 0; // Réinitialise le badge quand on ouvre le chat
    }
  }

  // Ouvrir une conversation
  openConversation(conv: any) {
    this.selectedConversation = conv;
    this.isOpenMenu = false;
  }

  // Simuler un nouveau message (à appeler depuis le service ou le ChatWindow)
  incrementUnread() {
    this.unreadCount++;
  }

  // Drag & Drop
  dragOffset = { x: 0, y: 0 };
  dragging = false;

  startDrag(event: MouseEvent) {
    this.dragging = true;
    this.dragOffset.x = event.clientX - (event.target as HTMLElement).getBoundingClientRect().left;
    this.dragOffset.y = event.clientY - (event.target as HTMLElement).getBoundingClientRect().top;
  }

  drag(event: MouseEvent) {
    if (!this.dragging) return;
    const bubble = document.querySelector('.chat-bubble') as HTMLElement;
    bubble.style.left = `${event.clientX - this.dragOffset.x}px`;
    bubble.style.top = `${event.clientY - this.dragOffset.y}px`;
  }

  endDrag() {
    this.dragging = false;
  }
}
