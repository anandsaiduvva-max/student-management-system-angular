
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-delete-student',
  imports: [FormsModule],
  templateUrl: './delete-student.html',
  styleUrl: './delete-student.css'
})
export class DeleteStudent {

  studentId: number | null = null;
  student: Student | null = null;

  errorMessage = '';
  successMessage = '';
  confirmDelete = false;

 constructor(
  private studentService: StudentService,
  private cdr: ChangeDetectorRef
) {}

  // SEARCH STUDENT
searchStudent(): void {

  if (!this.studentId || this.studentId <= 0) {
    this.errorMessage = 'Please enter a valid Student ID';
    this.student = null;
    this.confirmDelete = false;
    return;
  }

  this.student = null;
  this.errorMessage = '';
  this.successMessage = '';
  this.confirmDelete = false;

  this.studentService.getStudentById(this.studentId).subscribe({

    next: (data: Student) => {

      console.log('Delete Page API Response:', data);

      this.student = data;
      this.errorMessage = '';

      this.cdr.detectChanges();

    },

    error: (error) => {

      console.error('Delete Page API Error:', error);

      this.student = null;
      this.errorMessage = 'Student not found!';

      this.cdr.detectChanges();

    }

  });
}

  // SHOW CONFIRMATION
  showConfirmation(): void {

    if (this.student) {
      this.confirmDelete = true;
      this.errorMessage = '';
    }

  }

  // DELETE STUDENT
deleteStudent(): void {

  if (!this.studentId || !this.student) {
    return;
  }

  this.studentService.deleteStudent(this.studentId).subscribe({

    next: (response: string) => {

      console.log('Backend Response:', response);

      this.successMessage = 'Student deleted successfully!';
      this.errorMessage = '';

      this.student = null;
      this.confirmDelete = false;
      this.studentId = null;

      this.cdr.detectChanges();

    },

    error: (error) => {

      console.error('Delete API Error:', error);

      this.errorMessage = 'Failed to delete student!';
      this.successMessage = '';

      this.cdr.detectChanges();

    }

  });
}

  cancelDelete(): void {
    this.confirmDelete = false;
  }

}
