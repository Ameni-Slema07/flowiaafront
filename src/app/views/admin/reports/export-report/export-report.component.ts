import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import Chart from 'chart.js/auto';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-export-report',
  standalone:true,
    imports: [CommonModule, RouterModule, NavbarComponent, SidebarComponent,FormsModule],
  
  templateUrl: './export-report.component.html',
  styleUrls: ['./export-report.component.css'],
  providers: [DatePipe] // ⬅️ Nécessaire pour le pipe date
})
export class ExportReportComponent implements OnInit {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  today: Date = new Date();

  projects: any[] = [];
  selectedProject: any = null;
  showDetail: boolean = false;

  @ViewChild('projectChart', { static: false }) projectChart!: ElementRef;
  chart: any;

  constructor(private datePipe: DatePipe) {}

  ngOnInit(): void {
    // ✅ Exemple de données (remplace par API plus tard)
    this.projects = [
      {
        projectName: 'Flowia Dashboard',
        manager: 'Ameni Slema',
        status: 'En cours',
        members: [
          {
            name: 'Ali',
            role: 'Dev',
            tasks: [
              { name: 'UI Login', assignedTo: 'Ali', priority: 'High', status: 'Completed', dueDate: '2025-09-25' },
              { name: 'Navbar Fix', assignedTo: 'Ali', priority: 'Medium', status: 'In Progress', dueDate: '2025-09-30' }
            ]
          },
          {
            name: 'Sara',
            role: 'Designer',
            tasks: [
              { name: 'UI Mockup', assignedTo: 'Sara', priority: 'High', status: 'Blocked', dueDate: '2025-09-28' }
            ]
          }
        ]
      },
      {
        projectName: 'E-commerce Platform',
        manager: 'Mohamed',
        status: 'Retard',
        members: [
          {
            name: 'Youssef',
            role: 'Architecte',
            tasks: [
              { name: 'Database Schema', assignedTo: 'Youssef', priority: 'High', status: 'Completed', dueDate: '2025-09-10' }
            ]
          }
        ]
      }
    ];
  }

  // ✅ Calcule le % d’avancement
  getProgress(project: any): number {
    const allTasks = project.members.flatMap((m: any) => m.tasks);
    if (allTasks.length === 0) return 0;
    const completed = allTasks.filter((t: any) => t.status === 'Completed').length;
    return Math.round((completed / allTasks.length) * 100);
  }

  // ✅ Voir détails projet
  viewProject(project: any): void {
    this.selectedProject = project;
    this.showDetail = true;
    this.generateChart(project);
  }

  // ✅ Fermer modal
  closeDetail(): void {
    this.showDetail = false;
    this.selectedProject = null;
    if (this.chart) {
      this.chart.destroy();
    }
  }

  // ✅ Graphique Chart.js
  generateChart(project: any): void {
    if (this.chart) {
      this.chart.destroy();
    }

    const allTasks = project.members.flatMap((m: any) => m.tasks);

    const completed = allTasks.filter((t: any) => t.status === 'Completed').length;
    const inProgress = allTasks.filter((t: any) => t.status === 'In Progress').length;
    const delayed = allTasks.filter((t: any) => t.status === 'Delayed').length;
    const blocked = allTasks.filter((t: any) => t.status === 'Blocked').length;

    this.chart = new Chart(this.projectChart.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['✅ Terminées', '⏳ En cours', '⚠️ Retard', '⛔ Bloquées'],
        datasets: [
          {
            data: [completed, inProgress, delayed, blocked],
            backgroundColor: ['#28a745', '#ffc107', '#dc3545', '#6c757d']
          }
        ]
      }
    });
  }

  // ✅ Export (simulation)
  exportReport(format: string): void {
    if (format === 'pdf') {
      alert('Export PDF généré ✅');
    } else if (format === 'excel') {
      alert('Export Excel généré 📊');
    }
  }
}
