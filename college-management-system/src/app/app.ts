import { Component, signal } from '@angular/core';
import { Students } from './pages/students/students';
import { StudentList } from './pages/student-list/student-list';
import { CourseFee } from './pages/course-fee/course-fee';
import { EmployeeList } from './pages/employee-list/employee-list';


@Component({
  imports: [Students, StudentList, CourseFee, EmployeeList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  name="Home"
}
