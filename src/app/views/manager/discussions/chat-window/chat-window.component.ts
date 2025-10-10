import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent {

  @Input() currentUser: any = { id: 0, name: 'Moi' };
  @Input() conversation: any;
  @Output() closeWindow = new EventEmitter<void>();

  users = [
    { id: 1, name: 'Ameni', avatar: 'https://i.pravatar.cc/40?img=1' },
    { id: 2, name: 'Kevin', avatar: 'https://i.pravatar.cc/40?img=2' },
    { id: 3, name: 'Sofia', avatar: 'https://i.pravatar.cc/40?img=3' }
  ];

  members = [
    { id: 1, name: 'Ameni', email: 'ameni@example.com', avatar: 'https://i.pravatar.cc/40?img=1', tasks: ['Créer le dashboard', 'Envoyer rapport'] },
    { id: 2, name: 'John', email: 'john@example.com', avatar: 'https://i.pravatar.cc/40?img=2', tasks: ['Développer l’API', 'Tester le module'] },
    { id: 3, name: 'Sara', email: 'sara@example.com', avatar: 'https://i.pravatar.cc/40?img=3', tasks: ['UI Design', 'Rédiger documentation'] }
  ];

  messages: any[] = [
    { id: 1, senderId: 2, text: 'Salut !', reactions: [], showActions: false },
    { id: 2, senderId: 1, text: 'Bonjour, ça va ?', reactions: [], showActions: false }
  ];

  newMessage: string = '';
  selectedMember: any = null;

  // ===== Audio =====
  isRecording = false;
  mediaRecorder: any;
  audioChunks: any[] = [];

  async toggleVoiceRecording() {
    if (this.isRecording) {
      this.stopRecording();
    } else {
      await this.startRecording();
    }
  }

  async startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event: any) => {
        this.audioChunks.push(event.data);
      };

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);

        this.messages.push({
          id: Date.now(),
          senderId: this.currentUser.id,
          text: '',
          audioUrl: audioUrl,
          reactions: [],
          showActions: false
        });
      };

      this.mediaRecorder.start();
      this.isRecording = true;
    } catch (err) {
      console.error('Impossible d’accéder au microphone.', err);
      alert('Impossible d’accéder au microphone. Veuillez vérifier les permissions du navigateur.');
    }
  }

  stopRecording() {
    if (this.mediaRecorder) {
      this.mediaRecorder.stop();
      this.isRecording = false;
    }
  }

  // ===== Messages =====
  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.messages.push({
      id: Date.now(),
      senderId: this.currentUser.id,
      text: this.newMessage,
      reactions: [],
      showActions: false
    });

    this.newMessage = '';
  }

  toggleActions(msg: any) {
    this.messages.forEach(m => { if (m !== msg) m.showActions = false; });
    msg.showActions = !msg.showActions;
  }

  addReaction(msg: any, reaction: string) {
    msg.reactions.push(reaction);
    msg.showActions = false;
  }

  getAvatar(userId: number) {
    const member = this.members.find(m => m.id === userId);
    return member ? member.avatar : 'assets/avatars/default.png';
  }

  showProfile(userId: number) {
    this.selectedMember = this.members.find(m => m.id === userId);
  }

  closeChat() {
    this.closeWindow.emit();
  }

  // ===== Fichiers et images =====
  sendImage(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.messages.push({
          id: Date.now(),
          senderId: this.currentUser.id,
          text: '',
          type: 'image',
          url: reader.result,
          reactions: [],
          showActions: false
        });
      };
      reader.readAsDataURL(file);
    }
  }

  sendFile(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.messages.push({
        id: Date.now(),
        senderId: this.currentUser.id,
        text: file.name,
        type: 'file',
        file: file,
        reactions: [],
        showActions: false
      });
    }
  }
}
