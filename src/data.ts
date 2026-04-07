import { Student, Batch, ActivityLog, AttendanceRecord, FeePayment } from './types';

export const BATCHES: Batch[] = [
  { id: 'b1', name: 'Morning Batch A', time: '08:00 AM - 10:00 AM', instructor: 'Mr. Sharma' },
  { id: 'b2', name: 'Evening Batch B', time: '04:00 PM - 06:00 PM', instructor: 'Ms. Gupta' },
  { id: 'b3', name: 'Weekend Intensive', time: '10:00 AM - 02:00 PM', instructor: 'Mr. Verma' },
];

export const STUDENTS: Student[] = [
  {
    id: 's1',
    name: 'Aryan Kumar',
    phone: '9876543210',
    parentName: 'Sanjay Kumar',
    parentPhone: '9876543211',
    batch: ['Morning Batch A'],
    status: 'active',
    joinDate: '2023-08-15',
    totalFees: 25000,
    paidFees: 15000,
    dueFees: 10000,
    photoUrl: 'https://i.pravatar.cc/150?u=s1'
  },
  {
    id: 's2',
    name: 'Priya Singh',
    phone: '9876543220',
    parentName: 'Rajesh Singh',
    parentPhone: '9876543221',
    batch: ['Evening Batch B'],
    status: 'active',
    joinDate: '2023-09-01',
    totalFees: 25000,
    paidFees: 25000,
    dueFees: 0,
    photoUrl: 'https://i.pravatar.cc/150?u=s2'
  },
  {
    id: 's3',
    name: 'Rohan Mehta',
    phone: '9876543230',
    parentName: 'Anil Mehta',
    parentPhone: '9876543231',
    batch: ['Morning Batch A', 'Weekend Intensive'],
    status: 'active',
    joinDate: '2023-10-10',
    totalFees: 35000,
    paidFees: 10000,
    dueFees: 25000,
    photoUrl: 'https://i.pravatar.cc/150?u=s3'
  },
  {
    id: 's4',
    name: 'Ishita Roy',
    phone: '9876543240',
    parentName: 'Debashish Roy',
    parentPhone: '9876543241',
    batch: ['Evening Batch B'],
    status: 'inactive',
    joinDate: '2023-07-20',
    totalFees: 25000,
    paidFees: 20000,
    dueFees: 5000,
    photoUrl: 'https://i.pravatar.cc/150?u=s4'
  },
  {
    id: 's5',
    name: 'Kabir Das',
    phone: '9876543250',
    parentName: 'Mohan Das',
    parentPhone: '9876543251',
    batch: ['Weekend Intensive'],
    status: 'active',
    joinDate: '2024-01-05',
    totalFees: 15000,
    paidFees: 5000,
    dueFees: 10000,
    photoUrl: 'https://i.pravatar.cc/150?u=s5'
  }
];

export const ACTIVITY_LOGS: ActivityLog[] = [
  { id: 'l1', user: 'Admin', action: 'Added new student: Kabir Das', timestamp: '2024-04-05T10:30:00Z', type: 'success' },
  { id: 'l2', user: 'Staff', action: 'Marked attendance for Morning Batch A', timestamp: '2024-04-05T08:15:00Z', type: 'info' },
  { id: 'l3', user: 'Admin', action: 'Fee payment received from Priya Singh', timestamp: '2024-04-04T16:45:00Z', type: 'success' },
  { id: 'l4', user: 'System', action: 'Low attendance alert for Rohan Mehta', timestamp: '2024-04-04T09:00:00Z', type: 'warning' },
];

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
  { id: 'a1', studentId: 's1', date: '2024-04-05', status: 'present', batch: 'Morning Batch A' },
  { id: 'a2', studentId: 's3', date: '2024-04-05', status: 'late', batch: 'Morning Batch A' },
];

export const FEE_PAYMENTS: FeePayment[] = [
  { id: 'p1', studentId: 's1', amount: 5000, date: '2024-03-10', installment: '2nd Installment', method: 'UPI' },
  { id: 'p2', studentId: 's2', amount: 10000, date: '2024-03-15', installment: 'Final Payment', method: 'Cash' },
];
