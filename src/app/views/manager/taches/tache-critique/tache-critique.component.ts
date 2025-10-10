import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartType, ChartOptions } from 'chart.js';
import { SidebarManagerComponent } from '../../sidebarmanager/sidebarmanager.component';
import { NavbarManagerComponent } from '../../navbarmanager/navbarmanager.component';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface Task {
  name: string;
  project: string;
  member: string;
  priority: 'Haute' | 'Moyenne' | 'Basse';
  dueDate: Date;
  status: 'En retard' | 'En cours' | 'Terminé';
}

@Component({
  selector: 'app-tache-retard',
  templateUrl: './tache-critique.component.html',
  styleUrls: ['./tache-critique.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatSelectModule,
    MatIconModule,
    NgChartsModule,
    SidebarManagerComponent,
    NavbarManagerComponent
  ]
})
export class TacheCritiqueComponent {

  isSidebarOpen = true;
  toggleSidebar() { this.isSidebarOpen = !this.isSidebarOpen; }

  tasks: Task[] = [
    { name: 'UI Design', project: 'Projet A', member: 'Alice', priority: 'Haute', dueDate: new Date('2025-09-20'), status: 'En retard' },
    { name: 'API Backend', project: 'Projet B', member: 'Bob', priority: 'Moyenne', dueDate: new Date('2025-09-22'), status: 'En retard' },
    { name: 'Tests Unitaires', project: 'Projet A', member: 'Charlie', priority: 'Haute', dueDate: new Date('2025-09-18'), status: 'En retard' },
    { name: 'Documentation', project: 'Projet C', member: 'Alice', priority: 'Basse', dueDate: new Date('2025-09-25'), status: 'En retard' }
  ];

  displayedColumns: string[] = ['name', 'project', 'member', 'priority', 'dueDate', 'status'];

  // Filtres
  selectedProject: string = '';
  selectedMember: string = '';
  selectedPriority: string = '';

  get filteredTasks() {
    return this.tasks.filter(task =>
      (this.selectedProject ? task.project === this.selectedProject : true) &&
      (this.selectedMember ? task.member === this.selectedMember : true) &&
      (this.selectedPriority ? task.priority === this.selectedPriority : true)
    );
  }

  // Listes uniques pour les filtres
  projects: string[] = Array.from(new Set(this.tasks.map(t => t.project)));
  members: string[] = Array.from(new Set(this.tasks.map(t => t.member)));

// Graphique : répartition par priorité
pieChartData: ChartData<'doughnut', number[], string> = {
  labels: ['Haute', 'Moyenne', 'Basse'],
  datasets: [
    {
      data: [
        this.tasks.filter(t => t.priority === 'Haute').length,
        this.tasks.filter(t => t.priority === 'Moyenne').length,
        this.tasks.filter(t => t.priority === 'Basse').length
      ],
      backgroundColor: [
        '#e861cf', // correspond à Haute
        '#55d4bb', // correspond à Moyenne
        '#e3a12f'  // correspond à Basse
      ]
    }
  ]
};
  pieChartType: ChartType = 'doughnut';
  pieChartOptions: ChartOptions = { responsive: true };

  // Graphique : tâches par membre
  barChartData: ChartData<'bar', number[], string> = {
    labels: this.members,
    datasets: [
      {
        label: 'Tâches en retard',
        data: this.members.map(member => this.tasks.filter(t => t.member === member).length),
        backgroundColor: '#93eadeff'
      }
    ]
  };
  barChartType: ChartType = 'bar';
  barChartOptions: ChartOptions = { responsive: true };

  // Méthode PDF
  downloadPDF() {
    const doc = new jsPDF();
    doc.text('Rapport des tâches en retard', 10, 10);
    autoTable(doc, {
      head: [['Nom', 'Projet', 'Membre', 'Priorité', 'Deadline', 'Statut']],
      body: this.filteredTasks.map(task => [
        task.name,
        task.project,
        task.member,
        task.priority,
        task.dueDate.toLocaleDateString(),
        task.status
      ])
    });
    doc.save('rapport-taches-en-retard.pdf');
  }
}
