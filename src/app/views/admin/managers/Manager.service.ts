import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Manager {
  id?: number;
  nom: string;
  email: string;
  telephone: string;
  disponibilite: string;
  available: boolean;
}

export interface Project {
  id: number;
  nom: string;
  description?: string;
}


@Injectable({ providedIn: 'root' })
export class ManagerService {
  private apiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}


  // 🔹 Tous les managers
  getAllManagers(): Observable<Manager[]> {
    return this.http.get<Manager[]>(`${this.apiUrl}/managers`);
  }

  // 🔹 Managers disponibles
  getAvailableManagers(): Observable<Manager[]> {
    return this.http.get<Manager[]>(`${this.apiUrl}/managers/available`);
  }

  // 🔹 Ajouter un manager
  addManager(manager: Manager): Observable<Manager> {
    return this.http.post<Manager>(`${this.apiUrl}/managers`, manager);
  }

  // 🔹 Modifier un manager
  updateManager(id: number, manager: Manager): Observable<Manager> {
    return this.http.put<Manager>(`${this.apiUrl}/managers/${id}`, manager);
  }

  // 🔹 Supprimer un manager
  deleteManager(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/managers/${id}`);
  }

  // 🔹 Tous les projets
  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/projets`);
  }

  // 🔹 Affecter un manager à un projet
  assignManager(managerId: number, projectId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/managers/assign/${managerId}/${projectId}`, {});
  }
}
