import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  hospitalName: string = 'City Care Hospital';
  contactPhone: string = '+91 98765 43210';
  contactEmail: string = 'care@citycarehospital.com';
  address: string = 'MG Road, Vijayawada, Andhra Pradesh';
}
