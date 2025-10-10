import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import 'dhtmlx-gantt';

declare let gantt: any;

interface GanttTask {
  id: number;
  text: string;
  start_date: string;
  duration: number;
  progress: number;
  parent?: number;
}

@Component({
  selector: 'app-member-gantt',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ganttmember.component.html',
  styleUrls: ['./ganttmember.component.css']
})
export class GanttmemberComponent implements AfterViewInit {

  tasks: GanttTask[] = [
    { id: 1, text: "Tâche 1", start_date: "2025-10-03", duration: 3, progress: 0.6 },
    { id: 2, text: "Tâche 2", start_date: "2025-10-04", duration: 5, progress: 0.8 },
    { id: 3, text: "Tâche 3", start_date: "2025-10-06", duration: 2, progress: 0.4 }
  ];

  currentScale: 'day' | 'week' | 'month' = 'day';

  ngAfterViewInit(): void {
    this.initGantt();
  }

  private initGantt(): void {
    gantt.config.columns = [
      { name: "text", label: "Tâche", width: "*", tree: true },
      { name: "start_date", label: "Début", align: "center" },
      { name: "duration", label: "Durée", align: "center" },
      { 
        name: "progress", 
        label: "Progression", 
        align: "center", 
        template: (task: GanttTask) => `${Math.round(task.progress*100)}%`
      }
    ];

    this.setScale(this.currentScale);

    gantt.templates.task_class = function(start: Date, end: Date, task: GanttTask): string {
      if(task.progress === 1) return "done";
      if(task.progress > 0 && task.progress < 1) return "in-progress";
      return "not-started";
    };

    gantt.init("gantt_here");
    gantt.parse({ data: this.tasks });
  }

  setScale(scale: 'day' | 'week' | 'month'): void {
    this.currentScale = scale;

    if(scale === 'day') {
      gantt.config.scale_unit = "day";
      gantt.config.date_scale = "%d %M";
      gantt.config.subscales = [{ unit: "hour", step: 1, date: "%H:%i" }];
    } else if(scale === 'week') {
      gantt.config.scale_unit = "week";
      gantt.config.date_scale = "Semaine %W";
      gantt.config.subscales = [{ unit: "day", step: 1, date: "%d" }];
    } else if(scale === 'month') {
      gantt.config.scale_unit = "month";
      gantt.config.date_scale = "%M %Y";
      gantt.config.subscales = [{ unit: "week", step: 1, date: "Semaine %W" }];
    }

    gantt.render();
  }
}
