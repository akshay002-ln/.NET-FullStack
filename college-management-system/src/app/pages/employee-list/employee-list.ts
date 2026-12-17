import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeType } from '../../types/employee-types';
import { employees } from '../../model/employee-model';
import { HighLight } from '../../directives/high-lights';

@Component({
  imports: [CommonModule, HighLight],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  allEmployees: EmployeeType[] = employees;
  isDisplay: boolean = false;

  role="admin";

  changeStylings() {
    this.isDisplay = this.isDisplay ? false : true;
  }
}
