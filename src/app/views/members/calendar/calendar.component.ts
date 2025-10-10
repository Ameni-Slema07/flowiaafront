import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule } from '@fullcalendar/angular'; // ✅ FullCalendar Angular
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import { MatButtonModule } from '@angular/material/button';
import { EventInput } from '@fullcalendar/core';
import { NavbarMemberComponent } from '../navbar-member/navbar-member.component';
import { SidebarMemberComponent } from '../sidebar-member/sidebar-member.component';

interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  type: 'personnel' | 'equipe' | 'projet';
}

@Component({
  selector: 'app-member-calendar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FullCalendarModule,
    MatButtonModule,
    NavbarMemberComponent,
    SidebarMemberComponent
  ],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css']
})
export class CalendarComponent {
  // Plugins FullCalendar
  calendarOptions: any = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],
    initialView: 'dayGridMonth',
    editable: true,
    droppable: true,
    dateClick: this.handleDateClick.bind(this),
    eventDrop: this.handleEventDrop.bind(this),
    events: []
  };


     isSidebarOpen = true;
     toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
   memberName = 'Ameni';

  filterType: 'all' | 'personnel' | 'equipe' | 'projet' = 'all';

  events: CalendarEvent[] = [
    { id: '1', title: 'Réunion personnelle', start: '2025-10-03', type: 'personnel' },
    { id: '2', title: 'Réunion équipe', start: '2025-10-05', type: 'equipe' },
    { id: '3', title: 'Livrable Projet X', start: '2025-10-10', type: 'projet' },
  ];

  constructor() {
    this.updateCalendarEvents();
  }

  // Met à jour les événements filtrés pour FullCalendar
  updateCalendarEvents() {
    const filtered = this.filterType === 'all'
      ? this.events
      : this.events.filter(e => e.type === this.filterType);

    this.calendarOptions.events = filtered.map(e => ({
      id: e.id,
      title: e.title,
      start: e.start,
      end: e.end,
      color: this.getEventColor(e)
    }));
  }

  handleDateClick(arg: any) {
    const title = prompt('Titre de l’événement') || 'Nouvel événement';
    const type = prompt('Type (personnel, equipe, projet)') as 'personnel' | 'equipe' | 'projet' || 'personnel';
    const newEvent: CalendarEvent = {
      id: (this.events.length + 1).toString(),
      title,
      start: arg.dateStr,
      type
    };
    this.events.push(newEvent);
    this.updateCalendarEvents();
  }

  handleEventDrop(arg: any) {
    const updated = this.events.find(e => e.id === arg.event.id);
    if (updated) {
      updated.start = arg.event.startStr;
      updated.end = arg.event.endStr;
    }
    this.updateCalendarEvents();
  }

  changeFilter(type: 'all' | 'personnel' | 'equipe' | 'projet') {
    this.filterType = type;
    this.updateCalendarEvents();
  }

  getEventColor(event: CalendarEvent): string {
    switch(event.type) {
      case 'personnel': return '#8e44ad';
      case 'equipe': return '#5dade2';
      case 'projet': return '#82e0aa';
      default: return '#999';
    }
  }

}
