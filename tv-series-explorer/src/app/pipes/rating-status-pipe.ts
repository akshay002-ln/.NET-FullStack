import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ratingStatus',
})
export class RatingStatusPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null || value == undefined) {
      return 'Not Rated';
    }
    if (value >= 9) {
      return 'Outstanding';
    } else if (value >= 8) {
      return 'Excellent';
    } else if (value >= 6) {
      return 'Good';
    } else {
      return 'Average';
    }
  }
}
