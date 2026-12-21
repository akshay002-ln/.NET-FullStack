import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AppointmentType, DoctorType } from '../../types/AppointmentType';
import { departmentList, doctorList } from '../../model/AppointmentModel';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-appointment-form',
  styleUrl: './appointment-form.css',
  templateUrl: './appointment-form.html',
})
export class AppointmentForm {
  @Output() appointmentAdded = new EventEmitter<AppointmentType>();
  @ViewChild('bookingForm') bookingForm!: NgForm;
  @ViewChild('patientNameInput') patientNameInput!: ElementRef;

  departments: string[] = departmentList;
  allDoctors: DoctorType[] = doctorList;
  filteredDoctors: DoctorType[] = [];
  todayDate: string = '';

  appointment: any = {
    patientName: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    department: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    terms: false,
  };

  constructor() {
    this.todayDate = this.getTodayDate();
  }

  getTodayDate(): string {
    let today = new Date();
    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, '0');
    let day = String(today.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  onDepartmentChange() {
    this.appointment.doctorName = '';
    this.filteredDoctors = [];

    for (let i = 0; i < this.allDoctors.length; i++) {
      if (this.allDoctors[i].department == this.appointment.department) {
        this.filteredDoctors.push(this.allDoctors[i]);
      }
    }
  }

  isPastDate(): boolean {
    if (!this.appointment.appointmentDate) {
      return false;
    }
    return this.appointment.appointmentDate < this.todayDate;
  }

  onSubmit() {
    if (this.bookingForm.invalid || this.isPastDate()) {
      this.bookingForm.control.markAllAsTouched();
      return;
    }

    let newAppointment: AppointmentType = {
      id: 0,
      patientName: String(this.appointment.patientName).trim(),
      email: String(this.appointment.email).trim(),
      phone: String(this.appointment.phone).trim(),
      age: Number(this.appointment.age),
      gender: this.appointment.gender,
      department: this.appointment.department,
      doctorName: this.appointment.doctorName,
      appointmentDate: this.appointment.appointmentDate,
      appointmentTime: this.appointment.appointmentTime,
      reason: String(this.appointment.reason).trim(),
      terms: this.appointment.terms,
      status: 'Confirmed',
    };

    this.appointmentAdded.emit(newAppointment);
    this.resetAppointmentForm();
  }

  resetAppointmentForm() {
    this.filteredDoctors = [];
    if (this.bookingForm) {
      this.bookingForm.resetForm({
        patientName: '',
        email: '',
        phone: '',
        age: '',
        gender: '',
        department: '',
        doctorName: '',
        appointmentDate: '',
        appointmentTime: '',
        reason: '',
        terms: false,
      });
    }
  }

  focusPatientName() {
    if (this.patientNameInput) {
      this.patientNameInput.nativeElement.focus();
    }
  }
}
