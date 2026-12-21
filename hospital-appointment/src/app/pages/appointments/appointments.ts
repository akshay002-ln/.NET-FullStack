import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { AppointmentType } from '../../types/AppointmentType';
import { appointmentData } from '../../model/AppointmentModel';
import { AppointmentForm } from '../../components/appointment-form/appointment-form';
import { AppointmentList } from '../../components/appointment-list/appointment-list';
import { AppointmentSummary } from '../../components/appointment-summary/appointment-summary';

@Component({
  imports: [CommonModule, AppointmentForm, AppointmentList, AppointmentSummary],
  selector: 'app-appointments',
  styleUrl: './appointments.css',
  templateUrl: './appointments.html',
})
export class Appointments {
  @ViewChild(AppointmentForm) appointmentForm!: AppointmentForm;

  appointments: AppointmentType[] = [...appointmentData];
  nextId: number = 104;
  message: string = '';

  addAppointment(data: AppointmentType) {
    data.id = this.nextId;
    this.nextId = this.nextId + 1;
    this.appointments = [data, ...this.appointments];
    this.message = 'Appointment booked successfully for ' + data.patientName + ' (ID: ' + data.id + ').';
  }

  handleCancel(id: number) {
    let updatedList: AppointmentType[] = [];
    for (let i = 0; i < this.appointments.length; i++) {
      let item = { ...this.appointments[i] };
      if (item.id == id && item.status != 'Cancelled') {
        item.status = 'Cancelled';
        this.message = 'Appointment ID ' + id + ' has been cancelled.';
      }
      updatedList.push(item);
    }
    this.appointments = updatedList;
  }

  clearForm() {
    this.appointmentForm.resetAppointmentForm();
  }

  focusName() {
    this.appointmentForm.focusPatientName();
  }
}
