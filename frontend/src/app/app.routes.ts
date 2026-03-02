import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
    { path: 'students', loadComponent: () => import('./pages/students/students.component').then(m => m.StudentsComponent) },
    { path: 'teachers', loadComponent: () => import('./pages/teachers/teachers.component').then(m => m.TeachersComponent) },
    { path: 'courses', loadComponent: () => import('./pages/courses/courses.component').then(m => m.CoursesComponent) },
    { path: 'enrollments', loadComponent: () => import('./pages/enrollments/enrollments.component').then(m => m.EnrollmentsComponent) },
    { path: 'schedule', loadComponent: () => import('./pages/schedule/schedule.component').then(m => m.ScheduleComponent) }
];
