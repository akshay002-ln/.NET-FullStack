import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discountPrice',
})
export class DiscountPricePipe implements PipeTransform {
  transform(price: number, discount: number): number {
    return price - (price * discount);
  }
}
