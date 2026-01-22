import { Pipe, PipeTransform } from '@angular/core';
import { Course } from '../models/course';

@Pipe({
  name: 'categoryFilter',
  standalone: true
})
export class CategoryFilterPipe implements PipeTransform {

  transform(courses: Course[], category: string): Course[] {
    if (!category) return courses;
    return courses.filter(c => c.category === category);
  }
}
