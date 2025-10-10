import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule, Color, ScaleType } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-gantt-manager',
  standalone: true,
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './gantt-manager.component.html',
  styleUrls: ['./gantt-manager.component.css']
})
export class GanttManagerComponent {
  // Dimensions du chart
  view: [number, number] = [900, 400];

  // Palette personnalisée
  scheme: Color = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#42A5F5', '#66BB6A', '#FFA726', '#AB47BC', '#26C6DA']
  };

  // Type de filtre
  filterType: 'week' | 'month' | 'year' = 'week';

  // Données complètes
  allData = [
    {
      name: 'Projet A',
      series: [
        { name: 'Semaine 1', value: 20 },
        { name: 'Semaine 2', value: 40 },
        { name: 'Semaine 3', value: 60 },
        { name: 'Semaine 4', value: 80 }
      ]
    },
    {
      name: 'Projet B',
      series: [
        { name: 'Semaine 1', value: 10 },
        { name: 'Semaine 2', value: 30 },
        { name: 'Semaine 3', value: 50 },
        { name: 'Semaine 4', value: 90 }
      ]
    }
  ];

  // Données filtrées affichées
  data = [...this.allData];

  // Filtrer les données selon le type choisi
  filterData(type: 'week' | 'month' | 'year') {
    this.filterType = type;

    if (type === 'week') {
      this.data = this.allData.map(proj => ({
        name: proj.name,
        series: proj.series.filter(s => s.name.includes('Semaine'))
      }));
    } else if (type === 'month') {
      this.data = this.allData.map(proj => ({
        name: proj.name,
        series: proj.series.filter(s => s.name.includes('Mois'))
      }));
    } else if (type === 'year') {
      this.data = this.allData.map(proj => ({
        name: proj.name,
        series: proj.series.filter(s => s.name.includes('Année'))
      }));
    }
  }
}
