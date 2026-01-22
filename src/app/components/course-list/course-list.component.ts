import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   // ✅ REQUIRED
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

import { Course } from '../../models/course';
import { CourseService } from '../../services/course.service';
import { CategoryFilterPipe } from '../../pipes/category-filter.pipe';
import { FeaturedCourseDirective } from '../../directives/featured-course.directive';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,               // 🔴 THIS was missing
    MatCardModule,
    RouterLink,
    CategoryFilterPipe,
    FeaturedCourseDirective
  ],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css']
})
export class CourseListComponent implements OnInit {

  courses: Course[] = [];
  selectedCategory: string = '';

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe(data => {
      this.courses = data;
    });
  }
}
