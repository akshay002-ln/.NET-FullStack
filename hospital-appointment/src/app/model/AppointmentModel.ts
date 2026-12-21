import { AppointmentType, DoctorType } from '../types/AppointmentType';

export const departmentList: string[] = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Neurology'
];

export const doctorList: DoctorType[] = [
  { id: 1, name: 'Dr. Ramesh Babu', department: 'General Medicine' },
  { id: 2, name: 'Dr. Kavitha Rao', department: 'General Medicine' },
  { id: 3, name: 'Dr. Suresh Reddy', department: 'Cardiology' },
  { id: 4, name: 'Dr. Anitha Nair', department: 'Cardiology' },
  { id: 5, name: 'Dr. Priya Sharma', department: 'Dermatology' },
  { id: 6, name: 'Dr. Karthik Varma', department: 'Dermatology' },
  { id: 7, name: 'Dr. Vijay Kumar', department: 'Orthopedics' },
  { id: 8, name: 'Dr. Deepthi Menon', department: 'Orthopedics' },
  { id: 9, name: 'Dr. Srinivas Rao', department: 'Neurology' },
  { id: 10, name: 'Dr. Lakshmi Devi', department: 'Neurology' }
];

export const appointmentData: AppointmentType[] = [
  {
    id: 101,
    patientName: 'Akshay',
    email: 'akshay@gmail.com',
    phone: '9876543210',
    age: 21,
    gender: 'Male',
    department: 'Cardiology',
    doctorName: 'Dr. Suresh Reddy',
    appointmentDate: '2026-12-22',
    appointmentTime: '10:30',
    reason: 'Routine heart checkup and blood pressure test',
    terms: true,
    status: 'Confirmed'
  },
  {
    id: 102,
    patientName: 'Vishnu',
    email: 'vishnu@gmail.com',
    phone: '9876543211',
    age: 22,
    gender: 'Male',
    department: 'General Medicine',
    doctorName: 'Dr. Ramesh Babu',
    appointmentDate: '2026-12-23',
    appointmentTime: '11:00',
    reason: 'Fever and cold symptoms for the last three days',
    terms: true,
    status: 'Confirmed'
  },
  {
    id: 103,
    patientName: 'Ajay',
    email: 'ajay@gmail.com',
    phone: '9876543212',
    age: 24,
    gender: 'Male',
    department: 'Dermatology',
    doctorName: 'Dr. Priya Sharma',
    appointmentDate: '2026-12-21',
    appointmentTime: '14:00',
    reason: 'Skin allergy consultation and medicine refill',
    terms: true,
    status: 'Cancelled'
  }
];
