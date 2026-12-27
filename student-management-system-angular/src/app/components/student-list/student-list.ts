
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-student-list',
  imports: [],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  students: Student[] = [];

  constructor(
  private studentService: StudentService,
  private cdr: ChangeDetectorRef
) {

  }

  ngOnInit(): void {
    this.loadStudents();
  }

loadStudents(): void {

  this.studentService.getAllStudents().subscribe({

    next: (data: Student[]) => {

      this.students = data;

      console.log('Updated Student List:', this.students);

      this.cdr.markForCheck();

    },

    error: (error) => {
      console.error('Error fetching students:', error);
    }

  });

}

}