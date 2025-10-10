// src/app/views/admin/admin.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, Project, Task, Comment } from './admin.model';

// --------------------- Manager ---------------------
export interface Manager {
  id?: number;
  nom: string;
  email: string;
  telephone: string;
  disponibilite: string; // "Disponible", "Occupé", "En congé"
  available: boolean;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private baseUrl = 'http://localhost:8081/api'; // URL backend

  constructor(private http: HttpClient) {}

  // ------------------ Managers ------------------

  // 🔹 Tous les managers
  getAllManagers(): Observable<Manager[]> {
    return this.http.get<Manager[]>(this.baseUrl);
  }

  // 🔹 Managers disponibles uniquement
  getAvailableManagers(): Observable<Manager[]> {
    return this.http.get<Manager[]>(`${this.baseUrl}/managers/available`);
  }

  // 🔹 Affecter un manager à un projet

  assignManager(managerId: number, projectId: number, date?: string): Observable<any> {
  const payload = { managerId, projectId, date };
  return this.http.post(`${this.baseUrl}/projects/assign-manager`, payload);
}


  addManager(manager: Manager): Observable<Manager> {
    return this.http.post<Manager>(`${this.baseUrl}/managers`, manager);
  }

  updateManager(id: number, manager: Manager): Observable<Manager> {
    return this.http.put<Manager>(`${this.baseUrl}/managers/${id}`, manager);
  }

  deleteManager(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/managers/${id}`);
  }

  // ------------------ Users ------------------
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/users`);
  }

  addUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/users`, user);
  }

  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/v1/users/${id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/users/${id}`);
  }

  // ------------------ Projects ------------------
  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.baseUrl}/projets`);
  }

  addProject(project: Project): Observable<Project> {
    return this.http.post<Project>(`${this.baseUrl}/projets`, project);
  }

  updateProject(id: number, project: Project): Observable<Project> {
    return this.http.put<Project>(`${this.baseUrl}/projets/${id}`, project);
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/projets/${id}`);
  }

  // ------------------ Tasks ------------------
  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/tasks`);
  }

  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(`${this.baseUrl}/tasks`, task);
  }

  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/tasks/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/tasks/${id}`);
  }



  
  // ------------------ Comments ------------------
  getAllComments(): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.baseUrl}/comments`);
  }

  addComment(comment: Comment): Observable<Comment> {
    return this.http.post<Comment>(`${this.baseUrl}/comments`, comment);
  }

  updateComment(id: number, comment: Comment): Observable<Comment> {
    return this.http.put<Comment>(`${this.baseUrl}/comments/${id}`, comment);
  }

  deleteComment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/comments/${id}`);
  }
}
