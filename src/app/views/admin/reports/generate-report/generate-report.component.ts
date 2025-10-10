import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart } from 'chart.js/auto';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-generate-report',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, SidebarComponent,FormsModule],
  templateUrl: './generate-report.component.html',
  styleUrls: ['./generate-report.component.css']
})
export class GenerateReportComponent {
   // Toggle sidebar
  isSidebarOpen = true; // par défaut le sidebar est ouvert

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  today: Date = new Date();

  reportType: string = 'projects';
  reportFormat: string = 'pdf';
  startDate!: string;
  endDate!: string;

  showPreview: boolean = false;

  previewData: any[] = [];

  @ViewChild('reportChart') reportChart!: ElementRef<HTMLCanvasElement>;
  chart!: Chart;

  generatePreview() {
    // Exemple de données factices
    if (this.reportType === 'projects') {
      this.previewData = [
        { Nom: 'Projet A', Progression: '70%', Manager: 'Alice' },
        { Nom: 'Projet B', Progression: '50%', Manager: 'Bob' }
      ];
    } else {
      this.previewData = [
        { Nom: 'Alice', Projets: 3, Performance: 'Bonne' },
        { Nom: 'Bob', Projets: 2, Performance: 'Moyenne' }
      ];
    }

    this.showPreview = true;
    setTimeout(() => this.renderChart(), 100);
  }

  renderChart() {
    if (this.chart) this.chart.destroy();

    const labels = this.previewData.map(d => d.Nom);
    const data = this.previewData.map(d =>
      this.reportType === 'projects'
        ? parseInt(d.Progression)
        : d.Projets
    );

    this.chart = new Chart(this.reportChart.nativeElement, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: this.reportType === 'projects' ? 'Progression (%)' : 'Projets',
          data,
          backgroundColor: '#d85befff'
        }]
      },
      options: { responsive: true }
    });
  }

  exportReport() {
    if (this.reportFormat === 'pdf') {
      alert('📄 Export en PDF...');
      // TODO: jsPDF ici
    } else {
      alert('📊 Export en Excel...');
      // TODO: SheetJS ici
    }
  }
}
