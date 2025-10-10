import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarMemberComponent } from '../navbar-member/navbar-member.component';
import { SidebarMemberComponent } from '../sidebar-member/sidebar-member.component';

interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  assignee: string;
  status: string;
  priority: string;
}

@Component({
  selector: 'app-mes-taches',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarMemberComponent, SidebarMemberComponent],
  templateUrl: './mes-taches.component.html',
  styleUrls: ['./mes-taches.component.css']
})
export class MesTachesComponent {
  isSidebarOpen = true;
  memberName = 'Ameni';

  searchQuery = '';
  selectedStatus = '';
  selectedPriority = '';

  statuses = ['À faire', 'En cours', 'Terminé'];
  priorities = ['Haute', 'Moyenne', 'Basse'];

  tasks: Task[] = [
    { id: 1, title: 'Préparer rapport', description: 'Rédiger le rapport annuel', dueDate: '2025-10-05', assignee: 'Ameni', status: 'À faire', priority: 'Haute' },
    { id: 2, title: 'Réunion client', description: 'Préparer présentation', dueDate: '2025-10-07', assignee: 'Ameni', status: 'En cours', priority: 'Moyenne' },
  ];

  showModal = false;
  isEditing = false;
  currentTask: Task = this.getEmptyTask();

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  filteredTasks(): Task[] {
    return this.tasks
      .filter(t => t.assignee === this.memberName)
      .filter(t => !this.searchQuery || t.title.toLowerCase().includes(this.searchQuery.toLowerCase()))
      .filter(t => !this.selectedStatus || t.status === this.selectedStatus)
      .filter(t => !this.selectedPriority || t.priority === this.selectedPriority);
  }

  getEmptyTask(): Task {
    return { id: 0, title: '', description: '', dueDate: '', assignee: this.memberName, status: 'À faire', priority: 'Moyenne' };
  }

  openNewTaskModal() {
    this.currentTask = this.getEmptyTask();
    this.isEditing = false;
    this.showModal = true;
  }

  openEditTaskModal(task: Task) {
    this.currentTask = { ...task };
    this.isEditing = true;
    this.showModal = true;
  }

  saveTask() {
    if (!this.currentTask.title.trim()) {
      alert('Le titre est requis.');
      return;
    }

    if (this.isEditing) {
      const index = this.tasks.findIndex(t => t.id === this.currentTask.id);
      if (index > -1) this.tasks[index] = { ...this.currentTask };
    } else {
      this.currentTask.id = this.tasks.length + 1;
      this.tasks.push({ ...this.currentTask });
    }

    this.closeModal();
  }

  // ✅ Ici on redirige directement vers openEditTaskModal
  editTask(task: Task) {
    this.openEditTaskModal(task);
  }

  deleteTask(task: Task) {
    const confirmDelete = confirm(`Supprimer la tâche "${task.title}" ?`);
    if (confirmDelete) {
      this.tasks = this.tasks.filter(t => t.id !== task.id);
    }
  }

  closeModal() {
    this.showModal = false;
    this.currentTask = this.getEmptyTask();
  }

  getCssClass(value: string): string {
    return value.toLowerCase().replace(' ', '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }



  
}
