import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api/api.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.component.html'
})
export class StudentsComponent implements OnInit {
  students: any[] = [];
  filteredStudents: any[] = [];

  searchTerm: string = '';
  statusFilter: string = '';

  showModal = false;
  isEditing = false;
  currentStudent: any = { status: 'ACTIVE' };

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.api.getStudents().subscribe(data => {
      this.students = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredStudents = this.students.filter(s => {
      const matchSearch = (s.firstName + ' ' + s.lastName).toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchStatus = this.statusFilter ? s.status === this.statusFilter : true;
      return matchSearch && matchStatus;
    });
  }

  openAddModal() {
    this.isEditing = false;
    this.currentStudent = { status: 'ACTIVE' };
    this.showModal = true;
  }

  openEditModal(student: any) {
    this.isEditing = true;
    this.currentStudent = { ...student };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveStudent() {
    if (this.isEditing) {
      this.api.updateStudent(this.currentStudent.id, this.currentStudent).subscribe(() => {
        this.loadStudents();
        this.closeModal();
      });
    } else {
      this.api.addStudent(this.currentStudent).subscribe(() => {
        this.loadStudents();
        this.closeModal();
      });
    }
  }

  deleteStudent(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) {
      this.api.deleteStudent(id).subscribe(() => this.loadStudents());
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'ACTIVE': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'GRADUATED': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'SUSPENDED': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  }
}
