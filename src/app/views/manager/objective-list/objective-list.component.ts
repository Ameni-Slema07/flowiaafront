import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { SidebarManagerComponent } from '../sidebarmanager/sidebarmanager.component';
import { NavbarManagerComponent } from '../navbarmanager/navbarmanager.component';
import { FormsModule } from '@angular/forms';

interface KeyResult {
  id: number;
  title: string;
  targetValue: number;
  currentValue: number;
  progress: number;
}

interface Task {
  id: number;
  title: string;
  completed?: boolean;
}

interface Project {
  id: number;
  title: string;
}

interface Objective {
  id: number;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  progress: number;
  keyResults?: KeyResult[];
  projects?: Project[];
  tasks?: Task[];
}

@Component({
  selector: 'app-objective-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, SidebarManagerComponent, NavbarManagerComponent],
  templateUrl: './objective-list.component.html',
  styleUrls: ['./objective-list.component.css']
})
export class ObjectiveListComponent implements OnInit {

  isSidebarOpen = true;

  objectives: Objective[] = [];
  selectedObjective: Objective | null = null;
  showAddModal = false;
  objectiveForm!: FormGroup;

  // ✅ Variable notification
  notificationMessage: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadObjectives();
    this.initForm();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  // Charger mock
  loadObjectives(): void {
    this.objectives = [
      {
        id: 1,
        title: 'Satisfaction client',
        description: 'Optimiser le support et réduire tickets',
        startDate: new Date(),
        endDate: new Date(),
        progress: 45,
        keyResults: [
          { id: 1, title: 'FAQ interactive', targetValue: 100, currentValue: 45, progress: 45 }
        ],
        projects: [{ id: 1, title: 'Refonte support' }],
        tasks: [{ id: 1, title: 'Créer FAQ', completed: false }]
      },
      {
        id: 2,
        title: 'Performance site',
        description: 'Réduire temps de chargement',
        startDate: new Date(),
        endDate: new Date(),
        progress: 30,
        keyResults: [
          { id: 2, title: 'Optimisation images', targetValue: 100, currentValue: 30, progress: 30 }
        ],
        projects: [{ id: 2, title: 'Optimisation front-end' }],
        tasks: [{ id: 2, title: 'Compresser images', completed: false }]
      }
    ];
  }

  // Formulaire
  initForm() {
    this.objectiveForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      keyResults: this.fb.array([])
    });
  }

  get keyResults(): FormArray {
    return this.objectiveForm.get('keyResults') as FormArray;
  }

  addKeyResult() {
    const krGroup = this.fb.group({
      title: ['', Validators.required],
      targetValue: [100, [Validators.required, Validators.min(0)]],
      currentValue: [0, [Validators.required, Validators.min(0)]],
      progress: [0]
    });
    this.keyResults.push(krGroup);
  }

  removeKeyResult(index: number) {
    this.keyResults.removeAt(index);
  }

  // Détails
  openDetailModal(obj: Objective) {
    this.selectedObjective = obj;
  }

  closeDetailModal() {
    this.selectedObjective = null;
  }

  // Ajouter
  openAddModal() {
    this.showAddModal = true;
    this.initForm();
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  submitObjective() {
    if (this.objectiveForm.valid) {
      const newObj: Objective = {
        id: this.objectives.length + 1,
        ...this.objectiveForm.value,
        progress: 0,
        tasks: [],
        projects: []
      };
      this.objectives.push(newObj);
      this.closeAddModal();
    }
  }

  // Mise à jour d’un KR
  updateKeyResult(kr: KeyResult, event: Event) {
    const input = event.target as HTMLInputElement;
    kr.currentValue = Number(input.value);
    kr.progress = Math.round((kr.currentValue / kr.targetValue) * 100);
    this.updateObjectiveProgress();
  }

  // Mise à jour d’une tâche
  toggleTaskCompletion(task: Task) {
    task.completed = !task.completed;
    this.updateObjectiveProgress();
  }

  // Calcul global + notification
  updateObjectiveProgress() {
    if (this.selectedObjective) {
      const krs = this.selectedObjective.keyResults ?? [];
      const tasks = this.selectedObjective.tasks ?? [];

      let progressKR = 0;
      if (krs.length > 0) {
        progressKR = krs.reduce((sum, kr) => sum + kr.progress, 0) / krs.length;
      }

      let progressTasks = 0;
      if (tasks.length > 0) {
        const completed = tasks.filter(t => t.completed).length;
        progressTasks = (completed / tasks.length) * 100;
      }

      // Moyenne globale (KR + tâches)
      this.selectedObjective.progress = Math.round((progressKR + progressTasks) / 2);

      // ✅ Afficher notification
      this.showNotification(`Objectif "${this.selectedObjective.title}" atteint : ${this.selectedObjective.progress}%`);
    }
  }

  // ✅ Fonction pour afficher une notification temporaire
  showNotification(message: string) {
    this.notificationMessage = message;
    setTimeout(() => {
      this.notificationMessage = null;
    }, 3000); // disparaît après 3s
  }
}
