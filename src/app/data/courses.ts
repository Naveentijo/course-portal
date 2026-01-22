import { Course } from '../models/course';

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'Angular Fundamentals',
    description: 'Learn the basics of the Angular framework',
    duration: '6 weeks',
    fee: 4999,
    category: 'Web Development',
    instructorId: 1,
    startDate: new Date('2026-02-01'),
    featured: true
  },
  {
    id: 2,
    title: 'TypeScript Mastery',
    description: 'Deep dive into TypeScript for scalable applications',
    duration: '4 weeks',
    fee: 3999,
    category: 'Programming',
    instructorId: 2,
    startDate: new Date('2026-03-01'),
    featured: false
  }
];
