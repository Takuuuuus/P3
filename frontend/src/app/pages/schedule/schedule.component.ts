import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api/api.service';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './schedule.component.html'
})
export class ScheduleComponent implements OnInit {
  schedules: any[] = [];
  courses: any[] = [];

  days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  timeSlots = ['08:00', '10:00', '12:00', '14:00', '16:00'];

  showModal = false;
  isEditing = false;
  currentSchedule: any = { dayOfWeek: 'MONDAY', startTime: '08:00:00', endTime: '10:00:00' };

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.api.getSchedules().subscribe(data => this.schedules = data);
    this.api.getCourses().subscribe(data => this.courses = data);
  }

  getScheduleFor(day: string, timeSlot: string): any {
    return this.schedules.find(s =>
      s.dayOfWeek === day &&
      s.startTime &&
      s.startTime.startsWith(timeSlot)
    );
  }

  getFrenchDay(day: string): string {
    const format = {
      'MONDAY': 'Lundi', 'TUESDAY': 'Mardi', 'WEDNESDAY': 'Mercredi',
      'THURSDAY': 'Jeudi', 'FRIDAY': 'Vendredi', 'SATURDAY': 'Samedi'
    };
    return (format as any)[day] || day;
  }

  openAddModal() {
    this.isEditing = false;
    this.currentSchedule = { dayOfWeek: 'MONDAY', startTime: '08:00:00', endTime: '10:00:00' };
    this.showModal = true;
  }

  openEditModal(scheduleItem: any) {
    this.isEditing = true;
    this.currentSchedule = { ...scheduleItem };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  saveSchedule() {
    if (this.currentSchedule.courseId) this.currentSchedule.courseId = Number(this.currentSchedule.courseId);

    if (this.isEditing) {
      this.api.updateSchedule(this.currentSchedule.id, this.currentSchedule).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    } else {
      this.api.addSchedule(this.currentSchedule).subscribe(() => {
        this.loadData();
        this.closeModal();
      });
    }
  }

  deleteSchedule(id: number) {
    if (confirm('Retirer ce cours de l\'emploi du temps ?')) {
      this.api.deleteSchedule(id).subscribe(() => this.loadData());
    }
  }
}
