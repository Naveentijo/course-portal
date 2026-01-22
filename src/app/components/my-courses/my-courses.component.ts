import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

import { EnrollmentService } from '../../services/enrollment.service';
import { Course } from '../../models/course';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule
  ],
  templateUrl: './my-courses.component.html',
  styleUrls: ['./my-courses.component.css']
})
export class MyCoursesComponent {

  enrolledCourses: Course[] = [];

  constructor(private enrollmentService: EnrollmentService) {
    this.enrolledCourses = this.enrollmentService.getEnrolledCourses();
  }
}
