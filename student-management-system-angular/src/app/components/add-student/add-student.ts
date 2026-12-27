import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';
import { Output, EventEmitter } from '@angular/core';
@Component({
  selector: 'app-add-student',
  imports: [ReactiveFormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css'
})
export class AddStudent {
  constructor(private studentService: StudentService) {}
  @Output() studentAdded = new EventEmitter<void>();

  studentForm = new FormGroup({

    name: new FormControl('', Validators.required),
    age: new FormControl(0, Validators.required),
    gender: new FormControl('', Validators.required),
    course: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required),
    marks: new FormControl(0, Validators.required)

  });
  addStudent(): void {

  if (this.studentForm.invalid) {
    alert('Please fill all required fields correctly!');
    return;
  }

  const student = {
    ...this.studentForm.value,
    age: Number(this.studentForm.value.age),
    marks: Number(this.studentForm.value.marks)
  };

  this.studentService.addStudent(student as Student).subscribe({

    next: (response) => {
      alert('Student added successfully!');
      console.log('Saved Student:', response);
      this.studentForm.reset();
      this.studentAdded.emit();
    },

    error: (error) => {
      console.error('Error adding student:', error);
      alert('Failed to add student!');
    }

  });

}

}