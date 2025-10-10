import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { SidebarMemberComponent } from '../sidebar-member/sidebar-member.component';
import { NavbarMemberComponent } from '../navbar-member/navbar-member.component';

interface Message {
  sender: 'me' | 'other';
  text: string;
  timestamp: Date;
}

interface Conversation {
  name: string;
  type: 'member' | 'manager' | 'project';
  project?: string; // pour les groupes par projet
  messages: Message[];
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatInputModule, MatIconModule,SidebarMemberComponent,NavbarMemberComponent],
  templateUrl: './discussions.component.html',
  styleUrls: ['./discussions.component.css']
})
export class DiscussionsComponent {

   isSidebarOpen = true;
     toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  memberName = 'Ameni';
  categories = ['Membres', 'Managers', 'Projets'];
  selectedCategory: string = 'Membres';

  conversations: Conversation[] = [
    { name: 'Alice', type: 'member', messages: [{sender: 'other', text:'Salut !', timestamp: new Date()}] },
    { name: 'Bob', type: 'member', messages: [{sender: 'other', text:'Hello', timestamp: new Date()}] },
    { name: 'Manager John', type: 'manager', messages: [{sender: 'other', text:'Bonjour !', timestamp: new Date()}] },
    { name: 'Projet X', type: 'project', project: 'Projet X', messages: [{sender: 'other', text:'Mise à jour du projet', timestamp: new Date()}] }
  ];

  filteredConversations: Conversation[] = [];

  currentChat!: Conversation;
  newMessage: string = '';

  constructor() {
    this.filterConversations();
    this.currentChat = this.filteredConversations[0];
  }

  filterConversations() {
    if (this.selectedCategory === 'Membres') {
      this.filteredConversations = this.conversations.filter(c => c.type === 'member');
    } else if (this.selectedCategory === 'Managers') {
      this.filteredConversations = this.conversations.filter(c => c.type === 'manager');
    } else {
      this.filteredConversations = this.conversations.filter(c => c.type === 'project');
    }
    if(this.filteredConversations.length) this.currentChat = this.filteredConversations[0];
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filterConversations();
  }

  selectConversation(convo: Conversation) {
    this.currentChat = convo;
  }

  sendMessage() {
    if(this.newMessage.trim() === '') return;
    this.currentChat.messages.push({ sender: 'me', text: this.newMessage, timestamp: new Date() });
    this.newMessage = '';
    setTimeout(() => this.autoReply(), 1000); // simulation réponse automatique
  }

  autoReply() {
    this.currentChat.messages.push({ sender: 'other', text: 'Réponse automatique...', timestamp: new Date() });
  }
}
