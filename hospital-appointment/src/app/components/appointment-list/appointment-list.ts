import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppointmentType } from '../../types/AppointmentType';
import { departmentList } from '../../model/AppointmentModel';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  imports: [CommonModule, FormsModule, AppointmentCard],
  selector: 'app-appointment-list',
  styleUrl: './appointment-list.css',
  templateUrl: './appointment-list.html',
})
export class AppointmentList {
  @Input() appointments: AppointmentType[] = [];
  @Output() cancelAppointment = new EventEmitter<number>();

  departments: string[] = ['All', ...departmentList];
  searchText: string = '';
  selectedDepartment: string = 'All';

  getFilteredAppointments(): AppointmentType[] {
    let list: AppointmentType[] = [];
    let search = this.searchText.toLowerCase().trim();

    for (let i = 0; i < this.appointments.length; i++) {
      let item = this.appointments[i];
      let nameMatch = item.patientName.toLowerCase().includes(search);
      let deptMatch = this.selectedDepartment == 'All' || item.department == this.selectedDepartment;

      if (nameMatch && deptMatch) {
        list.push(item);
      }
    }

    return list;
  }

  onCancel(id: number) {
    this.cancelAppointment.emit(id);
  }
}
