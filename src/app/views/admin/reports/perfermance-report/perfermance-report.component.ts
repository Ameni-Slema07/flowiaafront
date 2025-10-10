import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartOptions, ChartType } from 'chart.js';
import { FormsModule } from '@angular/forms';  // ← Ajouté pour ngModel
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';

@Component({
  selector: 'app-reports-dashboard',
  standalone: true,
  imports: [CommonModule,NgChartsModule,RouterModule ,NavbarComponent,SidebarComponent,FormsModule,NgChartsModule],
  templateUrl: './perfermance-report.component.html',
  styleUrls: ['./perfermance-report.component.css']
})
export class PerfermanceReportComponent {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
    today: Date = new Date();
  selectedReport: 'progress' | 'profit' | 'workload' | 'all' = 'all';

  projects = [
    { name: 'Projet Alpha', status: 'En cours', progress: 45, budget: 10000, actual: 8000 },
    { name: 'Projet Beta', status: 'Terminé', progress: 100, budget: 15000, actual: 16000 },
    { name: 'Projet Gamma', status: 'En retard', progress: 30, budget: 8000, actual: 5000 },
  ];

  team = [
    { name: 'Alice', tasks: 5, load: 70 },
    { name: 'Bob', tasks: 3, load: 50 },
    { name: 'Charlie', tasks: 7, load: 90 },
  ];

  // Graphique Avancement (Bar Chart)
  progressChartData: ChartData<'bar'> = {
    labels: this.projects.map(p => p.name),
    datasets: [
      { data: this.projects.map(p => p.progress), label: 'Progression (%)' }
    ]
  };
  progressOptions: ChartOptions = { responsive: true };
  progressType: ChartType = 'bar';

  // Graphique Rentabilité (Pie Chart)
  profitChartData: ChartData<'pie'> = {
    labels: this.projects.map(p => p.name),
    datasets: [
      { data: this.projects.map(p => p.actual), label: 'Dépenses (€)' }
    ]
  };
  profitOptions: ChartOptions = { responsive: true };
  profitType: ChartType = 'pie';

  // Graphique Charge de travail (Doughnut Chart)
  workloadChartData: ChartData<'doughnut'> = {
    labels: this.team.map(t => t.name),
    datasets: [
      { data: this.team.map(t => t.load), label: 'Charge (%)' }
    ]
  };
  workloadOptions: ChartOptions = { responsive: true };
  workloadType: ChartType = 'doughnut';
}
