import { Directive, ElementRef, Input, OnChanges, inject } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
})
export class TrendingMovie implements OnChanges {
  @Input() appTrendingMovie: number = 0;
  el = inject(ElementRef);

  ngOnChanges() {
    if (this.appTrendingMovie >= 8.5) {
      this.el.nativeElement.style.border = '4px solid gold';
    } else {
      this.el.nativeElement.style.border = '';
    }
  }
}
