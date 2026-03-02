import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api/api.service';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teachers.component.html'
})
export class TeachersComponent implements OnInit {
  teachers: any[] = [];

  showModal = false;
  isEditing = false;
  currentTeacher: any = {};

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadTeachers();
  }

  loadTeachers() {
    this.api.getTeachers().subscribe(data => this.teachers = data);
  }

  openAddModal() {
    this.isEditing = false;
    this.currentTeacher = {};
    this.showModal = true;
  }

  openEditModal(teacher: any) {
    this.isEditing = true;
    this.currentTeacher = { ...teacher };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveTeacher() {
    if (this.isEditing) {
      this.api.updateTeacher(this.currentTeacher.id, this.currentTeacher).subscribe(() => {
        this.loadTeachers();
        this.closeModal();
      });
    } else {
      this.api.addTeacher(this.currentTeacher).subscribe(() => {
        this.loadTeachers();
        this.closeModal();
      });
    }
  }

  deleteTeacher(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce professeur ?')) {
      this.api.deleteTeacher(id).subscribe(() => this.loadTeachers());
    }
  }

  getAvatarInitials(t: any) {
    return (t.firstName?.charAt(0) || '') + (t.lastName?.charAt(0) || '');
  }
}
