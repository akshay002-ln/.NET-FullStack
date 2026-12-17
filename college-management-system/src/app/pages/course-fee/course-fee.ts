import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { courseFees } from '../../model/course-fee-model';
import { CourseFeeType } from '../../types/course-fee-types';

@Component({
  imports: [CommonModule],
  selector: 'app-course-fee',
  styleUrl: './course-fee.css',
  templateUrl: './course-fee.html',
})
export class CourseFee {
  allCourseFees: CourseFeeType[] = courseFees;
}
