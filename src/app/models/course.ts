export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  fee: number;
  category: string;
  instructorId: number;
  startDate: Date;
  featured: boolean;
}
