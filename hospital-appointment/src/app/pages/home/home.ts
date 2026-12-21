import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  hospitalName: string = 'City Care Hospital';
  tagline: string = 'Quality Healthcare Across 5 Specialized Departments';
  description: string =
    'Book doctor appointments online with experienced specialists in General Medicine, Cardiology, Dermatology, Orthopedics, and Neurology.';
  timings: string = 'Open Daily: 8:00 AM - 9:00 PM';
  hospitalImage: string = 'https://placehold.co/900x360/1e3a8a/ffffff?text=City+Care+Hospital';
}
