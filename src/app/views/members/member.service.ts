import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

// 🧩 Interfaces types
export interface Projet {
  id: number;
  titre: string;
  description: string;
  statut: string;
  dateDebut: string;
  dateFin: string;
}

export interface Task {
  id: number;
  titre: string;
  description: string;
  statut: string;
  dateDebut: string;
  dateFin: string;
  projetId: number;
}

export interface Commentaire {
  id: number;
  contenu: string;
  auteur: any;
  task: Task;
  createdAt: string;
}

export interface Document {
  id: number;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
  member: any;
}

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private baseUrl = 'http://localhost:8085/api/member'; // 🔗 ton backend membre

  constructor(private http: HttpClient) {}

  // 🔹 1. Récupérer tous les projets du membre
  getProjectsByMember(memberId: number): Observable<Projet[]> {
    return this.http.get<Projet[]>(`${this.baseUrl}/${memberId}/projects`);
  }

  // 🔹 2. Récupérer toutes les tâches du membre
  getTasksByMember(memberId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/${memberId}/tasks`);
  }

  // 🔹 3. Mettre à jour le statut d’une tâche
  updateTaskStatus(taskId: number, statut: string): Observable<Task> {
    const params = new HttpParams().set('statut', statut);
    return this.http.put<Task>(`${this.baseUrl}/tasks/${taskId}/status`, {}, { params });
  }

  // 🔹 4. Ajouter un commentaire à une tâche
  addComment(taskId: number, memberId: number, content: string): Observable<Commentaire> {
    const params = new HttpParams()
      .set('memberId', memberId.toString())
      .set('content', content);

    // ⚠️ Correspond exactement au backend : @RequestParam Long memberId, @RequestParam String content
    return this.http.post<Commentaire>(`${this.baseUrl}/tasks/${taskId}/comments`, null, { params });
  }

  // 🔹 5. Upload d’un document
  uploadDocument(memberId: number, file: File): Observable<Document> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<Document>(`${this.baseUrl}/${memberId}/documents/upload`, formData);
  }

  // 🔹 6. Télécharger un document
  downloadDocument(documentId: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/documents/${documentId}/download`, {
      responseType: 'blob'
    });
  }

  // 🔹 7. Supprimer un document
  deleteDocument(documentId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/documents/${documentId}`);
  }

  // 🔹 8. Récupérer tous les documents d’un membre
  getDocumentsByMember(memberId: number): Observable<Document[]> {
    return this.http.get<Document[]>(`${this.baseUrl}/${memberId}/documents`);
  }
}
