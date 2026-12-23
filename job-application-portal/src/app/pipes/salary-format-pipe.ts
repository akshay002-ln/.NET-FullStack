import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'salaryFormat' })
export class SalaryFormatPipe implements PipeTransform {
  transform(v: any): string {
    return 'Rs. ' + (Number(v) || 0).toLocaleString('en-IN');
  }
}
