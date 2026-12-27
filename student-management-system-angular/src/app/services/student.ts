import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';
export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  deletedStudents: number;
}
@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'http://localhost:8080/students';

  constructor(private http: HttpClient) {}

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }
  addStudent(student: Student): Observable<Student> {
  return this.http.post<Student>(this.apiUrl, student);
}
getStudentById(id: number): Observable<Student> {
  return this.http.get<Student>(`${this.apiUrl}/${id}`);
}
updateStudent(id: number, student: Student): Observable<Student> {
  return this.http.put<Student>(`${this.apiUrl}/${id}`, student);
}
deleteStudent(id: number): Observable<string> {
  return this.http.delete(
    `${this.apiUrl}/${id}`,
    { responseType: 'text' }
  );
}
getDashboardStats(): Observable<DashboardStats> {
  return this.http.get<DashboardStats>(
    `${this.apiUrl}/dashboard`
  );
}
}