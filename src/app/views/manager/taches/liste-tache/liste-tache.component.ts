import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { SidebarManagerComponent } from '../../sidebarmanager/sidebarmanager.component';
import { NavbarManagerComponent } from '../../navbarmanager/navbarmanager.component';
import { AjouterTacheComponent } from '../ajouter-tache/ajouter-tache.component';
import { ManagerService, Task } from '../../manager.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-liste-tache',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatIconModule,
    SidebarManagerComponent,
    NavbarManagerComponent,
    AjouterTacheComponent,
    HttpClientModule
  ],
  templateUrl: './liste-tache.component.html',
  styleUrls: ['./liste-tache.component.css']
})
export class ListeTacheComponent implements OnInit {

  // ---------------------------
  // 🧩 Variables principales
  // ---------------------------
  isSidebarOpen = true;
  openAddTaskModal = false;

  tasks: Task[] = [];
  filterStatus = '';
  filterPriority = '';

  showTaskModal = false;
  taskIdToDelete: number | null = null;

  showDetailModal = false;
  selectedTask: Task | null = null;

  pastelColors: Record<string, string> = {
    TODO: '#FBC4AB',
    IN_PROGRESS: '#A3CEF1',
    DONE: '#C7EFCF'
  };

  constructor(private managerService: ManagerService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  // ---------------------------
  // 🔹 Charger les tâches
  // ---------------------------
  loadTasks(): void {
    this.managerService.getAllTasks().subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des tâches', err);
      }
    });
  }

  // ---------------------------
  // 🔍 Filtrer les tâches
  // ---------------------------
  get filteredTasks(): Task[] {
    return this.tasks.filter(task =>
      (!this.filterStatus || task.status === this.filterStatus) &&
      (!this.filterPriority || task.priority === this.filterPriority)
    );
  }

  // ---------------------------
  // 🎨 Couleur selon le statut
  // ---------------------------
  getStatusColor(status: string | undefined): string {
    return this.pastelColors[status || ''] || '#ddd';
  }

  // ---------------------------
  // 🔎 Détails d'une tâche
  // ---------------------------
  openDetail(task: Task): void {
    this.selectedTask = { ...task };
    this.showDetailModal = true;
  }

  closeDetail(): void {
    this.showDetailModal = false;
    this.selectedTask = null;
  }

  // ---------------------------
  // ✏️ Éditer une tâche
  // ---------------------------
  editTask(task: Task): void {
    console.log('Édition de la tâche', task);
    // Tu pourras ajouter un modal plus tard ici
  }

  // ---------------------------
  // ❌ Supprimer une tâche
  // ---------------------------
  confirmDeleteTask(id?: number): void {
    if (!id) return;
    this.taskIdToDelete = id;
    this.showTaskModal = true;
  }

  deleteConfirmedTask(): void {
    if (this.taskIdToDelete) {
      this.managerService.deleteTask(this.taskIdToDelete).subscribe({
        next: () => {
          this.loadTasks();
          this.closeTaskModal();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression de la tâche', err);
        }
      });
    }
  }

  closeTaskModal(): void {
    this.showTaskModal = false;
    this.taskIdToDelete = null;
  }

  // ---------------------------
  // 📩 Réponse du manager
  // ---------------------------
sendResponse(): void {
  if (this.selectedTask?.id) { // vérifie que selectedTask n'est pas null et a un id
    this.managerService.updateTask(this.selectedTask.id, this.selectedTask).subscribe({
      next: () => {
        // Trouver l'index dans tasks en toute sécurité
        const index = this.selectedTask ? this.tasks.findIndex(t => t.id === this.selectedTask!.id) : -1;
        if (index !== -1 && this.selectedTask) {
          this.tasks[index] = { ...this.selectedTask };
        }

        alert(`Mise à jour effectuée pour la tâche "${this.selectedTask?.title}"`);
        this.closeDetail();
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour de la tâche', err);
      }
    });
  }


  }

  // ---------------------------
  // 🎛️ Sidebar
  // ---------------------------
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}
