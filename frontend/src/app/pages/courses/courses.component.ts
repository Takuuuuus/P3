import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api/api.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.component.html'
})
export class CoursesComponent implements OnInit {
  courses: any[] = [];
  teachers: any[] = [];

  showModal = false;
  isEditing = false;
  currentCourse: any = {};

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.api.getCourses().subscribe(data => this.courses = data);
    this.api.getTeachers().subscribe(data => this.teachers = data);
  }

  openAddModal() {
    this.isEditing = false;
    this.currentCourse = {};
    this.showModal = true;
  }

  openEditModal(course: any) {
    this.isEditing = true;
    this.currentCourse = { ...course };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveCourse() {
    if (this.currentCourse.teacherId) {
      this.currentCourse.teacherId = Number(this.currentCourse.teacherId);
    }
    if (this.isEditing) {
      this.api.updateCourse(this.currentCourse.id, this.currentCourse).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    } else {
      this.api.addCourse(this.currentCourse).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deleteCourse(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
      this.api.deleteCourse(id).subscribe(() => this.loadData());
    }
  }
}
