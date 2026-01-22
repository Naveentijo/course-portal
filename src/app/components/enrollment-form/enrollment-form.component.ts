import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { Course } from '../../models/course';
import { COURSES } from '../../data/courses';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './enrollment-form.component.html',
  styleUrls: ['./enrollment-form.component.css']
})
export class EnrollmentFormComponent {

  enrollmentForm: FormGroup;
  courses: Course[] = COURSES;

  constructor(
    private fb: FormBuilder,
    private enrollmentService: EnrollmentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.enrollmentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contact: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      courseId: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.enrollmentForm.valid) {
      const courseId = this.enrollmentForm.value.courseId;
      const selectedCourse = this.courses.find(c => c.id === courseId);

      if (selectedCourse) {
        this.enrollmentService.enroll(selectedCourse);

        this.snackBar.open('Enrollment successful', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });

        this.router.navigate(['/my-courses']);
      }
    }
  }
}
