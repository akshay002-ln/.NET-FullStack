import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  userDetails = {
    email: '',
    password: '',
  };
  errorMessage: string = '';
  route = inject(Router);

  handleSubmit() {
    if (this.userDetails.email == 'admin@gmail.com' && this.userDetails.password == 'Admin@123') {
      localStorage.setItem('token', 'admin123');
      localStorage.setItem('role', 'ADMIN');
      localStorage.setItem('email', this.userDetails.email);
      this.errorMessage = '';
      this.route.navigate(['/admin/dashboard']);
    } else if (this.userDetails.email == 'employee@gmail.com' && this.userDetails.password == 'Employee@123') {
      localStorage.setItem('token', 'emp123');
      localStorage.setItem('role', 'EMPLOYEE');
      localStorage.setItem('email', this.userDetails.email);
      this.errorMessage = '';
      this.route.navigate(['/employee/dashboard']);
    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }
}
