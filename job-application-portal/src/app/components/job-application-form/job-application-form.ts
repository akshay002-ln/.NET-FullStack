import { Component, OnInit, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application-service';
import { nameValidator } from '../../validators/name-validator';
import { emailDomainValidator } from '../../validators/email-domain-validator';
import { passwordStrengthValidator } from '../../validators/password-strength-validator';
import { passwordMatchValidator } from '../../validators/password-match-validator';
import { minimumAgeValidator } from '../../validators/minimum-age-validator';
import { usernameValidator } from '../../validators/username-validator';
import { duplicateSkillValidator } from '../../validators/duplicate-skill-validator';
import { githubUrlValidator } from '../../validators/github-url-validator';

@Component({
  selector: 'app-job-application-form',
  imports: [ReactiveFormsModule, JsonPipe, RouterLink],
  templateUrl: './job-application-form.html',
  styleUrl: './job-application-form.css'
})
export class JobApplicationForm implements OnInit {
  fb = inject(FormBuilder);
  svc = inject(ApplicationService);

  yr = new Date().getFullYear();
  quals = ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'];
  roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Software Tester', 'Data Analyst', 'UI/UX Designer'];
  levels = ['Beginner', 'Intermediate', 'Advanced'];

  done = false;
  appId = '';
  raw: any = null;

  mode = new FormControl({ value: 'Online Portal', disabled: true });

  form = this.fb.group({
    mode: this.mode,
    personalInformation: this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3), nameValidator]],
      email: ['', [Validators.required, Validators.email, emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/), Validators.maxLength(10)]],
      dateOfBirth: ['', [Validators.required, minimumAgeValidator(18)]],
      gender: ['', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', Validators.required],
      pinCode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/), Validators.maxLength(6)]]
    }),
    educationalInformation: this.fb.group({
      qualification: ['', Validators.required],
      specialization: ['', Validators.required],
      collegeName: ['', Validators.required],
      graduationYear: [null as any, [Validators.required, Validators.max(this.yr)]],
      percentage: [null as any, [Validators.required, Validators.min(0), Validators.max(100)]]
    }),
    professionalInformation: this.fb.group({
      jobRole: ['', Validators.required],
      experienceType: ['Fresher', Validators.required],
      yearsOfExperience: [null as any],
      previousCompany: [''],
      expectedSalary: [null as any, [Validators.required, Validators.min(15000)]],
      preferredLocation: ['', Validators.required],
      noticePeriod: ['']
    }),
    accountInformation: this.fb.group({
      username: ['', [Validators.required, Validators.minLength(5), usernameValidator]],
      password: ['', [Validators.required, Validators.minLength(6), passwordStrengthValidator]],
      confirmPassword: ['', Validators.required],
      termsAndConditions: [false, Validators.requiredTrue]
    }, { validators: passwordMatchValidator }),
    skills: this.fb.array<FormGroup>([this.newSkill()], duplicateSkillValidator),
    projects: this.fb.array<FormGroup>([])
  });

  p = this.form.controls.personalInformation;
  e = this.form.controls.educationalInformation;
  pro = this.form.controls.professionalInformation;
  acc = this.form.controls.accountInformation;
  skills = this.form.controls.skills;
  projects = this.form.controls.projects;

  ngOnInit() {
    this.setExp('Fresher');
    this.pro.controls.experienceType.valueChanges.subscribe((v) => {
      this.setExp(v || 'Fresher');
    });
  }

  setExp(type: string) {
    const yrs = this.pro.controls.yearsOfExperience;
    const comp = this.pro.controls.previousCompany;
    const notice = this.pro.controls.noticePeriod;
    if (type === 'Experienced') {
      yrs.setValidators([Validators.required, Validators.min(1)]);
      comp.setValidators([Validators.required]);
      notice.setValidators([Validators.required]);
    } else {
      yrs.clearValidators();
      comp.clearValidators();
      notice.clearValidators();
      yrs.setValue(null);
      comp.setValue('');
      notice.setValue('');
    }
    yrs.updateValueAndValidity();
    comp.updateValueAndValidity();
    notice.updateValueAndValidity();
  }

  newSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiencyLevel: ['', Validators.required]
    });
  }

  newProject(): FormGroup {
    return this.fb.group({
      projectTitle: ['', Validators.required],
      technologiesUsed: ['', Validators.required],
      projectDescription: ['', [Validators.required, Validators.minLength(20)]],
      githubUrl: ['', githubUrlValidator]
    });
  }

  addSkill() {
    if (this.skills.length < 10) this.skills.push(this.newSkill());
  }

  removeSkill(i: number) {
    if (this.skills.length > 1) this.skills.removeAt(i);
  }

  addProject() {
    this.projects.push(this.newProject());
  }

  removeProject(i: number) {
    this.projects.removeAt(i);
  }

  isErr(c: AbstractControl | null) {
    return !!(c && c.invalid && (c.touched || c.dirty));
  }

  isOk(c: AbstractControl | null) {
    return !!(c && c.valid && (c.touched || c.dirty));
  }

  loadSample() {
    this.done = false;
    this.skills.clear();
    this.skills.push(this.newSkill());
    this.skills.push(this.newSkill());
    this.projects.clear();
    this.projects.push(this.newProject());
    this.setExp('Experienced');
    this.form.setValue({
      mode: 'Online Portal',
      personalInformation: {
        fullName: 'Akshay Vishnu',
        email: 'akshay@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2002-05-10',
        gender: 'Male',
        address: '12 Main Road, Near Bus Stand, Gudivada',
        city: 'Gudivada',
        pinCode: '521301'
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'IT',
        collegeName: 'SRGEC',
        graduationYear: 2025,
        percentage: 82
      },
      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Experienced',
        yearsOfExperience: 2,
        previousCompany: 'ABC Tech',
        expectedSalary: 50000,
        preferredLocation: 'Hyderabad',
        noticePeriod: '30 Days'
      },
      accountInformation: {
        username: 'akshay_01',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        termsAndConditions: true
      },
      skills: [
        { skillName: 'Angular', proficiencyLevel: 'Advanced' },
        { skillName: 'TypeScript', proficiencyLevel: 'Intermediate' }
      ],
      projects: [
        {
          projectTitle: 'Job Portal',
          technologiesUsed: 'Angular, Bootstrap',
          projectDescription: 'Online job portal created with Angular reactive forms and validators.',
          githubUrl: 'https://github.com/akshay/job-portal'
        }
      ]
    });
  }

  updateCity() {
    this.form.patchValue({
      personalInformation: { city: 'Vijayawada', pinCode: '520001' }
    });
  }

  showRaw() {
    this.raw = this.form.getRawValue();
  }

  resetForm() {
    this.done = false;
    this.raw = null;
    this.skills.clear();
    this.skills.push(this.newSkill());
    this.projects.clear();
    this.form.reset({
      mode: 'Online Portal',
      professionalInformation: { experienceType: 'Fresher' },
      accountInformation: { termsAndConditions: false }
    });
    this.setExp('Fresher');
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.raw = this.form.getRawValue();
    this.appId = this.svc.addApplication(this.raw).id;
    this.done = true;
    this.skills.clear();
    this.skills.push(this.newSkill());
    this.projects.clear();
    this.form.reset({
      mode: 'Online Portal',
      professionalInformation: { experienceType: 'Fresher' },
      accountInformation: { termsAndConditions: false }
    });
    this.setExp('Fresher');
  }
}
