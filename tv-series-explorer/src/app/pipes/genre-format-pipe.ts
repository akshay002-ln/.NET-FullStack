import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genreFormat',
})
export class GenreFormatPipe implements PipeTransform {
  transform(genres: string[] | null | undefined): string {
    if (!genres || genres.length == 0) {
      return 'No Genre';
    }
    return genres.join(' | ');
  }
}
