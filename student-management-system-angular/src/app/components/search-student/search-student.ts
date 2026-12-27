import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-search-student',
  imports: [FormsModule],
  templateUrl: './search-student.html',
  styleUrl: './search-student.css'
})
export class SearchStudent {

  studentId: number | null = null;
  student: Student | null = null;
  errorMessage = '';

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  searchStudent(): void {

    if (!this.studentId || this.studentId <= 0) {
      this.errorMessage = 'Please enter a valid Student ID';
      this.student = null;
      this.cdr.detectChanges();
      return;
    }

    this.student = null;
    this.errorMessage = '';

    this.studentService.getStudentById(this.studentId).subscribe({

      next: (data) => {

        console.log('Student Details Received:', data);

        this.student = data;
        this.errorMessage = '';

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Search Error:', error);

        this.student = null;
        this.errorMessage = 'Student not found!';

        this.cdr.detectChanges();
      }

    });
  }
}