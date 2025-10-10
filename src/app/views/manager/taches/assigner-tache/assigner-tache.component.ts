import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { SidebarManagerComponent } from '../../sidebarmanager/sidebarmanager.component';
import { NavbarManagerComponent } from '../../navbarmanager/navbarmanager.component';

@Component({
  selector: 'app-assigner-tache',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    RouterModule,
    SidebarManagerComponent,
    NavbarManagerComponent
  ],
  templateUrl: './assigner-tache.component.html',
  styleUrls: ['./assigner-tache.component.css']
})
export class AssignerTacheComponent implements OnInit {

  isSidebarOpen = true;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  membersList: any[] = [];

  task = {
    title: '',
    description: '',
    assignedMembers: [] as number[],
    dueDate: '',
    priority: 'Medium',
    status: 'TODO'
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadMembers();
  }

  // 🔹 Charger les membres depuis le backend
  loadMembers() {
    this.http.get<any[]>('http://localhost:8084/api/members')
      .subscribe({
        next: (data) => this.membersList = data,
        error: (err) => console.error('Erreur lors du chargement des membres :', err)
      });
  }

  // 🔹 Soumettre la tâche au backend
  onSubmit() {
    if (this.task.title && this.task.description && this.task.assignedMembers.length > 0) {
      const payload = {
        title: this.task.title,
        description: this.task.description,
        dueDate: this.task.dueDate,
        status: this.task.status,
        priority: this.task.priority,
        memberIds: this.task.assignedMembers
      };

      this.http.post('http://localhost:8084/api/tasks', payload).subscribe({
        next: (response) => {
          console.log('✅ Tâche assignée avec succès :', response);
          alert('✅ Tâche assignée avec succès !');
          this.onCancel();
        },
        error: (err) => {
          console.error('Erreur lors de l’assignation :', err);
          alert('❌ Erreur lors de l’assignation de la tâche.');
        }
      });
    } else {
      alert("⚠️ Remplis tous les champs !");
    }
  }

  onCancel() {
    this.task = {
      title: '',
      description: '',
      assignedMembers: [],
      dueDate: '',
      priority: 'Medium',
      status: 'TODO'
    };
  }
}
