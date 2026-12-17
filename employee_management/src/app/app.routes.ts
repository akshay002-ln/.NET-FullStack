import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './pages/employee-dashboard/employee-dashboard';
import { EmployeeList } from './pages/employee-list/employee-list';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { userAuthGuard } from './guards/user-auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'admin/dashboard',
    canActivate: [userAuthGuard],
    data: { role: ['ADMIN'] },
    component: AdminDashboard,
  },
  {
    path: 'admin/employees',
    canActivate: [userAuthGuard],
    data: { role: ['ADMIN'] },
    component: EmployeeList,
  },
  {
    path: 'employee/dashboard',
    canActivate: [userAuthGuard],
    data: { role: ['EMPLOYEE'] },
    component: EmployeeDashboard,
  },
  { path: 'unauthorized', component: Unauthorized },
  { path: '**', redirectTo: 'login' },
];
