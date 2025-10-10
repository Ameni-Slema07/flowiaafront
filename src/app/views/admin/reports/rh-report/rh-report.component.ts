import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';

@Component({
  selector: 'app-hr-report',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    NgChartsModule,
    NavbarComponent,
    SidebarComponent
  ],
  templateUrl: './rh-report.component.html',
  styleUrls: ['./rh-report.component.css']
})
export class HrReportComponent implements OnInit {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  today: Date = new Date();

  // Filtre pour la disponibilité
  availabilityFilter: 'all' | 'available' | 'unavailable' = 'all';

  // -----------------------------
  // Données pour le rapport de productivité
  // -----------------------------
  productivityChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Alice', 'Karim', 'Sophie', 'Mohamed'],
    datasets: [
      {
        label: 'Temps estimé (h)',
        data: [40, 35, 50, 30],
        backgroundColor: '#42a5f5'
      },
      {
        label: 'Temps réel (h)',
        data: [45, 30, 55, 25],
        backgroundColor: '#66bb6a'
      },
      {
        label: 'Tâches accomplies',
        data: [12, 9, 15, 7],
        backgroundColor: '#ffca28'
      }
    ]
  };

  productivityChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: { size: 12 }
        }
      },
      title: {
        display: true,
        text: 'Productivité des utilisateurs'
      }
    },
    scales: {
      x: {
        grid: { display: false }
      },
      y: {
        beginAtZero: true,
        ticks: { stepSize: 10 }
      }
    }
  };

  // -----------------------------
  // Données pour la disponibilité de l'équipe
  // -----------------------------
 

  teamAvailability = [
  { name: 'Alice Dupont', available: true,  conges: '2 jours', joursFeries: '1 jour', comment: 'Bonne performance' },
  { name: 'Karim Ben Ali', available: false, conges: '5 jours', joursFeries: '0', comment: 'En formation' },
  { name: 'Sophie Martin', available: true,  conges: '0', joursFeries: '2 jours', comment: 'Excellente productivité' },
  { name: 'Mohamed Salah', available: false, conges: '3 jours', joursFeries: '1 jour', comment: 'Malade' }
];


  constructor() {}

  ngOnInit(): void {}

  // Méthode pour filtrer l'équipe selon la disponibilité
  getFilteredTeam() {
    return this.teamAvailability.filter(member => {
      if (this.availabilityFilter === 'all') return true;
      if (this.availabilityFilter === 'available') return member.available;
      if (this.availabilityFilter === 'unavailable') return !member.available;
      return true;
    });
  }
}
