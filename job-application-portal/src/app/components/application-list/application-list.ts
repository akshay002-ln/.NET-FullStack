import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application-service';
import { SalaryFormatPipe } from '../../pipes/salary-format-pipe';
import { ExperienceStatusPipe } from '../../pipes/experience-status-pipe';

@Component({
  selector: 'app-application-list',
  imports: [ReactiveFormsModule, RouterLink, SalaryFormatPipe, ExperienceStatusPipe],
  templateUrl: './application-list.html',
  styleUrl: './application-list.css'
})
export class ApplicationList {
  svc = inject(ApplicationService);
  search = new FormControl('');
  role = new FormControl('');
  roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Software Tester', 'Data Analyst', 'UI/UX Designer'];

  get list() {
    const q = (this.search.value || '').toLowerCase();
    const r = this.role.value || '';
    return this.svc.getAllApplications().filter((a) =>
      a.personalInformation.fullName.toLowerCase().includes(q) &&
      (!r || a.professionalInformation.jobRole === r)
    );
  }

  remove(id: string) {
    this.svc.deleteApplication(id);
  }
}
