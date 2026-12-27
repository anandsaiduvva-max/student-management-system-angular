import { Component, ChangeDetectorRef } from '@angular/core';

import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-update-student',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './update-student.html',
  styleUrl: './update-student.css'
})
export class UpdateStudent {

  studentId: number | null = null;
  studentFound = false;
  errorMessage = '';
  successMessage = '';

  studentForm = new FormGroup({

    name: new FormControl('', Validators.required),

    age: new FormControl(0, [
      Validators.required,
      Validators.min(1)
    ]),

    gender: new FormControl('', Validators.required),

    course: new FormControl('', Validators.required),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    phone: new FormControl('', Validators.required),

    marks: new FormControl(0, [
      Validators.required,
      Validators.min(0),
      Validators.max(100)
    ])

  });

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  // SEARCH STUDENT
  searchStudent(): void {

    if (!this.studentId || this.studentId <= 0) {

      this.errorMessage = 'Please enter a valid Student ID';
      this.successMessage = '';
      this.studentFound = false;

      this.cdr.detectChanges();
      return;

    }

    this.studentFound = false;
    this.errorMessage = '';
    this.successMessage = '';

    this.studentService.getStudentById(this.studentId).subscribe({

      next: (data: Student) => {

        console.log('Student Found:', data);

        this.studentForm.patchValue({

          name: data.name,
          age: data.age,
          gender: data.gender,
          course: data.course,
          email: data.email,
          phone: data.phone,
          marks: data.marks

        });

        this.studentFound = true;
        this.errorMessage = '';

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Search Error:', error);

        this.studentFound = false;
        this.studentForm.reset();
        this.errorMessage = 'Student not found!';

        this.cdr.detectChanges();

      }

    });

  }

  // UPDATE STUDENT
  updateStudent(): void {

    if (!this.studentId || this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();
      this.errorMessage = 'Please fill all fields correctly!';
      this.successMessage = '';

      this.cdr.detectChanges();
      return;

    }

    const updatedStudent: Student = {

      ...this.studentForm.value,
      id: this.studentId,
      age: Number(this.studentForm.value.age),
      marks: Number(this.studentForm.value.marks),
      status: 1

    } as Student;

    this.studentService.updateStudent(
      this.studentId,
      updatedStudent
    ).subscribe({

      next: (response) => {

        console.log('Updated Student:', response);

        this.successMessage =
          'Student details updated successfully!';

        this.errorMessage = '';

        this.studentForm.patchValue({

          name: response.name,
          age: response.age,
          gender: response.gender,
          course: response.course,
          email: response.email,
          phone: response.phone,
          marks: response.marks

        });

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Update Error:', error);

        this.successMessage = '';
        this.errorMessage =
          'Failed to update student details!';

        this.cdr.detectChanges();

      }

    });

  }

}