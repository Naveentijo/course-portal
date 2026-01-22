import { Injectable } from '@angular/core';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {

  private enrolledCourses: Course[] = [];

  enroll(course: Course) {
    const alreadyEnrolled = this.enrolledCourses.find(c => c.id === course.id);
    if (!alreadyEnrolled) {
      this.enrolledCourses.push(course);
    }
  }

  getEnrolledCourses(): Course[] {
    return this.enrolledCourses;
  }
}
