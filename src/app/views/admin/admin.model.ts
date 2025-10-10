// src/app/views/admin/admin.model.ts

// --------------------- Manager ---------------------
export interface Manager {
  id?: number;
  nom: string;
  email: string;
  telephone: string;
  disponibilite: string; // "Disponible", "Occupé", "En congé"
  available: boolean;
  createdAt?: string; // iso date string
}

// --------------------- User ---------------------
export interface User {
  id?: number;
  name: string;
  username: string;
  email: string;
  role: string;
  department?: string;
  status?: string;
  available?: boolean;
  tasksCompleted?: number;
  hoursWorked?: number;
}

// --------------------- Project ---------------------
export interface Project {
  id?: number;
  nom: string;
  description?: string;
  statut?: string;
  client?: string;
  chefProjet?: string;
  dateDebut?: string; // iso date string
  dateFin?: string;   // iso date string
  tasks?: Task[];
  members?: User[];
   avancement?: number;
}

// --------------------- Task ---------------------
export interface Task {
  id?: number;
  title: string;
  description?: string;
  status?: string; // équivalent de Statut enum
  projet?: Project;
  assignedUserId?: number;
  dateDebut?: string; // iso date string
  dateFin?: string;   // iso date string
  priority?: string;
}

// --------------------- Comment ---------------------
export interface Comment {
  id?: number;
  contenu: string;
  date?: string; // iso date string
  auteur?: User;
  task?: Task;
}
