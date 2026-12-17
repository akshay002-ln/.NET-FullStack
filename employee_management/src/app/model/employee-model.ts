import { EmployeeType, TaskType } from '../types/employee-types';

export const employeeData: EmployeeType[] = [
  { id: 1, name: 'Akshay', email: 'akshay@gmail.com', department: 'IT', role: 'Developer', salary: 60000 },
  { id: 2, name: 'Vishnu', email: 'vishnu@gmail.com', department: 'HR', role: 'HR Manager', salary: 55000 },
  { id: 3, name: 'Ravi', email: 'ravi@gmail.com', department: 'Finance', role: 'Accountant', salary: 45000 },
  { id: 4, name: 'Teja', email: 'teja@gmail.com', department: 'IT', role: 'Tester', salary: 40000 },
  { id: 5, name: 'Kiran', email: 'kiran@gmail.com', department: 'Sales', role: 'Executive', salary: 35000 },
];

export const taskData: TaskType[] = [
  { id: 1, title: 'Create Login Page', dueDate: '18-12-2026', status: 'Completed' },
  { id: 2, title: 'Add Route Guards', dueDate: '19-12-2026', status: 'In Progress' },
  { id: 3, title: 'Design Dashboard', dueDate: '20-12-2026', status: 'Pending' },
];
