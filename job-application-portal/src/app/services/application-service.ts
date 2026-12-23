import { Injectable } from '@angular/core';
import { JobApplication } from '../models/job-application';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  apps: JobApplication[] = [];
  nextId = 1;

  addApplication(data: any) {
    const item: JobApplication = {
      id: 'APP' + this.nextId++,
      mode: data.mode,
      username: data.accountInformation.username,
      personalInformation: { ...data.personalInformation },
      educationalInformation: { ...data.educationalInformation },
      professionalInformation: { ...data.professionalInformation },
      skills: [...data.skills],
      projects: [...data.projects],
      submittedAt: new Date()
    };
    this.apps.push(item);
    return item;
  }

  getAllApplications() {
    return this.apps;
  }

  getApplicationById(id: string) {
    return this.apps.find((a) => a.id === id);
  }

  deleteApplication(id: string) {
    this.apps = this.apps.filter((a) => a.id !== id);
  }
}
