import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { SidebarManagerComponent } from '../../sidebarmanager/sidebarmanager.component';
import { NavbarManagerComponent } from '../../navbarmanager/navbarmanager.component';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import autoTable from 'jspdf-autotable';

interface HeatmapRow {
  day: string;
  [memberName: string]: number | string; // permet accès dynamique
}

@Component({
  selector: 'app-rapport-member',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule,SidebarManagerComponent,NavbarManagerComponent],
  templateUrl: './rapport-member.component.html',
  styleUrls: ['./rapport-member.component.css']
})
export class RapportMemberComponent {

  isSidebarOpen = true;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }


  members = [
    { name: 'Alice', role: 'Développeur', email: 'alice@example.com', tasksTotal: 12, tasksDone: 8, tasksInProgress: 3, tasksLate: 1,
      avgTimePerTask: 5.2, totalTimeSpent: 62, avgDelay: 0.5, deadlineCompliance: 92,
      projects: ['Site e-commerce', 'App mobile'], comments: 15, criticalTasksDone: 3 },
    { name: 'Bob', role: 'Designer', email: 'bob@example.com', tasksTotal: 10, tasksDone: 7, tasksInProgress: 2, tasksLate: 1,
      avgTimePerTask: 4.8, totalTimeSpent: 48, avgDelay: 0.7, deadlineCompliance: 85,
      projects: ['Site e-commerce'], comments: 10, criticalTasksDone: 1 },
    { name: 'Charlie', role: 'Chef de projet', email: 'charlie@example.com', tasksTotal: 8, tasksDone: 6, tasksInProgress: 2, tasksLate: 0,
      avgTimePerTask: 6, totalTimeSpent: 48, avgDelay: 0, deadlineCompliance: 100,
      projects: ['Site e-commerce', 'App mobile', 'Dashboard admin'], comments: 20, criticalTasksDone: 5 },
  ];

    filteredProjects: any[] = [];

  // Timeline chart
  timelineData: ChartConfiguration<'line'>['data'] = {
    labels: ['01','02','03','04','05','06','07','08','09','10','11','12','13','14'],
    datasets: [
      { label: 'Alice', data: [1,2,0,3,1,0,2,1,0,1,2,1,0,1], borderColor: '#A3E4D7', backgroundColor: '#A3E4D7', fill: false, tension: 0.3 },
      { label: 'Bob', data: [0,1,1,0,2,1,1,0,1,0,1,1,0,1], borderColor: '#F9E79F', backgroundColor: '#F9E79F', fill: false, tension: 0.3 },
      { label: 'Charlie', data: [0,1,2,1,1,1,0,1,2,0,1,1,1,0], borderColor: '#F5B7B1', backgroundColor: '#F5B7B1', fill: false, tension: 0.3 }
    ]
  };
  timelineOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { position: 'top' } },
    scales: {
      x: { title: { display: true, text: 'Jour du mois' }},
      y: { title: { display: true, text: 'Tâches terminées' }}
    }
  };

  // Heatmap data
  heatmapData: HeatmapRow[] = [
    { day: 'Lun', Alice: 2, Bob: 1, Charlie: 0 },
    { day: 'Mar', Alice: 3, Bob: 0, Charlie: 1 },
    { day: 'Mer', Alice: 1, Bob: 2, Charlie: 2 },
    { day: 'Jeu', Alice: 2, Bob: 1, Charlie: 1 },
    { day: 'Ven', Alice: 4, Bob: 3, Charlie: 1 },
    { day: 'Sam', Alice: 0, Bob: 0, Charlie: 0 },
    { day: 'Dim', Alice: 1, Bob: 1, Charlie: 0 },
  ];

  // ✅ Correction : convertir la valeur en nombre ici
  getHeatColor(value: string | number): string {
    const num = Number(value); // conversion en nombre
    if (num === 0) return '#FDFEFE';
    if (num === 1) return '#D6EAF8';
    if (num === 2) return '#A9DFBF';
    if (num === 3) return '#F9E79F';
    return '#F5B7B1'; // ≥4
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


  }


