import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api/api.service';

@Component({
  selector: 'app-enrollments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrollments.component.html'
})
export class EnrollmentsComponent implements OnInit {
  enrollments: any[] = [];
  students: any[] = [];
  courses: any[] = [];

  showModal = false;
  isEditing = false;
  currentEnrollment: any = { status: 'ENROLLED' };

  showGradeModal = false;
  selectedEnrollment: any = null;

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.api.getEnrollments().subscribe(data => this.enrollments = data);
    this.api.getStudents().subscribe(data => this.students = data);
    this.api.getCourses().subscribe(data => this.courses = data);
  }

  openAddModal() {
    this.isEditing = false;
    this.currentEnrollment = { status: 'ENROLLED', enrollmentDate: new Date().toISOString().split('T')[0] };
    this.showModal = true;
  }

  openEditModal(enrollment: any) {
    this.isEditing = true;
    this.currentEnrollment = { ...enrollment };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveEnrollment() {
    if (this.currentEnrollment.studentId) this.currentEnrollment.studentId = Number(this.currentEnrollment.studentId);
    if (this.currentEnrollment.courseId) this.currentEnrollment.courseId = Number(this.currentEnrollment.courseId);

    if (this.isEditing) {
      this.api.updateEnrollment(this.currentEnrollment.id, this.currentEnrollment).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    } else {
      this.api.addEnrollment(this.currentEnrollment).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deleteEnrollment(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette inscription ?')) {
      this.api.deleteEnrollment(id).subscribe(() => this.loadData());
    }
  }

  openGradeModal(enrollment: any) {
    this.selectedEnrollment = { ...enrollment };
    this.showGradeModal = true;
  }

  closeGradeModal() {
    this.showGradeModal = false;
    this.selectedEnrollment = null;
  }

  saveGrade() {
    if (this.selectedEnrollment.grade >= 10 && this.selectedEnrollment.status === 'ENROLLED') {
      this.selectedEnrollment.status = 'COMPLETED';
    }
    this.api.updateEnrollment(this.selectedEnrollment.id, this.selectedEnrollment).subscribe(() => {
      this.loadData();
      this.closeGradeModal();
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'ENROLLED': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'COMPLETED': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'DROPPED': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  }
}
