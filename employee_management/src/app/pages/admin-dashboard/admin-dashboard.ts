import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { employeeData } from '../../model/employee-model';
import { EmployeeList } from '../employee-list/employee-list';

@Component({
  imports: [CommonModule, EmployeeList],
  selector: 'app-admin-dashboard',
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  totalEmployees: number = employeeData.length;
  userEmail: any = localStorage.getItem('email');
}
