import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application-service';
import { SalaryFormatPipe } from '../../pipes/salary-format-pipe';
import { ExperienceStatusPipe } from '../../pipes/experience-status-pipe';
import { MaskPhonePipe } from '../../pipes/mask-phone-pipe';

@Component({
  selector: 'app-application-details',
  imports: [RouterLink, DatePipe, UpperCasePipe, TitleCasePipe, SalaryFormatPipe, ExperienceStatusPipe, MaskPhonePipe],
  templateUrl: './application-details.html',
  styleUrl: './application-details.css'
})
export class ApplicationDetails implements OnInit {
  route = inject(ActivatedRoute);
  svc = inject(ApplicationService);
  app: any;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.app = this.svc.getApplicationById(id);
  }
}
