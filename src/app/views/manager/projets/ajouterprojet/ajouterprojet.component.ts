import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Project {
  id: number;
  name: string;
  description: string;
  client: string;
  deadline: string;
}

@Component({
  selector: 'app-ajouter-projet',
  templateUrl: './ajouterprojet.component.html',
  styleUrls: ['./ajouterprojet.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AjouterProjetComponent {
  @Output() closeModalEvent = new EventEmitter<void>();

  // Nouveau projet avec les champs simplifiés
  newProject: Project = {
    id: 0,
    name: '',
    description: '',
    client: '',
    deadline: ''
  };

  showModal = true;

  // Fermer le modal
  closeModal() {
    this.closeModalEvent.emit();
  }

  // Soumettre le projet
  onSubmit(form: any) {
    this.newProject.id = Math.floor(Math.random() * 10000); // id temporaire
    console.log('Nouveau projet ajouté :', this.newProject);
    this.closeModal();
    form.resetForm();
  }
}
