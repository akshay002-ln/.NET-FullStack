import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'maskPhone' })
export class MaskPhonePipe implements PipeTransform {
  transform(v: string): string {
    if (!v || v.length < 4) return v;
    return '******' + v.slice(-4);
  }
}
