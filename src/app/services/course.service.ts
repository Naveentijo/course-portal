import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Course } from '../models/course';
import { COURSES } from '../data/courses';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  getCourses(): Observable<Course[]> {
    return of(COURSES);
  }

  getCourseById(id: number): Observable<Course | undefined> {
    return of(COURSES.find(c => c.id === id));
  }
}
