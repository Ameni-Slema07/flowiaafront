import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';

import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-task-report',
  standalone: true,
  imports: [CommonModule,NavbarComponent,SidebarComponent, RouterModule,FormsModule, NgChartsModule],
  templateUrl: './task-report.component.html',
  styleUrls: ['./task-report.component.css']
})
export class TaskReportComponent {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
 today: Date = new Date();
  selectedReport: 'tasks' | 'time' | 'all' = 'all';

  // === Liste des tâches ===
  tasks = [
    { title: 'Design maquette UI', status: 'À faire', priority: 'Haute', due: '2025-09-25' },
    { title: 'Développement API', status: 'En cours', priority: 'Moyenne', due: '2025-09-28' },
    { title: 'Tests unitaires', status: 'Terminé', priority: 'Basse', due: '2025-09-15' },
    { title: 'Documentation projet', status: 'À faire', priority: 'Moyenne', due: '2025-09-30' },
  ];

  // === Temps passé par membre ===
  teamTime = [
    { name: 'Alice', hours: 35 },
    { name: 'Bob', hours: 20 },
    { name: 'Charlie', hours: 45 },
    { name: 'Diana', hours: 28 },
  ];

  // === Graphique Temps passé ===
  timeChartData: ChartData<'bar'> = {
    labels: this.teamTime.map(t => t.name),
    datasets: [
      { data: this.teamTime.map(t => t.hours), label: 'Heures travaillées', backgroundColor: '#3b82f6' }
    ]
  };

  timeChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'bottom' }
    }
  };
}
