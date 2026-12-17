import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { taskData } from '../../model/employee-model';
import { TaskType } from '../../types/employee-types';

@Component({
  imports: [CommonModule],
  selector: 'app-employee-dashboard',
  styleUrl: './employee-dashboard.css',
  templateUrl: './employee-dashboard.html',
})
export class EmployeeDashboard {
  allTasks: TaskType[] = taskData;
  employeeProfile = {
    name: 'Akshay',
    email: localStorage.getItem('email'),
    department: 'IT',
    role: localStorage.getItem('role'),
  };
}
