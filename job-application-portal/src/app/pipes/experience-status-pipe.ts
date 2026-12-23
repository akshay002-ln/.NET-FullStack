import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'experienceStatus' })
export class ExperienceStatusPipe implements PipeTransform {
  transform(type: string, yrs: any): string {
    if (type === 'Fresher') return 'Fresher';
    return 'Experienced (' + (yrs || 0) + ' yrs)';
  }
}
