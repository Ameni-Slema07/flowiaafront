import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NavbarMemberComponent } from '../navbar-member/navbar-member.component';
import { SidebarMemberComponent } from '../sidebar-member/sidebar-member.component';

export interface DocumentData {

  name: string;
  type: string;
  uploadedAt: Date;
  size: string;
}

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    NavbarMemberComponent,
    SidebarMemberComponent
  ],
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent {

   isSidebarOpen = true;
     toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  displayedColumns: string[] = ['name', 'type', 'uploadedAt', 'size', 'actions'];
  memberName = 'Ameni';
  documents: DocumentData[] = [
    { name: 'Contrat.pdf', type: 'PDF', uploadedAt: new Date('2025-09-01'), size: '1.2 MB' },
    { name: 'Présentation.pptx', type: 'PowerPoint', uploadedAt: new Date('2025-09-15'), size: '3.4 MB' },
    { name: 'Rapport.docx', type: 'Word', uploadedAt: new Date('2025-09-20'), size: '2.1 MB' }
  ];

  downloadDoc(doc: DocumentData) {
  // Exemple pour fichiers locaux : 
  // Assure-toi que tes fichiers sont dans assets/documents/
  const fileUrl = `assets/documents/${doc.name}`;
  const link = document.createElement('a');
  link.href = fileUrl;
  link.download = doc.name; // nom du fichier lors du téléchargement
  link.click();
}


  deleteDoc(doc: DocumentData) {
    this.documents = this.documents.filter(d => d !== doc);
  }

  uploadDoc(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.documents.push({
        name: file.name,
        type: file.type || 'Inconnu',
        uploadedAt: new Date(),
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
      });
    }
  }
}
