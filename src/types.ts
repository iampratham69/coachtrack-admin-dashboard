export type Role = 'admin' | 'staff';

export interface Student {
  id: string;
  name: string;
  phone: string;
  parentName: string;
  parentPhone: string;
  batch: string[];
  status: 'active' | 'inactive' | 'graduated';
  photoUrl?: string;
  joinDate: string;
  totalFees: number;
  paidFees: number;
  dueFees: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  batch: string;
}

export interface FeePayment {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  installment: string;
  method: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  type: 'info' | 'warning' | 'success' | 'error';
}

export interface Batch {
  id: string;
  name: string;
  time: string;
  instructor: string;
}
