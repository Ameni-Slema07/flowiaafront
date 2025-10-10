import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  name: string;
  deadline: Date;
  status: 'En cours' | 'Terminé';
}

@Component({
  selector: 'app-attention-projets',
  standalone: true,
  imports: [CommonModule], // pour *ngFor, *ngIf et pipes date
  templateUrl: './attention-projets.component.html',
  styleUrls: ['./attention-projets.component.css']
})
export class AttentionProjetsComponent {
  today: Date = new Date();

  projects: Project[] = [
    { name: 'Projet Alpha', deadline: new Date('2025-09-28'), status: 'En cours' },
    { name: 'Projet Beta', deadline: new Date('2025-09-20'), status: 'Terminé' },
    { name: 'Projet Gamma', deadline: new Date('2025-09-25'), status: 'En cours' },
    { name: 'Projet Delta', deadline: new Date('2025-09-26'), status: 'En cours' }
  ];

  get attentionProjects() {
    return this.projects.filter(p =>
      p.status !== 'Terminé' &&
      (p.deadline.getTime() - this.today.getTime()) / (1000 * 60 * 60 * 24) <= 3
    );
  }
}
