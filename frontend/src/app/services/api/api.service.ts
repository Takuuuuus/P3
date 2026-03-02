import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8080/api';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    constructor(private http: HttpClient) { }

    getStats(): Observable<any> {
        return this.http.get(`${API_URL}/stats`);
    }

    // Students
    getStudents(): Observable<any[]> { return this.http.get<any[]>(`${API_URL}/students`); }
    addStudent(data: any): Observable<any> { return this.http.post(`${API_URL}/students`, data); }
    updateStudent(id: number, data: any): Observable<any> { return this.http.put(`${API_URL}/students/${id}`, data); }
    deleteStudent(id: number): Observable<any> { return this.http.delete(`${API_URL}/students/${id}`); }

    // Teachers
    getTeachers(): Observable<any[]> { return this.http.get<any[]>(`${API_URL}/teachers`); }
    addTeacher(data: any): Observable<any> { return this.http.post(`${API_URL}/teachers`, data); }
    updateTeacher(id: number, data: any): Observable<any> { return this.http.put(`${API_URL}/teachers/${id}`, data); }
    deleteTeacher(id: number): Observable<any> { return this.http.delete(`${API_URL}/teachers/${id}`); }

    // Courses
    getCourses(): Observable<any[]> { return this.http.get<any[]>(`${API_URL}/courses`); }
    addCourse(data: any): Observable<any> { return this.http.post(`${API_URL}/courses`, data); }
    updateCourse(id: number, data: any): Observable<any> { return this.http.put(`${API_URL}/courses/${id}`, data); }
    deleteCourse(id: number): Observable<any> { return this.http.delete(`${API_URL}/courses/${id}`); }

    // Enrollments
    getEnrollments(): Observable<any[]> { return this.http.get<any[]>(`${API_URL}/enrollments`); }
    addEnrollment(data: any): Observable<any> { return this.http.post(`${API_URL}/enrollments`, data); }
    updateEnrollment(id: number, data: any): Observable<any> { return this.http.put(`${API_URL}/enrollments/${id}`, data); }
    deleteEnrollment(id: number): Observable<any> { return this.http.delete(`${API_URL}/enrollments/${id}`); }

    // Schedules
    getSchedules(): Observable<any[]> { return this.http.get<any[]>(`${API_URL}/schedules`); }
    addSchedule(data: any): Observable<any> { return this.http.post(`${API_URL}/schedules`, data); }
    updateSchedule(id: number, data: any): Observable<any> { return this.http.put(`${API_URL}/schedules/${id}`, data); }
    deleteSchedule(id: number): Observable<any> { return this.http.delete(`${API_URL}/schedules/${id}`); }
}
