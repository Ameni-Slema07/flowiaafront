import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarManagerComponent } from '../../sidebarmanager/sidebarmanager.component';
import { NavbarManagerComponent } from '../../navbarmanager/navbarmanager.component';
import { NgChartsModule } from 'ng2-charts';
import { ChartType, ChartData } from 'chart.js';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface Project {
  name: string;
  members: string[];
  completion: number;
  status: 'En cours' | 'Terminé' | 'Bloqué';
  startDate: string;
  endDate: string;
}

interface Member {
  name: string;
}

@Component({
  selector: 'app-rapport-projet',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarManagerComponent, NavbarManagerComponent, NgChartsModule],
  templateUrl: './rapport-projet.component.html',
  styleUrls: ['./rapport-projet.component.css']
})
export class RapportProjetComponent {
  isSidebarOpen = true;
  toggleSidebar() { this.isSidebarOpen = !this.isSidebarOpen; }

  members: Member[] = [
    { name: 'Ameni Slema' },
    { name: 'Ali Ben Salah' },
    { name: 'Sara Trabelsi' }
  ];

  projects: Project[] = [
    { name: 'Site E-commerce', members: ['Ameni Slema','Ali Ben Salah'], completion: 70, status: 'En cours', startDate: '2025-09-01', endDate: '2025-09-30' },
    { name: 'Application Mobile', members: ['Sara Trabelsi'], completion: 100, status: 'Terminé', startDate: '2025-08-01', endDate: '2025-08-31' },
    { name: 'Refonte Design', members: ['Ali Ben Salah'], completion: 40, status: 'Bloqué', startDate: '2025-09-05', endDate: '2025-09-25' }
  ];

  filterStartDate = '';
  filterEndDate = '';
  filterMember = '';
  filteredProjects: Project[] = [...this.projects];

  applyFilters() {
    this.filteredProjects = this.projects.filter(p => {
      const startOk = !this.filterStartDate || new Date(p.startDate) >= new Date(this.filterStartDate);
      const endOk = !this.filterEndDate || new Date(p.endDate) <= new Date(this.filterEndDate);
      const memberOk = !this.filterMember || p.members.includes(this.filterMember);
      return startOk && endOk && memberOk;
    });
    this.updateCharts();
  }

  // ===== Graphiques =====
  statusChartType: 'bar' = 'bar';
  statusChartData: ChartData<'bar'> = {
    labels: ['En cours', 'Terminé', 'Bloqué'],
    datasets: [
      { label: 'Nombre de projets', data: [0, 0, 0], backgroundColor: ['#e861cf', '#55d4bb', '#e3a12f'] }
    ]
  };
  statusChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      title: { display: true, text: 'Projets par état' }
    },
    scales: { y: { beginAtZero: true } }
  };

  memberChartType: 'line' = 'line';
  memberChartData: ChartData<'line'> = {
    labels: this.members.map(m => m.name),
    datasets: [
      { label: 'Avancement moyen (%)', data: [0, 0, 0], borderColor: '#4e73df', backgroundColor: '#4e73df' }
    ]
  };
  memberChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      title: { display: true, text: 'Avancement moyen par membre' }
    },
    scales: { y: { beginAtZero: true, max: 100 } }
  };

  updateCharts() {
    // Bar chart
    this.statusChartData.datasets[0].data = [
      this.filteredProjects.filter(p => p.status === 'En cours').length,
      this.filteredProjects.filter(p => p.status === 'Terminé').length,
      this.filteredProjects.filter(p => p.status === 'Bloqué').length
    ];

    // Line chart
    this.memberChartData.datasets[0].data = this.members.map(m => {
      const memberProjects = this.filteredProjects.filter(p => p.members.includes(m.name));
      return memberProjects.length ? memberProjects.reduce((sum, p) => sum + p.completion, 0) / memberProjects.length : 0;
    });
  }

  downloadPDF() {
    const doc = new jsPDF();
    doc.text('Rapport des projets', 10, 10);
    autoTable(doc, {
      head: [['Projet', 'Membre(s)', 'Avancement', 'État']],
      body: this.filteredProjects.map(p => [p.name, p.members.join(', '), p.completion + '%', p.status])
    });
    doc.save('rapport-projets.pdf');
  }

  constructor() {
    this.updateCharts();
  }
}
