import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appFeaturedCourse]',
  standalone: true
})
export class FeaturedCourseDirective implements OnInit {

  @Input() appFeaturedCourse = false;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.appFeaturedCourse) {
      this.el.nativeElement.style.border = '2px solid gold';
      this.el.nativeElement.style.backgroundColor = '#fffde7';
    }
  }
}
