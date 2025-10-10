
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// ----------------------
// 🧩 Interfaces
// ----------------------

export interface Member {
  id?: number;
  name: string;
  email: string;
  role: string;
  status?: string;
  team?: string;
}
export interface Task {
  id?: number;
  title: string;
  description: string;
  status?: string;
  priority?: string;
  assignedUser?: string;
  dateDebut?: string;
  dateFin?: string;
  comment?: string;
  managerResponse?: string;
}

export interface Project {
  id?: number;
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  status?: string;
}



export interface Conversation {
  id?: number;
  title?: string;
  participants?: Member[];
}

export interface Message {
  id?: number;
  conversationId: number;
  senderId: number;
  text: string;
  type?: string;
  fileUrl?: string;
  createdAt?: string;
}

// ----------------------
// 💼 Service principal
// ----------------------

@Injectable({
  providedIn: 'root'
})
export class ManagerService {

  private apiUrl = 'http://localhost:8084/api';

  constructor(private http: HttpClient) {}

  // ======================================================
  // 👥 MEMBERS
  // ======================================================

getAllMembers(): Observable<Member[]> {
  return this.http.get<Member[]>(`${this.apiUrl}/members`);
}

  getMemberById(id: number): Observable<Member> {
    return this.http.get<Member>(`${this.apiUrl}/members/${id}`);
  }

  addMember(member: Member): Observable<Member> {
    return this.http.post<Member>(`${this.apiUrl}/members`, member);
  }

  updateMember(id: number, member: Member): Observable<Member> {
    return this.http.put<Member>(`${this.apiUrl}/members/${id}`, member);
  }

  deleteMember(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/members/${id}`);
  }

  getMembersByRole(role: string): Observable<Member[]> {
    return this.http.get<Member[]>(`${this.apiUrl}/members/role/${role}`);
  }

  // ======================================================
  // 📦 PROJECTS
  // ======================================================

  getAllProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/projects`);
  }

  getProjectById(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/projects/${id}`);
  }

  addProject(project: Project): Observable<Project> {
    return this.http.post<Project>(`${this.apiUrl}/projects`, project);
  }

  updateProject(id: number, project: Project): Observable<Project> {
    return this.http.put<Project>(`${this.apiUrl}/projects/${id}`, project);
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/projects/${id}`);
  }

  // ======================================================
  // ✅ TASKS
  // ======================================================

  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/tasks`);
  }

  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/tasks/${id}`);
  }

  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(`${this.apiUrl}/tasks`, task);
  }

  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/tasks/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/tasks/${id}`);
  }

  getMembersByRoleForTask(role: string): Observable<Member[]> {
    return this.http.get<Member[]>(`${this.apiUrl}/tasks/members/role/${role}`);
  }

  // ======================================================
  // 💬 CONVERSATIONS
  // ======================================================

  getAllConversations(): Observable<Conversation[]> {
    return this.http.get<Conversation[]>(`${this.apiUrl}/conversations`);
  }

  getConversationById(id: number): Observable<Conversation> {
    return this.http.get<Conversation>(`${this.apiUrl}/conversations/${id}`);
  }

  // ======================================================
  // ✉️ MESSAGES
  // ======================================================

  getMessagesByConversation(conversationId: number): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiUrl}/messages/${conversationId}`);
  }

  sendMessage(conversationId: number, senderId: number, text: string, type?: string, fileUrl?: string): Observable<Message> {
    const params: any = { conversationId, senderId, text };
    if (type) params.type = type;
    if (fileUrl) params.fileUrl = fileUrl;

    return this.http.post<Message>(`${this.apiUrl}/messages/send`, null, { params });
  }

  // ======================================================
  // 📊 REPORTS
  // ======================================================

  getReportMembers(): Observable<Member[]> {
    return this.http.get<Member[]>(`${this.apiUrl}/reports/members`);
  }

  getReportProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/reports/projects`);
  }

  getProjectsByMember(memberId: number): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/reports/projects/member/${memberId}`);
  }
}
