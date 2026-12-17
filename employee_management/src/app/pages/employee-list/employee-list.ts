import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { employeeData } from '../../model/employee-model';
import { EmployeeType } from '../../types/employee-types';

@Component({
  imports: [CommonModule],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  allEmployees: EmployeeType[] = employeeData;
}
