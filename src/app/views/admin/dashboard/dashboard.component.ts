import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // pour *ngFor et *ngIf
import { RouterModule } from '@angular/router'; // pour routerLink
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true, // si tu veux qu'il soit standalone
  imports: [CommonModule, RouterModule], // <-- IMPORTANT
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit {
  menus = [
    { title: 'Dashboard', link: '/dashboard', icon: 'fas fa-tachometer-alt' },
    { title: 'Users', id: 'usersSubMenu', icon: 'fas fa-users', submenu: [
        { title: 'Liste des utilisateurs', link: '/users/list' },
        { title: 'Ajouter utilisateur', link: '/users/add' }
      ]
    },
    { title: 'Projects', id: 'projectsSubMenu', icon: 'fas fa-folder-open', submenu: [
        { title: 'Liste des projets', link: '/projects/list' },
        { title: 'Ajouter projet', link: '/projects/add' }
      ]
    },
    { title: 'Tasks', id: 'tasksSubMenu', icon: 'fas fa-tasks', submenu: [
        { title: 'Toutes les tâches', link: '/tasks/all' },
        { title: 'Ajouter tâche', link: '/tasks/add' }
      ]
    },
  ];

  cardsSummary = [
    { label: 'Total Projects', value: 24, bgClass: 'bg-gradient-primary' },
    { label: 'Total Tasks', value: 135, bgClass: 'bg-gradient-success' },
    { label: 'Total Users', value: 52, bgClass: 'bg-gradient-warning text-dark' },
    { label: 'Projects Overdue', value: 7, bgClass: 'bg-gradient-danger' },
  ];

  charts = [
    { title: 'Projects per Month', id: 'projectsChart', type: 'line', data: [12, 19, 3, 5, 2, 3] },
    { title: 'Task Evolution', id: 'tasksChart', type: 'bar', data: [5, 15, 10, 20, 8, 12] },
  ];

  tables = [
    {
      title: 'Projects Overview',
      headers: ['Project', 'Status', 'Progress'],
      rows: [
        ['Website Redesign', 'In Progress', '80%'],
        ['Mobile App', 'Completed', '100%'],
      ]
    },
    {
      title: 'Tasks Overview',
      headers: ['Task', 'Status', 'Due Date'],
      rows: [
        ['Design Mockups', 'Completed', 'Apr 20, 2024'],
        ['Content Creation', 'In Progress', 'May 10, 2024'],
      ]
    }
  ];

  ngAfterViewInit(): void {
    this.charts.forEach(chart => {
      new Chart(chart.id, {
        type: chart.type as any,
        data: {
          labels: ['Jan','Feb','Mar','Apr','May','Jun'],
          datasets: [{ label: chart.title, data: chart.data, backgroundColor: '#5c7cfa' }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    });
  }
}