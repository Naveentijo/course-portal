import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

import { Course } from '../../models/course';
import { COURSES } from '../../data/courses';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    RouterLink
  ],
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.css']
})
export class CourseDetailComponent {

  course?: Course;

  constructor(private route: ActivatedRoute) {
    const courseId = Number(this.route.snapshot.paramMap.get('id'));
    this.course = COURSES.find(c => c.id === courseId);
  }
}
