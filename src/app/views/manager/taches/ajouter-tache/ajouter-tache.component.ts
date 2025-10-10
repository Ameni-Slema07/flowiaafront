import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Project {
  id: number;
  name: string;
}

export interface Task {
  id: number;
  name: string;
  description: string;
  assignees: string[];
  deadline: string;
  projectId: number;
}

@Component({
  selector: 'app-ajouter-tache',
  templateUrl: './ajouter-tache.component.html',
  styleUrls: ['./ajouter-tache.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AjouterTacheComponent {
  @Output() closeModalEvent = new EventEmitter<void>(); // pour informer le parent

  projects: Project[] = [
    { id: 1, name: 'Projet A' },
    { id: 2, name: 'Projet B' },
    { id: 3, name: 'Projet C' }
  ];

  members: string[] = ['Alice', 'Bob', 'Charlie', 'David'];

  newTask: Task = {
    id: 0,
    name: '',
    description: '',
    assignees: [],
    deadline: '',
    projectId: 0
  };

  showModal = true; // toujours true quand on ouvre la modale

  // Fermeture de la modale
  closeModal() {
    this.closeModalEvent.emit();
  }

  // Ajout de la tâche
  onSubmit(form: any) {
    this.newTask.id = Math.floor(Math.random() * 10000); // id temporaire
    console.log('Nouvelle tâche ajoutée :', this.newTask);
    this.closeModal();
    form.resetForm();
  }
}
