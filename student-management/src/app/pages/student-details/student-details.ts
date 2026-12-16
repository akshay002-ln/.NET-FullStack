import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { studentData } from '../../model/StudentModel';
import { StudentType } from '../../types/StudentType';

@Component({
  imports: [RouterLink],
  selector: 'app-student-details',
  styleUrl: './student-details.css',
  templateUrl: './student-details.html',
})
export class StudentDetails {
  activatedRoute = inject(ActivatedRoute);
  paramsId: any;
  studentDetails: StudentType | any;

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.paramsId = Number(params['id']);
      this.studentDetails = studentData.find((item) => item.id == this.paramsId);
    });
  }
}
