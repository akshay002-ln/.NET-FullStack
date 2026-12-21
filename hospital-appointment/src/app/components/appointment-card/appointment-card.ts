import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AppointmentType } from '../../types/AppointmentType';

@Component({
  imports: [CommonModule],
  selector: 'app-appointment-card',
  styleUrl: './appointment-card.css',
  templateUrl: './appointment-card.html',
})
export class AppointmentCard {
  @Input() appointment: AppointmentType | any;
  @Output() cancelClicked = new EventEmitter<number>();

  cancelAppointment() {
    this.cancelClicked.emit(this.appointment.id);
  }
}
