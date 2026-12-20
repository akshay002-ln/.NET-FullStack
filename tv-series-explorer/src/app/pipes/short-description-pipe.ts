import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
})
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string | null | undefined, limit: number = 100): string {
    if (!value) {
      return 'No description available.';
    }
    let cleanText = value.replace(/<[^>]*>/g, '').trim();
    if (cleanText.length > limit) {
      return cleanText.slice(0, limit).trim() + '...';
    }
    return cleanText;
  }
}
