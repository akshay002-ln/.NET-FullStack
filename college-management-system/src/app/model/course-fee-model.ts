import { CourseFeeType } from '../types/course-fee-types';

export const courseFees: CourseFeeType[] = [
  {
    id: 1,
    courseName: 'B.Tech CSE',
    duration: '4 Years',
    fee: 120000,
    status: 'Paid',
  },
  {
    id: 2,
    courseName: 'B.Tech IT',
    duration: '4 Years',
    fee: 110000,
    status: 'Pending',
  },
  {
    id: 3,
    courseName: 'B.Tech ECE',
    duration: '4 Years',
    fee: 105000,
    status: 'Paid',
  },
  {
    id: 4,
    courseName: 'MCA',
    duration: '2 Years',
    fee: 80000,
    status: 'Partial',
  },
];
