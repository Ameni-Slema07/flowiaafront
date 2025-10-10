import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Le décorateur Injectable rend ce service disponible pour l'injection
@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private baseUrl = 'http://localhost:8084/api/conversations'; // adapte le port à ton backend manager

  constructor(private http: HttpClient) {}

  // 🔹 Obtenir toutes les conversations
  getConversations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}`);
  }

  // 🔹 Obtenir les messages d'une conversation spécifique
  getMessages(conversationId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${conversationId}/messages`);
  }

  // 🔹 Envoyer un message dans une conversation
  sendMessage(conversationId: number, message: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/${conversationId}/messages`, message);
  }

  // 🔹 Créer une nouvelle conversation (si besoin)
  createConversation(conversation: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}`, conversation);
  }
}
