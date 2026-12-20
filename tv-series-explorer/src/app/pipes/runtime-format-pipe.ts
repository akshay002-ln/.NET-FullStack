import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
})
export class RuntimeFormatPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    if (minutes == null || minutes <= 0) {
      return 'Not Available';
    }
    let hours = Math.floor(minutes / 60);
    let mins = minutes % 60;
    let hourText = hours == 1 ? '1 hr' : hours + ' hrs';
    let minText = mins == 1 ? '1 min' : mins + ' mins';

    if (hours == 0) {
      return minText;
    }
    if (mins == 0) {
      return hourText;
    }
    return hourText + ' ' + minText;
  }
}
