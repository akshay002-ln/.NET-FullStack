import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]',
})
export class MovieHighlight {
  el = inject(ElementRef);

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = 'lightyellow';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}
