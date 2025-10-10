import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarManagerComponent } from '../navbarmanager/navbarmanager.component';
import { SidebarManagerComponent } from '../sidebarmanager/sidebarmanager.component';

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'member' | 'manager' | 'admin';
  department?: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarManagerComponent,
    SidebarManagerComponent
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  // === Sidebar ===
  isSidebarOpen = true;
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  // === User Info ===
  user: User = {
    id: 1,
    name: 'Ameni Slema',
    email: 'ameni@example.com',
    phone: '+216 00 000 000',
    avatar: 'https://i.pravatar.cc/150?img=3',
    role: 'member',
    department: 'Développement'
  };

  currentUserRole: 'member' | 'manager' | 'admin' = 'member';

  canEdit(): boolean {
    return this.currentUserRole === 'admin' || this.user.id === 1;
  }

  editProfile(): void {
    alert('Fonction de modification du profil à implémenter !');
  }

  // === Calendrier ===
  currentDate = new Date();
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();
  selectedDate: Date | null = null;

  monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  daysInMonth: Date[] = [];

  ngOnInit(): void {
    // Charger les infos utilisateur ici si besoin
    this.generateCalendar(this.currentMonth, this.currentYear);
  }

  generateCalendar(month: number, year: number) {
    this.daysInMonth = [];
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startDay = firstDay.getDay();

    // Cases vides avant le début du mois
    for (let i = 0; i < startDay; i++) {
      this.daysInMonth.push(new Date(0));
    }

    // Jours du mois
    for (let d = 1; d <= lastDay.getDate(); d++) {
      this.daysInMonth.push(new Date(year, month, d));
    }
  }

  prevMonth() {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar(this.currentMonth, this.currentYear);
  }

  nextMonth() {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar(this.currentMonth, this.currentYear);
  }

  selectDay(day: Date) {
    if (day.getTime() !== 0) {
      this.selectedDate = day;
    }
  }

  isToday(day: Date) {
    const today = new Date();
    return (
      day.getDate() === today.getDate() &&
      day.getMonth() === today.getMonth() &&
      day.getFullYear() === today.getFullYear()
    );
  }

  isSelected(day: Date) {
    return (
      this.selectedDate &&
      day.getDate() === this.selectedDate.getDate() &&
      day.getMonth() === this.selectedDate.getMonth() &&
      day.getFullYear() === this.selectedDate.getFullYear()
    );
  }
}
