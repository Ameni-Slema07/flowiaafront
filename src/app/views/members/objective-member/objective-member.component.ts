import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarMemberComponent } from '../sidebar-member/sidebar-member.component';
import { NavbarMemberComponent } from '../navbar-member/navbar-member.component';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  title: string;
  completed?: boolean;
}

interface Objective {
  id: number;
  title: string;
  description: string;
  progress: number;
  tasks?: Task[];
}

@Component({
  selector: 'app-objective-member',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarMemberComponent, NavbarMemberComponent],
  templateUrl: './objective-member.component.html',
  styleUrls: ['./objective-member.component.css']
})
export class ObjectiveMemberComponent implements OnInit {

  isSidebarOpen = true;
  objectives: Objective[] = [];
  selectedObjective: Objective | null = null;

  notificationMessage: string | null = null;

  ngOnInit(): void {
    this.loadObjectives();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  // Charger mock
  loadObjectives() {
    this.objectives = [
      {
        id: 1,
        title: 'Satisfaction client',
        description: 'Optimiser le support et réduire tickets',
        progress: 45,
        tasks: [
          { id: 1, title: 'Créer FAQ', completed: false },
          { id: 2, title: 'Répondre tickets', completed: false }
        ]
      },
      {
        id: 2,
        title: 'Performance site',
        description: 'Réduire temps de chargement',
        progress: 30,
        tasks: [
          { id: 3, title: 'Compresser images', completed: false },
          { id: 4, title: 'Optimiser scripts', completed: false }
        ]
      }
    ];
  }

  openDetailModal(obj: Objective) {
    this.selectedObjective = obj;
  }

  closeDetailModal() {
    this.selectedObjective = null;
  }

  toggleTaskCompletion(task: Task) {
    task.completed = !task.completed;
    this.updateObjectiveProgress();
  }

  updateObjectiveProgress() {
    if (this.selectedObjective && this.selectedObjective.tasks?.length) {
      const tasks = this.selectedObjective.tasks;
      const completed = tasks.filter(t => t.completed).length;
      this.selectedObjective.progress = Math.round((completed / tasks.length) * 100);
      this.showNotification(`Objectif "${this.selectedObjective.title}" atteint : ${this.selectedObjective.progress}%`);
    }
  }

  showNotification(message: string) {
    this.notificationMessage = message;
    setTimeout(() => {
      this.notificationMessage = null;
    }, 3000);
  }
}
