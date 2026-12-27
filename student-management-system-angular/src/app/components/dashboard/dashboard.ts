import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  students: Student[] = [];

  totalStudents = 0;
  activeStudents = 0;
  deletedStudents = 0;
  averageMarks = 0;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

 loadDashboardData(): void {

  this.studentService.getDashboardStats().subscribe({

    next: (data) => {

      console.log('Dashboard Statistics:', data);

      this.totalStudents = data.totalStudents;
      this.activeStudents = data.activeStudents;
      this.deletedStudents = data.deletedStudents;

      this.cdr.detectChanges();

    },

    error: (error) => {

      console.error('Dashboard Statistics Error:', error);

    }

  });

  // Load active student records for the table
  this.studentService.getAllStudents().subscribe({

    next: (data: Student[]) => {

      this.students = data;

      this.averageMarks = data.length > 0
        ? data.reduce((total, student) => total + student.marks, 0) / data.length
        : 0;

      this.cdr.detectChanges();

    },

    error: (error) => {
      console.error('Student List Error:', error);
    }

  });

}

}