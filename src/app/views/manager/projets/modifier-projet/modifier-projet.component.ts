import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


export interface Project {
  id: number;
  name: string;
  description: string;
  client: string;
  deadline: string;
    status?: string;
}

@Component({
  selector: 'app-modifier-projet',
  templateUrl: './modifier-projet.component.html',
  styleUrls: ['./modifier-projet.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ModifierProjetComponent {
  @Input() project!: Project; // projet à modifier
  @Output() closeModalEvent = new EventEmitter<void>();
  @Output() updateProjectEvent = new EventEmitter<Project>();

  showModal = true;

  
 closeModal() {
    this.showModal = false; // cache le modal
  }

 onSubmit(form: any) {
    if (form.valid) {
      // logique pour enregistrer le projet
      console.log(this.project);
      this.closeModal(); // ferme aussi le modal après submit
    }

}}
