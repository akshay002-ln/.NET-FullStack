import { Component, Input } from '@angular/core';
import { AppointmentType } from '../../types/AppointmentType';

@Component({
  imports: [],
  selector: 'app-appointment-summary',
  styleUrl: './appointment-summary.css',
  templateUrl: './appointment-summary.html',
})
export class AppointmentSummary {
  @Input() appointments: AppointmentType[] = [];

  getTotal(): number {
    return this.appointments.length;
  }

  getConfirmed(): number {
    let count = 0;
    for (let i = 0; i < this.appointments.length; i++) {
      if (this.appointments[i].status == 'Confirmed') {
        count = count + 1;
      }
    }
    return count;
  }

  getCancelled(): number {
    let count = 0;
    for (let i = 0; i < this.appointments.length; i++) {
      if (this.appointments[i].status == 'Cancelled') {
        count = count + 1;
      }
    }
    return count;
  }
}
