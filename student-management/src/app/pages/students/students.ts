import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { studentData } from '../../model/StudentModel';
import { StudentType } from '../../types/StudentType';
import { StudentCard } from '../../components/student-card/student-card';

@Component({
  imports: [RouterLink, StudentCard],
  selector: 'app-students',
  styleUrl: './students.css',
  templateUrl: './students.html',
})
export class Students {
  activatedRoute = inject(ActivatedRoute);
  allStudents: StudentType[] = studentData;
  selectedDept: string = "All";

  constructor() {
    this.activatedRoute.queryParams.subscribe((params) => {
      const dept = params['department'];
      if (dept) {
        this.selectedDept = dept;
        this.allStudents = studentData.filter((item) => {
          return item.department.toLowerCase() === dept.toLowerCase();
        });
      } else {
        this.selectedDept = "All";
        this.allStudents = studentData;
      }
    });
  }
}
